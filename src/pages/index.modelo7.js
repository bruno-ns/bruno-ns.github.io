import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.modelo7.module.css';
import ptBR from '../data/home/pt-BR.json';
import en from '../data/home/en.json';
import es from '../data/home/es.json';

const HOME_TEXTS = {
  'pt-BR': ptBR,
  en,
  es,
};

const ICONS = {
  chevron_right: 'chevron_right',
  link: 'link',
  code: 'code',
};

function useHomeTexts() {
  const { i18n } = useDocusaurusContext();
  return HOME_TEXTS[i18n.currentLocale] || ptBR;
}

function useLocalePrefix() {
  const { i18n } = useDocusaurusContext();
  return i18n.currentLocale === i18n.defaultLocale ? '' : `/${i18n.currentLocale}`;
}

function renderRichText(text) {
  const nodes = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**')) {
      nodes.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else {
      nodes.push(<em key={key++}>{token.slice(1, -1)}</em>);
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function Hero() {
  const { siteConfig } = useDocusaurusContext();
  const t = useHomeTexts();
  const allSkills = t.skills.categories
    .filter((category) => category.includeInCode !== false)
    .flatMap((category) => category.items.map((item) => item.name));
  const skillsList = allSkills.map((skill, index) => (
    <React.Fragment key={index}>
      <span className={styles.codeString}>"{skill}"</span>
      {index < allSkills.length - 1 ? ',' : ''}
    </React.Fragment>
  ));
  return (
    <header className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={clsx(styles.ambientGlow, styles.glow1)} />
          <div className={clsx(styles.ambientGlow, styles.glow2)} />
          <div className={styles.heroText}>
            <img
              className={styles.avatar}
              src="/img/profile.jpg"
              alt={t.hero.avatarAlt}
              loading="eager"
            />
            <span className={styles.kicker}>{t.hero.kicker}</span>
            <Heading as="h1" className={styles.title}>
              {siteConfig.title}
            </Heading>
            <p className={styles.subtitle}>{t.hero.tagline || siteConfig.tagline}</p>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.codeFrame}>
              <div className={styles.codeHeader}>
                <div className={clsx(styles.codeDot, styles.dotRed)} />
                <div className={clsx(styles.codeDot, styles.dotYellow)} />
                <div className={clsx(styles.codeDot, styles.dotGreen)} />
                <span className={styles.codeTitle}>portfolio.tsx</span>
              </div>
              <div className={styles.codeBody}>
                <div className={styles.codeLine}>
                  <span className={styles.codeKeyword}>const</span>{' '}
                  <span className={styles.codeName}>profile</span>{' '}
                  <span className={styles.codeOperator}>=</span>{' '}
                  <span className={styles.codePunctuation}>{'{'}</span>
                </div>
                <div className={styles.codeLineIndent}>
                  <div className={styles.codeLine}>
                    <span className={styles.codePunctuation}>{'{'}</span>{' '}
                    <span className={styles.codeString}>"name"</span>{':'}{' '}
                    <span className={styles.codeString}>"Bruno"</span>{','}
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codePunctuation}>{'{'}</span>{' '}
                    <span className={styles.codeString}>"role"</span>{':'}{' '}
                    <span className={styles.codeString}>"{t.hero.codeRole}"</span>{','}
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codePunctuation}>{'{'}</span>{' '}
                    <span className={styles.codeString}>"skills"</span>{':'}{' '}
                    <span className={styles.codePunctuation}>{'['}</span>
                  </div>
                  <div className={styles.codeLineWrap}>
                    {skillsList}
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codePunctuation}>{']'}</span>{','}
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.codePunctuation}>{'}'}</span>
                  </div>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codePunctuation}>{'}'}</span>{';'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  const t = useHomeTexts();
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {t.about.title}
          </Heading>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p className={styles.lead}>{t.about.lead}</p>
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.body}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillIcon({ item }) {
  if (item.logo) {
    return (
      <span
        className={styles.skillLogo}
        style={{
          WebkitMaskImage: `url(/img/skills/${item.logo}.svg)`,
          maskImage: `url(/img/skills/${item.logo}.svg)`,
        }}
        aria-hidden="true"
      />
    );
  }
  return (
    <span className={styles.skillIcon} aria-hidden="true">
      {item.icon}
    </span>
  );
}

function Skills() {
  const t = useHomeTexts();
  return (
    <section className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {t.skills.title}
          </Heading>
        </div>
        <div className={styles.skillsGrid}>
          {t.skills.categories.map((skill) => (
            <div key={skill.key} className={styles.skillCategory}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryIcon} aria-hidden="true">{skill.icon}</span>
                <Heading as="h3" className={styles.categoryTitle}>
                  {skill.name}
                </Heading>
              </div>
              <div className={styles.categoryItems}>
                {skill.items.map((item) => (
                  <div key={item.key} className={styles.skillItem}>
                    <SkillIcon item={item} />
                    <span className={styles.skillName}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const t = useHomeTexts();
  const prefix = useLocalePrefix();
  return (
    <section className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {t.projects.title}
          </Heading>
        </div>
        <div className={styles.projectsGrid}>
          {t.projects.items.map((project) => {
            const isExternal = /^https?:\/\//.test(project.href);
            const linkProps = isExternal
              ? { href: project.href, target: '_blank', rel: 'noopener noreferrer' }
              : { to: `${prefix}${project.href}` };
            return (
              <div key={project.key} className={styles.projectCard}>
                <div className={styles.projectBody}>
                  <Heading as="h3" className={styles.projectTitle}>
                    {project.title}
                  </Heading>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectTech}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.projectTag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <Link className={styles.projectLink} {...linkProps}>
                  {t.projects.action}{' '}
                  <span className={styles.projectArrow}>{ICONS.chevron_right}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const t = useHomeTexts();
  return (
    <section className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {t.contact.title}
          </Heading>
        </div>
        <div className={styles.contactCard}>
          <div className={styles.contactList}>
            {t.contact.items.map((item) => (
              <div key={item.key} className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">
                  {item.key === 'github' ? ICONS.code : ICONS.link}
                </span>
                <div className={styles.contactBody}>
                  <span className={styles.contactLabel}>{item.label}</span>
                  <a href={item.url} className={styles.contactValue} target="_blank" rel="noopener noreferrer">
                    {item.value}
                  </a>
                </div>
                <span className={styles.contactArrow}>{ICONS.chevron_right}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const t = useHomeTexts();
  return (
    <section className={styles.philosophy}>
      <div className={styles.container}>
        <div className={styles.philosophyCard}>
          <p className={styles.philosophyText}>
            {renderRichText(t.philosophy.text)}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const t = useHomeTexts();
  return (
    <Layout title={t.meta.title} description={t.meta.description}>
      <div className={styles.page}>
        <Hero />
        <main>
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Philosophy />
        </main>
      </div>
    </Layout>
  );
}
