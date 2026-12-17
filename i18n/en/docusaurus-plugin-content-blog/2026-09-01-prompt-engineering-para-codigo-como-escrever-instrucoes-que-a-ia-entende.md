---
slug: prompt-engineering-para-codigo-como-escrever-instrucoes-que-a-ia-entende
title: "Prompt Engineering for Code: How to Write Instructions that AI Understands"
authors: bruno-silva
tags: [ia, opencode, prompt-engineering, segurança, python, fastapi]
---

In the first article in this series I told how the 773-line `AGENTS.md` was the manual that taught AI how to think. Now I'm going to open the black box of prompts: how I structured the instructions, what worked, what didn't work, and why "being specific, giving examples, and defining what NOT to do" isn't a catchphrase — it's the difference between an AI that delivers and an AI that hallucinates.

{/* truncate */}

**If you want to skip the story and go straight to the useful part, go to the section: [What worked and what didn't](#o-que-funcionava-e-o-que-não-funcionava).**

## The Beginning: Vague Prompts Generate Vague Code {/* #o-começo-prompts-vagos-geram-código-vago */}

When I started ProbLab in opencode, my first impulse was to ask for things in a generic way. I was coming from a bad experience in 2025, where the AI ​​had deleted an entire business rule just for the build to stop failing. This time I wanted to do it right.

The problem is knowing what to ask for in the prompt. I see a lot of content produced on social media in a generic way — even in sponsored AI ads, which showed that all you needed was a simple instruction and that was it: "AI would think of everything you didn't think of." But the reality of _vibe coding_ is not quite like that.

Several news appeared about application crashes, data leaks and exploited vulnerabilities — all in applications made by AI in the _vibe coding_ trend, which went into production without the necessary care.

Here comes an important point for anyone with experience in software development: knowing what an application needs to have to not only work as expected, but also to not let other developers break its operation — with the appropriate application of tests — and, most importantly, to not open security holes, something essential these days.

## Specificity in the prompt (from the first) {/* #especificidade-no-prompt-desde-o-primeiro */}

The best path I took was to spend a lot of time in a file called `IDEA.md`, where I started to concentrate everything about the project there: objective, technologies, language, structure, database and much more. I really wrote a lot of details inside this file, as it would be the first prompt I would send to the AI ​​to create the project.

When you have experience with applications — especially backend —, you will insert as many details as possible into the prompt that cannot be missing from the project, even the database standard you like to use, the way to communicate with the bank, queues in strategic locations, etc.

A practical example is the amount of detail an endpoint needs to have to function with the best possible development practices. For an endpoint, you need to specify at the prompt:

- Implement the authentication endpoint according to the AGENTS.md async-first standard.
- Use AsyncSession and select() from SQLAlchemy 2.0 (never session.query())
- JWT RSA (RS256) with rotating refresh token and revoked blacklist
- Password with bcrypt
- Rate limiting by IP (SlowAPI) according to rate limit
- Equivalent security tests
- Pydantic validation on all inputs
- Do not commit without my authorization

AI delivered a much better endpoint. Why? Because I didn't just give the instruction, **I gave the "map"**: the pattern (async-first), the rule (select() instead of session.query()), the mechanism (JWT RSA, bcrypt), the protection (rate limiting), the test (test_security.py) and the boundary (don't commit without authorization).

## The rules in the .agents folder: learning that persists {/* #as-regras-na-pasta-agents-aprendizado-que-persiste */}

I quickly realized that repeating everything in the prompt every session was unfeasible. It was tiring, prone to forgetfulness and, most importantly, **didn't accumulate knowledge**. It was then that I organized the rules and agents within the `.agents` folder — the "brain" of the project.

```text
Estrutura real do .agents do projeto:
.agents/
├── agent/
│   ├── security-auditor.md      # Auditor de cibersegurança (eu usava sempre)
│   └── doc-write.md             # Escritor de documentação técnica
├── skills/
│   ├── plan/SKILL.md            # Habilidade de planejamento de projetos
│   └── senior-dev/SKILL.md      # Habilidade de desenvolvimento sênior
├── rules/
│   ├── modelagem-dados-postgresql.md   # Padrões obrigatórios de domínios/auditoria
│   ├── plan-structure.md               # Estrutura de arquivos de plano
│   └── plan-quality.md                 # Qualidade de planejamento
└── workflow/
    └── atomic-commit/WORKFLOW.md       # Protocolo de commit atômico
```

Each file there was, in effect, a **carefully constructed prompt** that I didn't need to rewrite. The system of skills, rules and agents allowed me to invoke specialized behaviors with short commands.

### The security-auditor.md agent: the recurring guardian {/* #o-agente-security-auditormd-o-guardião-recorrente */}

One of the agents I used periodically was **`security-auditor.md`**. It wasn't a loose prompt — it was a full subagent, with `temperature: 0.0` (zero creativity, maximum precision), `mode: subagent`, and explicit permissions:

```yaml
---
description: Auditor de Cyber Segurança especializado em análise estática...
mode: subagent
temperature: 0.0
color: red
permission:
    read: allow
    write: allow
    grep: allow
    glob: allow
    question: allow
    task: allow
---
```

What made this agent special was his **threat thinking**. He does not audit passively; he thinks like a striker. The file itself defined the vectors it should hunt at each revision:

- **IDOR** (Insecure Direct Object Reference)
- **Race Condition** (in financial transactions, e.g.: infinite gain via refund)
- **SQL Injection**, **XSS**, **SSRF**, **CSRF**
- **User enumeration**
- **Token/Segment Leakage**
- **No rate limiting**
- **Exposure of sensitive data** in logs or errors

I invoked the auditor with direct commands in opencode. When I wanted a full check of the newly created module I used:

```
> @security-auditor Auditar o módulo de checkout e cart_service.py.
> Foco em: race condition, validação de propriedade de itens e exposição de segredos.
```

And when I wanted to force a detailed analysis on the entire project, all it took was one command:

```
> @security-auditor analise todo o projeto para encontrar as falhas de segurança.
```

The agent acts as an analyst or as a hacker (as instructed in the command). This forced analysis from a perspective that I, as a non-Python programmer, didn't naturally have. He analyzed the code, identified the vulnerability, **showed on screen what should be fixed**, presented how it could be fixed, explained why the new version was more secure, applied the fix and wrote a test that tried to exploit the flaw. All I had to do was authorize the correction.

> I prefer to see the AI's correction suggestions first before applying them, I did this to see if the solution really was plausible for the vulnerability in question - where some of them I already knew - because at times the AI ​​suggested solutions that were not effective, such as the issue of token control where there was an endpoint outside the authentication coverage and the AI ​​suggested adding that the route continue without validating the token.

The result of these audits is in the project commits:

```text
fix(security): auditoria - blacklist persistente, rate limit, timeout, CSP
fix(security): corrigir 6 vulnerabilidades críticas para produção
feat(security): implementar 4 camadas de segurança no painel admin
test(security): adicionar 18 testes para as 4 camadas de segurança admin
```

> *Most impressive to me: these critical vulnerabilities were found and fixed by an AI within my project, using an agent I wrote myself. I would have no idea where to look. The agent knew — because the prompt taught him to look.*

### The rules: PostgreSQL data modeling {/* #as-regras-modelagem-de-dados-postgresql */}

In addition to the agents, the `rules` ensured that **every** generation followed mandatory standards, without me needing to remind the AI. The `modelagem-dados-postgresql.md` rule was a perfect example. She said, bluntly:

```markdown
## Diretrizes Obrigatórias de Implementação

### 1. Uso de Domínios (Domains)
- **PROIBIDO**: Utilizar tipos primitivos diretamente para campos padronizados
- **OBRIGATÓRIO**: Utilizar sempre os domínios previamente definidos...
- Exemplo correto: `criado_em public.dm_criado_em NOT NULL`
- Exemplo proibido: `criado_em TIMESTAMPTZ NOT NULL`
```

Notice the structure — it's exactly what I learned to do in prompts:

1. **Explicit rule** (the default)
2. **What is PROHIBITED** (the negative, so the AI doesn't make mistakes)
3. **What is MANDATORY** (positive)
4. **Correct example** (what to follow)
5. **Forbidden example** (what to avoid)

This "right example + wrong example" structure was the most effective format I found. AI understands a rule better when it sees both sides of the coin.

## Examples of commands in opencode {/* #exemplos-de-comandos-no-opencode */}

As all development, at least most of it, happened in the opencode terminal, the commands were my vocabulary. I'll share a few that I've used over the months, organized by intention type.

### Implementation of a functionality {/* #implementação-de-uma-funcionalidade */}

```
> Seguir o padrão do módulo simulador no AGENTS.md.
> - Geração assíncrona em lotes via worker (registro na tabela pl_processamento_controle)
> - Verificação de raridade e histórico
> - Combinações ordenadas e sem repetições
> - Use com for_update() onde houver leitura antes de escrita
> - Gerar testes de integração (pytest) para o novo serviço
```

### Review and fix a bug {/* #revisão-e-correção-de-um-bug */}

```
> Corrigir o erro "Cannot read properties of null (reading 'save')" no dashboard admin.
> Causa provável: Chart.js dentro de <template x-if> do Alpine.js.
> Aplicar a regra obrigatória do AGENTS.md: animation: false nos charts.
> Canvas deve ficar dentro de <template x-if="!loading && data">.
> Criar chart com try/catch e verificar canvas.isConnected antes de instanciar.
```

### Security audit using the agent {/* #auditoria-de-segurança-usando-o-agente */}

```
> @security-auditor Auditoria completa do fluxo de carrinho e pagamento.
> Atenção a: race condition em pedidos (carrinho → pedido), IDOR em itens,
> vazamento de segredos em logs e validação de propriedade de análises.
```

A detail worth noting: even when a command comes with a typo or slang, a well-contextualized prompt survives — the agent understands the intention through the context. Specificity and context are the basis.

### Atomic commit via workflow {/* #commit-atômico-via-workflow */}

```
> /commit
```

This simple command triggered the `atomic-commit` workflow, which asked about tickets, analyzed the changes with `git status` and `git diff --cached`, determined the type (`feat`, `fix`, `docs`, etc.), generated the message following Conventional Commits and asked for confirmation with `[C]onfirmar [E]ditar [A]bortar`. I never used `git add .` (PROHIBITED in the rule) — I added files individually.

### Documentation generation {/* #geração-de-documentação */}

```
> @doc-write type=development mode=create output=docs/DEVELOPMENT.md
```

The `doc-write` agent explored the real code (never invented paths — critical rule), collected facts and wrote the document with the correct template and the `<!-- generated-by: doc-write -->` marker.

## What worked and what didn't work {/* #o-que-funcionava-e-o-que-não-funcionava */}

After 4 months and 230 commits, I can clearly separate what was worth it and what was a waste of time.

### What didn't work {/* #o-que-não-funcionava */}

1. **Vague prompts** — asking "create a module" without context generated generic and insecure code. It cost more review time than writing a good prompt.
2. **One giant prompt for all tasks** — Giving a huge prompt covering the entire project diluted the focus. The AI ​​got lost in the middle and applied the rules inconsistently.
3. **Relying on assumptions** — asking for a standard and not citing the rule in AGENTS.md made the AI ​​"forget" the conventions in practice. AI needs you to point it in the right context.
4. **Ignore the negatives** — when I just said "use x", the AI ​​often did "x" AND "y" that I didn't want. Defining what NOT to do drastically reduced these deviations.

### What worked {/* #o-que-funcionava */}

1. **Specificity with reference to AGENTS.md** — pinpointing exactly which section/following of the manual transformed a generic request into a well-defined task.

2. **Correct examples + prohibited examples** — the most effective format. AI understands the pattern by seeing both sides.

3. **Persistent rules in .agents** — the `rules` and `agents` transformed my knowledge into automated behavior. The `security-auditor.md` was the best example: I didn't have to tell the AI ​​what to look for in each audit — the agent already knew.

4. **Short triggers with clear intent** — commands like `/commit`, `Auto-Ataque`, and `@security-auditor` triggered full, tested behaviors. Less typing, more consistency.

5. **Delegating verification to a specialized agent** — auditing security, writing docs, or reviewing code with specialized agents yielded better results than asking the same “general” AI to do it all.

## The pattern that works: example + negative + border {/* #o-padrão-que-funciona-exemplo--negativa--fronteira */}

If I had to distill everything down to a single prompt pattern, it would look like this:

```
[Cenário: o que/quem — arquivo, módulo, agente]
[Regra: o padrão a seguir — cite a seção do AGENTS.md ou rule]
[Exemplo correto: o que esperar]
[PROIBIDO: o que NÃO fazer]
[Teste: como validar — qual teste rodar]
[Fronteira: onde parar — ex.: não commitar]
```

When I followed this structure, the AI ALMOST always got it right the first time or with minimal adjustments. From time to time unpleasant surprises appeared.

## Conclusion {/* #conclusão */}

The prompt engineering here wasn't about "saying nice things to the AI". It was about **transferring intent and knowledge accurately**. The more I could package my domain knowledge (architecture, security, standards) into clear instructions + persistent rules, the more autonomy the AI ​​could have with quality.

The `security-auditor.md` is the case that sticks with me the most. An agent I wrote, with `temperature: 0.0`, helped me find and fix critical vulnerabilities in a Python project — a language I don't master. It wasn't magic. It was a well-constructed prompt that taught the AI ​​to think like a security auditor.

And that's exactly the point of the series: **it's not about the AI replacing the programmer, it's about the programmer learning to instruct the AI with the clarity it demands.**

---
