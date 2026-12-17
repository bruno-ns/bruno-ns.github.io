#!/usr/bin/env node
/**
 * Tradução automática do conteúdo do site (pt-BR -> en, es).
 *
 * Traduz:
 *  - páginas React da home (src/data/home/pt-BR.json -> en.json / es.json)
 *  - textos de UI do Docusaurus (i18n/pt-BR -> i18n/<locale>)
 *  - posts do blog (blog/), reflexões (reflexao/), docs (docs/) e páginas Markdown (src/pages/*.md)
 *  - metadados (authors.yml, tags.yml, _category_.json)
 *
 * Provedores:
 *  - LLM via GitHub Models (GITHUB_TOKEN, em GitHub Actions) ou OpenAI (OPENAI_API_KEY)
 *  - Fallback: Google Translate (sem chave)
 *
 * Cache em i18n/.translation-cache.json evita retraduzir arquivos inalterados.
 * Uso: node scripts/translate-content.mjs [--only=ui,home,content]
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import GithubSlugger from 'github-slugger';

const ROOT = process.cwd();
const SOURCE_LOCALE = 'pt-BR';
const TARGET_LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
];

const CACHE_PATH = path.join(ROOT, 'i18n', '.translation-cache.json');
const OVERRIDES_PATH = path.join(ROOT, 'scripts', 'translation-overrides.json');
const UI_SOURCE_DIR = path.join(ROOT, 'i18n', SOURCE_LOCALE);
const HOME_SOURCE = path.join(ROOT, 'src', 'data', 'home', `${SOURCE_LOCALE}.json`);

let overrides = {};
try {
  overrides = JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'));
} catch {
  overrides = {};
}

const SKIP_HOME_KEYS = new Set(['key', 'icon', 'logo', 'url', 'value', 'href', 'includeInCode']);

let cache = {};
let llmFailures = 0;

function getLlmConfig() {
  if (process.env.TRANSLATION_PROVIDER === 'google') return null;
  const model = process.env.TRANSLATION_MODEL || '';
  if (process.env.OPENAI_API_KEY) {
    return {
      url: `${(process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')}/chat/completions`,
      token: process.env.OPENAI_API_KEY,
      model: model || 'gpt-4o-mini',
    };
  }
  if (process.env.GITHUB_TOKEN) {
    return {
      url: 'https://models.github.ai/inference/chat/completions',
      token: process.env.GITHUB_TOKEN,
      model: model || 'openai/gpt-4o-mini',
    };
  }
  return null;
}

const llmConfig = getLlmConfig();
let activeProvider = llmConfig ? 'llm' : 'google';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeFileEnsured(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function loadCache() {
  try {
    cache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch {
    cache = {};
  }
}

function saveCache() {
  writeFileEnsured(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n');
}

function isUpToDate(key, hash) {
  const entry = cache[key];
  if (!entry || entry.hash !== hash) return false;
  return true;
}

function markDone(key, hash) {
  cache[key] = { hash, provider: activeProvider };
  saveCache();
}

/* ------------------------------------------------------------------ */
/* Provedores de tradução                                              */
/* ------------------------------------------------------------------ */

function parseJsonArray(content, expectedLength) {
  let text = content.trim();
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  if (start === -1 || end === -1) {
    throw new Error(`Resposta do LLM não contém array JSON: ${text.slice(0, 120)}`);
  }
  const parsed = JSON.parse(text.slice(start, end + 1));
  if (!Array.isArray(parsed) || parsed.length !== expectedLength) {
    throw new Error(`Array JSON inválido (esperado ${expectedLength}, recebido ${Array.isArray(parsed) ? parsed.length : typeof parsed})`);
  }
  return parsed.map((item) => (typeof item === 'string' ? item : String(item ?? '')));
}

async function callLlm(texts, localeName, { markdown = false } = {}) {
  const instructions = [
    `You are a professional translator from Brazilian Portuguese to ${localeName}.`,
    `Translate every string in the input JSON array to ${localeName}.`,
    `Keep technology and brand names (Java, xHarbour, Spring Boot, GitHub, MySQL, Docusaurus, React, etc.), URLs, emails, code and proper names unchanged.`,
    `If a string is already in ${localeName} or is a proper noun, keep it as is.`,
    markdown
      ? `The strings contain Markdown/MDX. Preserve ALL syntax exactly: headings, lists, links, images, HTML tags, JSX/MDX expressions (e.g. {/* truncate */}), code fences, inline code, tables, blockquotes and anchors. Never translate or modify code blocks, URLs or IDs. Keep the same block/blank-line structure and do not add explanations.`
      : `Preserve placeholders like {name}, {count}, %s and HTML tags.`,
    `Respond with ONLY a valid JSON array of strings (same length and order), without markdown fences or commentary.`,
  ].join(' ');

  const response = await fetch(llmConfig.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${llmConfig.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      model: llmConfig.model,
      temperature: 0.1,
      messages: [
        { role: 'system', content: instructions },
        { role: 'user', content: JSON.stringify(texts) },
      ],
    }),
  });
  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status}: ${body.slice(0, 200)}`);
  }
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') throw new Error('Resposta do LLM sem conteúdo');
  return parseJsonArray(content, texts.length);
}

function protectMarkdown(text) {
  const placeholders = [];
  const put = (match) => {
    const index = placeholders.length;
    placeholders.push(match);
    return `ZXQ${index}QZ`;
  };
  let out = text;
  out = out.replace(/(```|~~~)[\s\S]*?\1/g, put);
  out = out.replace(/`[^`\n]+`/g, put);
  out = out.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, put);
  out = out.replace(/\{[^{}\n]+\}/g, put);
  out = out.replace(/<[^>]+>/g, put);
  out = out.replace(/https?:\/\/[^\s)\]>"']+/g, put);
  out = out.replace(/\]\([^)]+\)/g, put);
  return {
    text: out,
    restore: makeRestore(placeholders),
  };
}

function protectPlainText(text) {
  const placeholders = [];
  const put = (match) => {
    const index = placeholders.length;
    placeholders.push(match);
    return `ZXQ${index}QZ`;
  };
  let out = text;
  out = out.replace(/\{[^{}\n]+\}/g, put);
  out = out.replace(/\$\{[^}]+\}/g, put);
  out = out.replace(/%[sd]/g, put);
  out = out.replace(/https?:\/\/[^\s)\]>"']+/g, put);
  return {
    text: out,
    restore: makeRestore(placeholders),
  };
}

function makeRestore(placeholders) {
  return (translated) => {
    let result = translated;
    let previous;
    do {
      previous = result;
      result = result.replace(/zxq(\d+)qz/gi, (_, index) => placeholders[Number(index)] ?? '');
    } while (result !== previous);
    return result;
  };
}

function splitForGoogle(text, max = 1400) {
  if (text.length <= max) return [text];
  const parts = [];
  let current = '';
  const flush = () => {
    if (current) {
      parts.push(current);
      current = '';
    }
  };
  const lines = text.match(/[^\n]*\n|[^\n]+$/g) || [text];
  for (const line of lines) {
    if (line.length > max) {
      flush();
      let rest = line;
      while (rest.length > max) {
        let cut = rest.lastIndexOf(' ', max);
        if (cut < max * 0.5) cut = max;
        parts.push(rest.slice(0, cut));
        rest = rest.slice(cut);
      }
      current = rest;
    } else {
      if (current.length + line.length > max && current) flush();
      current += line;
    }
  }
  flush();
  return parts;
}

async function googleTranslate(text, targetCode) {
  const endpoints = [
    `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=pt&tl=${targetCode}&q=${encodeURIComponent(text)}`,
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl=${targetCode}&dt=t&q=${encodeURIComponent(text)}`,
  ];
  let lastError;
  for (let attempt = 0; attempt < 6; attempt++) {
    for (const url of endpoints) {
      try {
        await sleep(120);
        const response = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DocusaurusTranslationBot/1.0)' },
        });
        if (response.status === 429 || response.status === 403) {
          lastError = new Error(`Google Translate HTTP ${response.status}`);
          continue;
        }
        if (!response.ok) throw new Error(`Google Translate HTTP ${response.status}`);
        const data = await response.json();
        if (Array.isArray(data) && typeof data[0] === 'string') {
          return data.join('');
        }
        if (Array.isArray(data?.[0])) {
          return data[0].map((segment) => (Array.isArray(segment) ? segment[0] || '' : String(segment || ''))).join('');
        }
        return (data?.[0] || []).map((segment) => segment?.[0] || '').join('');
      } catch (error) {
        lastError = error;
      }
    }
    await sleep(1000 * (attempt + 1));
  }
  throw lastError || new Error('Google Translate falhou');
}

async function translateOneGoogle(text, locale, { markdown = false } = {}) {
  if (!text.trim()) return text;
  const protectedText = markdown ? protectMarkdown(text) : protectPlainText(text);
  const source = protectedText.text;
  const pieces = splitForGoogle(source);
  let translated = '';
  for (const piece of pieces) {
    // Google Translate trims leading/trailing whitespace, which would drop
    // blank lines between paragraphs; preserve it around each call.
    const match = piece.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const [, leading, core, trailing] = match;
    if (!core) {
      translated += piece;
      continue;
    }
    translated += leading + (await googleTranslate(core, locale.code)) + trailing;
  }
  return protectedText.restore(translated);
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function translateTexts(texts, locale, { markdown = false } = {}) {
  if (!texts.length) return [];
  if (activeProvider === 'llm') {
    try {
      const result = await callLlm(texts, locale.name, { markdown });
      llmFailures = 0;
      return result;
    } catch (error) {
      llmFailures += 1;
      console.warn(`[warn] LLM falhou (${error.message}). Usando Google Translate neste lote.`);
      if (llmFailures >= 2) {
        activeProvider = 'google';
        console.warn('[warn] Muitas falhas do LLM; continuando com Google Translate.');
      }
    }
  }
  return mapLimit(texts, 1, (text) => translateOneGoogle(text, locale, { markdown }));
}

async function translateTextsBatched(texts, locale, { markdown = false, batchSize = 20, maxChars = 3500 } = {}) {
  const results = [];
  let batch = [];
  let chars = 0;
  const flush = async () => {
    if (!batch.length) return;
    const translated = await translateTexts(batch, locale, { markdown });
    results.push(...translated);
    batch = [];
    chars = 0;
  };
  for (const text of texts) {
    if (batch.length && (batch.length >= batchSize || chars + text.length > maxChars)) {
      await flush();
    }
    batch.push(text);
    chars += text.length;
  }
  await flush();
  return results;
}

/* ------------------------------------------------------------------ */
/* Utilitários JSON                                                    */
/* ------------------------------------------------------------------ */

function collectStrings(value, skipKeys, currentPath = [], out = []) {
  if (typeof value === 'string') {
    out.push({ path: currentPath, value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, skipKeys, [...currentPath, index], out));
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (skipKeys.has(key)) continue;
      collectStrings(child, skipKeys, [...currentPath, key], out);
    }
  }
  return out;
}

function setByPath(target, keyPath, value) {
  let current = target;
  for (let i = 0; i < keyPath.length - 1; i++) {
    current = current[keyPath[i]];
  }
  current[keyPath[keyPath.length - 1]] = value;
}

async function translatePlainJsonObject(sourceObject, locale, skipKeys) {
  const clone = JSON.parse(JSON.stringify(sourceObject));
  const entries = collectStrings(clone, skipKeys);
  if (!entries.length) return clone;
  const translated = await translateTextsBatched(entries.map((entry) => entry.value), locale);
  entries.forEach((entry, index) => setByPath(clone, entry.path, translated[index]));
  return clone;
}

/* ------------------------------------------------------------------ */
/* Frontmatter / Markdown / YAML                                       */
/* ------------------------------------------------------------------ */

function splitFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: null, body: source };
  return {
    frontmatter: match[1],
    body: source.slice(match[0].length),
  };
}

function unquoteYaml(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function formatYamlString(value) {
  const needsQuotes = /[:#\[\]{}&*!|>'"%@`]/.test(value) || value.startsWith('-') || value !== value.trim();
  if (!needsQuotes) return value;
  return JSON.stringify(value);
}

function splitMarkdownIntoChunks(body, maxLen = 5000) {
  const lines = body.split('\n');
  const chunks = [];
  let current = '';
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isLast = i === lines.length - 1;
    const withNewline = isLast ? line : `${line}\n`;
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    current += withNewline;
    if (!inFence && current.length >= maxLen && line.trim() === '') {
      chunks.push(current);
      current = '';
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function stripInlineMarkdown(text) {
  return text
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_~]/g, '')
    .trim();
}

function extractHeadingIds(body) {
  const slugger = new GithubSlugger();
  const ids = [];
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const text = stripInlineMarkdown(
      match[2]
        .replace(/\s*\{#[^}]+\}\s*$/, '')
        .replace(/\s*\{\/\*\s*#[^*]+\*\/\}\s*$/, ''),
    );
    ids.push(slugger.slug(text));
  }
  return ids;
}

function normalizeHeadings(body) {
  let inFence = false;
  return body
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      return line.replace(/^(#{1,6})(?=[^\s#])/, '$1 ');
    })
    .join('\n');
}

function applyHeadingIds(body, ids) {
  let index = 0;
  let inFence = false;
  return body
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      const match = line.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (!match) return line;
      const id = ids[index++];
      if (!id) return line;
      const clean = match[2]
        .replace(/\s*\{#[^}]+\}\s*$/, '')
        .replace(/\s*\{\/\*\s*#[^*]+\*\/\}\s*$/, '');
      // MDX-valid explicit heading ID (classic {#id} is disabled with future.v4)
      return `${match[1]} ${clean} {/* #${id} */}`;
    })
    .join('\n');
}

async function translateMarkdown(source, locale) {
  const { frontmatter, body } = splitFrontmatter(source);
  const headingIds = extractHeadingIds(body);
  let translatedFrontmatter = frontmatter;

  if (frontmatter) {
    const lines = frontmatter.split('\n');
    const jobs = [];
    lines.forEach((line, index) => {
      const match = line.match(/^(title|description):\s*(.+)$/);
      if (match) {
        jobs.push({ index, key: match[1], value: unquoteYaml(match[2]) });
      }
    });
    if (jobs.length) {
      const translatedValues = await translateTextsBatched(jobs.map((job) => job.value), locale);
      jobs.forEach((job, i) => {
        lines[job.index] = `${job.key}: ${formatYamlString(translatedValues[i])}`;
      });
      translatedFrontmatter = lines.join('\n');
    }
  }

  const chunks = splitMarkdownIntoChunks(body);
  const translatedChunks = [];
  for (const chunk of chunks) {
    const [translated] = await translateTexts([chunk], locale, { markdown: true });
    translatedChunks.push(translated);
  }
  const translatedBody = applyHeadingIds(
    normalizeHeadings(translatedChunks.join('')),
    headingIds,
  );
  // Translated files live under i18n/<locale>/docusaurus-plugin-content-*/, so
  // relative paths like ../static/img/... no longer resolve. Use /img/... (static root).
  const fixedBody = translatedBody
    .replace(/\]\(((?:\.\.\/)+)static\//g, '](/')
    .replace(/src="((?:\.\.\/)+)static\//g, 'src="/');

  if (frontmatter === null) return fixedBody;
  return `---\n${translatedFrontmatter}\n---\n${fixedBody}`;
}

async function translateYaml(source, locale, keysToTranslate) {
  const lines = source.split('\n');
  const jobs = [];
  lines.forEach((line, index) => {
    const match = line.match(/^(\s*)([A-Za-z0-9_-]+):\s*(.+)$/);
    if (!match || !keysToTranslate.has(match[2])) return;
    const rawValue = match[3].trim();
    if (rawValue.startsWith('http') || rawValue.startsWith('[') || rawValue.startsWith('{')) return;
    jobs.push({ index, prefix: `${match[1]}${match[2]}: `, value: unquoteYaml(rawValue) });
  });
  if (!jobs.length) return source;
  const translated = await translateTextsBatched(jobs.map((job) => job.value), locale);
  jobs.forEach((job, i) => {
    lines[job.index] = `${job.prefix}${formatYamlString(translated[i])}`;
  });
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Tarefas                                                             */
/* ------------------------------------------------------------------ */

function ensureTranslationSources() {
  const runWriteTranslations = (locale) => {
    execFileSync('npm', ['run', 'write-translations', '--', '--locale', locale], {
      cwd: ROOT,
      stdio: 'ignore',
    });
  };

  // write-translations preserves existing messages and adds only new keys.
  for (const locale of [SOURCE_LOCALE, ...TARGET_LOCALES.map((l) => l.code)]) {
    runWriteTranslations(locale);
  }
}

function isGitTracked(file) {
  try {
    execFileSync('git', ['ls-files', '--error-unmatch', path.relative(ROOT, file)], {
      cwd: ROOT,
      stdio: 'ignore',
    });
    return true;
  } catch {
    return !fs.existsSync(path.join(ROOT, '.git'));
  }
}

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

async function translateUi() {
  ensureTranslationSources();
  if (!fs.existsSync(UI_SOURCE_DIR)) {
    console.warn('[warn] diretório de traduções pt-BR não encontrado; pulando UI.');
    return;
  }
  const sourceFiles = walkFiles(UI_SOURCE_DIR);
  for (const sourceFile of sourceFiles) {
    const relative = path.relative(UI_SOURCE_DIR, sourceFile);
    const sourceRaw = fs.readFileSync(sourceFile, 'utf8');
    let sourceJson;
    try {
      sourceJson = JSON.parse(sourceRaw);
    } catch {
      continue;
    }
    for (const locale of TARGET_LOCALES) {
      const targetFile = path.join(ROOT, 'i18n', locale.code, relative);
      const cacheKey = `ui:${relative}:${locale.code}`;
      const hash = sha256(sourceRaw);
      if (isUpToDate(cacheKey, hash) && fs.existsSync(targetFile)) {
        applyUiOverrides(targetFile, relative, locale);
        continue;
      }

      console.log(`[ui] ${locale.code}: ${relative}`);
      const keys = Object.keys(sourceJson);
      const messages = keys.map((key) => sourceJson[key]?.message);
      const validIndexes = messages.map((message, index) => (typeof message === 'string' ? index : -1)).filter((i) => i >= 0);
      const translated = await translateTextsBatched(validIndexes.map((i) => messages[i]), locale);
      const result = {};
      let cursor = 0;
      for (const key of keys) {
        const entry = sourceJson[key];
        if (entry && typeof entry.message === 'string') {
          result[key] = { ...entry, message: translated[cursor++] };
        } else {
          result[key] = entry;
        }
      }
      const localeOverrides = overrides[locale.code]?.[relative];
      if (localeOverrides) {
        for (const [key, message] of Object.entries(localeOverrides)) {
          if (result[key]) result[key] = {...result[key], message};
        }
      }
      writeFileEnsured(targetFile, JSON.stringify(result, null, 2) + '\n');
      markDone(cacheKey, hash);
    }
  }
}

function applyUiOverrides(targetFile, relative, locale) {
  const localeOverrides = overrides[locale.code]?.[relative];
  if (!localeOverrides || !fs.existsSync(targetFile)) return;
  let result;
  try {
    result = readJson(targetFile);
  } catch {
    return;
  }
  let changed = false;
  for (const [key, message] of Object.entries(localeOverrides)) {
    if (result[key] && result[key].message !== message) {
      result[key] = {...result[key], message};
      changed = true;
    }
  }
  if (changed) writeFileEnsured(targetFile, JSON.stringify(result, null, 2) + '\n');
}

async function translateHome() {
  if (!fs.existsSync(HOME_SOURCE)) {
    console.warn('[warn] src/data/home/pt-BR.json não encontrado; pulando home.');
    return;
  }
  const sourceRaw = fs.readFileSync(HOME_SOURCE, 'utf8');
  const sourceJson = JSON.parse(sourceRaw);
  const hash = sha256(sourceRaw);
  for (const locale of TARGET_LOCALES) {
    const targetFile = path.join(ROOT, 'src', 'data', 'home', `${locale.code}.json`);
    const cacheKey = `home:${locale.code}`;
    if (isUpToDate(cacheKey, hash) && fs.existsSync(targetFile)) {
      applyHomeOverrides(targetFile, locale);
      continue;
    }
    console.log(`[home] ${locale.code}: src/data/home/pt-BR.json`);
    const translated = await translatePlainJsonObject(sourceJson, locale, SKIP_HOME_KEYS);
    applyHomeOverridesObject(translated, locale);
    writeFileEnsured(targetFile, JSON.stringify(translated, null, 2) + '\n');
    markDone(cacheKey, hash);
  }
}

function applyHomeOverridesObject(target, locale) {
  const homeOverrides = overrides[locale.code]?.home;
  if (!homeOverrides) return;
  for (const [dottedPath, value] of Object.entries(homeOverrides)) {
    setByPath(target, dottedPath.split('.'), value);
  }
}

function applyHomeOverrides(targetFile, locale) {
  if (!fs.existsSync(targetFile)) return;
  let result;
  try {
    result = readJson(targetFile);
  } catch {
    return;
  }
  applyHomeOverridesObject(result, locale);
  writeFileEnsured(targetFile, JSON.stringify(result, null, 2) + '\n');
}

const CONTENT_SOURCES = [
  {
    srcDir: 'blog',
    i18nDir: 'docusaurus-plugin-content-blog',
    markdownExtensions: ['.md', '.mdx'],
    metadata: { 'authors.yml': ['title'], 'tags.yml': ['label', 'description'] },
  },
  {
    srcDir: 'reflexao',
    i18nDir: 'docusaurus-plugin-content-blog-reflexao',
    markdownExtensions: ['.md', '.mdx'],
    metadata: { 'authors.yml': ['title'] },
  },
  {
    srcDir: 'docs',
    i18nDir: 'docusaurus-plugin-content-docs/current',
    markdownExtensions: ['.md', '.mdx'],
    copyAssets: true,
    categoryJson: true,
  },
  {
    srcDir: 'src/pages',
    i18nDir: 'docusaurus-plugin-content-pages',
    markdownExtensions: ['.md', '.mdx'],
    markdownOnly: true,
  },
];

async function translateContent() {
  for (const source of CONTENT_SOURCES) {
    const srcRoot = path.join(ROOT, source.srcDir);
    if (!fs.existsSync(srcRoot)) continue;
    const files = walkFiles(srcRoot);

    for (const file of files) {
      if (!isGitTracked(file)) continue;
      const relative = path.relative(srcRoot, file);
      const baseName = path.basename(file);
      const ext = path.extname(file).toLowerCase();

      const isMarkdown = source.markdownExtensions.includes(ext);
      const isMetadata = source.metadata && source.metadata[baseName];
      const isCategoryJson = source.categoryJson && baseName === '_category_.json';

      if (!isMarkdown && !isMetadata && !isCategoryJson) {
        if (source.copyAssets && !source.markdownOnly) {
          for (const locale of TARGET_LOCALES) {
            const targetFile = path.join(ROOT, 'i18n', locale.code, source.i18nDir, relative);
            if (!fs.existsSync(targetFile)) {
              fs.mkdirSync(path.dirname(targetFile), { recursive: true });
              fs.copyFileSync(file, targetFile);
            }
          }
        }
        continue;
      }

      const sourceRaw = fs.readFileSync(file, 'utf8');
      const hash = sha256(sourceRaw);
      for (const locale of TARGET_LOCALES) {
        const targetFile = path.join(ROOT, 'i18n', locale.code, source.i18nDir, relative);
        const cacheKey = `content:${source.srcDir}/${relative}:${locale.code}`;
        if (isUpToDate(cacheKey, hash) && fs.existsSync(targetFile)) continue;

        console.log(`[content] ${locale.code}: ${source.srcDir}/${relative}`);
        let output;
        if (isMarkdown) {
          output = await translateMarkdown(sourceRaw, locale);
        } else if (isMetadata) {
          output = await translateYaml(sourceRaw, locale, new Set(source.metadata[baseName]));
        } else {
          const json = JSON.parse(sourceRaw);
          const result = { ...json };
          const keys = ['label', 'description'].filter((key) => typeof json[key] === 'string');
          if (keys.length) {
            const translated = await translateTextsBatched(keys.map((key) => json[key]), locale);
            keys.forEach((key, index) => {
              result[key] = translated[index];
            });
          }
          output = JSON.stringify(result, null, 2) + '\n';
        }
        writeFileEnsured(targetFile, output);
        markDone(cacheKey, hash);
      }
    }
  }
}

async function main() {
  loadCache();
  const onlyArg = process.argv.find((arg) => arg.startsWith('--only='));
  const only = onlyArg ? onlyArg.split('=')[1].split(',') : null;

  console.log(`[translate] provedor: ${activeProvider === 'llm' ? `LLM (${llmConfig?.model})` : 'Google Translate (fallback)'}`);

  if (!only || only.includes('ui')) await translateUi();
  if (!only || only.includes('home')) await translateHome();
  if (!only || only.includes('content')) await translateContent();

  saveCache();
  console.log('[translate] concluído.');
}

main().catch((error) => {
  console.error('[translate] erro fatal:', error);
  process.exit(1);
});
