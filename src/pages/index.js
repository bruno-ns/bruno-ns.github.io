import React from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.modelo7.module.css';

const ICONS = {
  code: 'code',
  terminal: 'terminal',
  settings: 'settings',
  security: 'security',
  web: 'web',
  storage: 'storage',
  local_fire_department: 'local_fire_department',
  developer_board: 'developer_board',
  inventory_2: 'inventory_2',
  api: 'api',
  account_balance: 'account_balance',
  credit_card: 'credit_card',
  sync: 'sync',
  bug_report: 'bug_report',
  check_circle: 'check_circle',
  rate_review: 'rate_review',
  verified: 'verified',
  build: 'build',
  merge: 'merge',
  cloud: 'cloud',
  autorenew: 'autorenew',
  computer: 'computer',
  inventory: 'inventory',
  analytics: 'analytics',
  data_usage: 'data_usage',
  transform: 'transform',
  swap_horiz: 'swap_horiz',
  fact_check: 'fact_check',
  groups: 'groups',
  assignment: 'assignment',
  diversity_3: 'diversity_3',
  psychology: 'psychology',
  school: 'school',
  checklist: 'checklist',
  troubleshoot: 'troubleshoot',
  forum: 'forum',
  share: 'share',
  insights: 'insights',
  tune: 'tune',
  rocket: 'rocket',
  chevron_right: 'chevron_right',
  link: 'link',
};

const allSkills = [
  'Java', 'xHarbour', 'C#', 'Go', 'PHP', 'Elixir', 'SQL/PL-SQL',
  'Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Web Services',
  'JPA (Hibernate)', 'Phoenix', 'DotNet (.Net)', 'NPM',
  'MySQL', 'PostgreSQL', 'Firebird', 'Oracle',
  'APIs REST e SOAP', 'Sistemas bancários (ATM, Internet Banking)',
  'Motores de crédito', 'Sistemas distribuídos', 'Sistemas heterogêneos',
  'Git', 'GitHub', 'Bitbucket', 'CI/CD', 'Docker', 'Linux/WSL', 'Maven',
  'Pentaho Data Integration (ETL)', 'ETL', 'Migração de dados',
  'Validação de dados',
];

const skillsByCategory = [
  {
    category: 'Linguagens',
    icon: ICONS.code,
    items: [
      { name: 'Java', icon: ICONS.code, logo: 'java' },
      { name: 'xHarbour', icon: ICONS.terminal },
      { name: 'C#', icon: ICONS.code, logo: 'csharp' },
      { name: 'Go', icon: ICONS.code, logo: 'go' },
      { name: 'PHP', icon: ICONS.code, logo: 'php' },
      { name: 'Elixir', icon: ICONS.code, logo: 'elixir' },
      { name: 'SQL/PL-SQL', icon: ICONS.storage },
    ],
  },
  {
    category: 'Frameworks e Tecnologias',
    icon: ICONS.settings,
    items: [
      { name: 'Spring Boot', icon: ICONS.settings, logo: 'springboot' },
      { name: 'Spring MVC', icon: ICONS.settings, logo: 'spring' },
      { name: 'Spring Security', icon: ICONS.security, logo: 'spring' },
      { name: 'Spring Web Services', icon: ICONS.web, logo: 'spring' },
      { name: 'JPA (Hibernate)', icon: ICONS.storage, logo: 'hibernate' },
      { name: 'Phoenix', icon: ICONS.local_fire_department, logo: 'phoenixframework' },
      { name: 'DotNet (.Net)', icon: ICONS.developer_board, logo: 'dotnet' },
      { name: 'NPM', icon: ICONS.inventory_2, logo: 'npm' },
    ],
  },
  {
    category: 'Banco de Dados',
    icon: ICONS.storage,
    items: [
      { name: 'MySQL', icon: ICONS.storage, logo: 'mysql' },
      { name: 'PostgreSQL', icon: ICONS.storage, logo: 'postgresql' },
      { name: 'Firebird', icon: ICONS.local_fire_department, logo: 'firebird' },
      { name: 'Oracle', icon: ICONS.storage, logo: 'oracle' },
    ],
  },
  {
    category: 'Integrações e APIs',
    icon: ICONS.api,
    items: [
      { name: 'APIs REST e SOAP', icon: ICONS.api },
      { name: 'Sistemas bancários (ATM, Internet Banking)', icon: ICONS.account_balance },
      { name: 'Motores de crédito', icon: ICONS.credit_card },
      { name: 'Sistemas distribuídos', icon: ICONS.sync },
      { name: 'Sistemas heterogêneos', icon: ICONS.sync },
    ],
  },
  {
    category: 'DevOps e Ferramentas',
    icon: ICONS.build,
    items: [
      { name: 'Git', icon: ICONS.merge, logo: 'git' },
      { name: 'GitHub', icon: ICONS.code, logo: 'github' },
      { name: 'Bitbucket', icon: ICONS.cloud, logo: 'bitbucket' },
      { name: 'CI/CD', icon: ICONS.autorenew },
      { name: 'Docker', icon: ICONS.developer_board, logo: 'docker' },
      { name: 'Linux/WSL', icon: ICONS.computer, logo: 'linux' },
      { name: 'Maven', icon: ICONS.inventory, logo: 'apachemaven' },
    ],
  },
  {
    category: 'Dados, ETL e Migração',
    icon: ICONS.analytics,
    items: [
      { name: 'Pentaho Data Integration (ETL)', icon: ICONS.data_usage },
      { name: 'ETL', icon: ICONS.transform },
      { name: 'Migração de dados', icon: ICONS.swap_horiz },
      { name: 'Validação de dados', icon: ICONS.fact_check },
    ],
  },
  {
    category: 'Competências',
    icon: ICONS.psychology,
    items: [
      { name: 'Facilidade de aprendizado', icon: ICONS.school },
      { name: 'Organização', icon: ICONS.checklist },
      { name: 'Resolução de problemas complexos', icon: ICONS.troubleshoot },
      { name: 'Comunicação técnica', icon: ICONS.forum },
      { name: 'Compartilhamento de conhecimento', icon: ICONS.share },
      { name: 'Visão analítica de processos', icon: ICONS.insights },
      { name: 'Adaptabilidade', icon: ICONS.tune },
    ],
  },
];

const contact = [
  {
    icon: ICONS.link,
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bruno-nogueira-silva-b2b590281',
    value: 'linkedin.com/in/bruno-nogueira-silva-b2b590281',
  },
  {
    icon: ICONS.code,
    label: 'GitHub',
    url: 'https://github.com/bruno-ns',
    value: 'github.com/bruno-ns',
  },
];

function Hero() {
  const { siteConfig } = useDocusaurusContext();
  const skillsList = allSkills.map((s, i) => (
    <React.Fragment key={i}>
      <span className={styles.codeString}>"{s}"</span>
      {i < allSkills.length - 1 ? ',' : ''}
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
              alt="Foto de perfil de Bruno"
              loading="eager"
            />
            <span className={styles.kicker}>Interface Digital • Desenvolvimento de Software</span>
            <Heading as="h1" className={styles.title}>
              {siteConfig.title}
            </Heading>
            <p className={styles.subtitle}>{siteConfig.tagline}</p>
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
                    <span className={styles.codeString}>"Desenvolvedor de Software"</span>{','}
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
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Sobre mim
          </Heading>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p className={styles.lead}>
              Desenvolvedor de software com foco em transformar desafios de negócio em soluções tecnológicas eficientes e escaláveis.
            </p>
            <p className={styles.body}>
              Atuação em sistemas críticos — ERP, integrações bancárias, motores de crédito e migração de dados entre plataformas heterogêneas.
            </p>
            <p className={styles.body}>
              Trajetória profissional iniciada em 2012 com Java, apps mobile e integrações de APIs. Evolução para sistemas legados (xHarbour), manutenção de sistemas críticos, regras de negócio complexas e responsabilidade alta. Experiência com motores de crédito, ATM e Internet Banking.
            </p>
            <p className={styles.body}>
              Abordagem centrada em análise de contexto, simplificação de problemas complexos e construção de soluções que realmente resolvem.
            </p>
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
  return (
    <section className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Competências
          </Heading>
        </div>
        <div className={styles.skillsGrid}>
          {skillsByCategory.map((skill, idx) => (
            <div key={idx} className={styles.skillCategory}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryIcon} aria-hidden="true">{skill.icon}</span>
                <Heading as="h3" className={styles.categoryTitle}>
                  {skill.category}
                </Heading>
              </div>
              <div className={styles.categoryItems}>
                {skill.items.map((item, itemIdx) => (
                  <div key={itemIdx} className={styles.skillItem}>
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
  return (
    <section className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Projetos em destaque
          </Heading>
        </div>
        <div className={styles.projectsGrid}>
          <div className={styles.projectCard}>
            <div className={styles.projectBody}>
              <Heading as="h3" className={styles.projectTitle}>
                Blog de Dev
              </Heading>
              <p className={styles.projectDesc}>
                Artigos sobre IA, Xharbour, prompt engineering, VS Code e desenvolvimento.
              </p>
              <div className={styles.projectTech}>
                <span className={styles.projectTag}>Docusaurus</span>
                <span className={styles.projectTag}>React</span>
                <span className={styles.projectTag}>Markdown</span>
              </div>
            </div>
            <a href="/blog" className={styles.projectLink}>
              Acessar <span className={styles.projectArrow}>{ICONS.chevron_right}</span>
            </a>
          </div>
          <div className={styles.projectCard}>
            <div className={styles.projectBody}>
              <Heading as="h3" className={styles.projectTitle}>
                Reflexões
              </Heading>
              <p className={styles.projectDesc}>
                Pensamentos pessoais e reflexões sobre fé, propósito e tecnologia.
              </p>
              <div className={styles.projectTech}>
                <span className={styles.projectTag}>Docusaurus</span>
                <span className={styles.projectTag}>Pessoal</span>
              </div>
            </div>
            <a href="/reflexao" className={styles.projectLink}>
              Acessar <span className={styles.projectArrow}>{ICONS.chevron_right}</span>
            </a>
          </div>
          <div className={styles.projectCard}>
            <div className={styles.projectBody}>
              <Heading as="h3" className={styles.projectTitle}>
                GitHub
              </Heading>
              <p className={styles.projectDesc}>
                Repositórios públicos e contribuições em código aberto.
              </p>
              <div className={styles.projectTech}>
                <span className={styles.projectTag}>Git</span>
                <span className={styles.projectTag}>Open Source</span>
              </div>
            </div>
            <a href="https://github.com/bruno-ns" className={styles.projectLink} target="_blank" rel="noopener noreferrer">
              Acessar <span className={styles.projectArrow}>{ICONS.chevron_right}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Contato
          </Heading>
        </div>
        <div className={styles.contactCard}>
          <div className={styles.contactList}>
            {contact.map((c, idx) => (
              <div key={idx} className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">{c.icon}</span>
                <div className={styles.contactBody}>
                  <span className={styles.contactLabel}>{c.label}</span>
                  <a href={c.url} className={styles.contactValue} target="_blank" rel="noopener noreferrer">
                    {c.value}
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
  return (
    <section className={styles.philosophy}>
      <div className={styles.container}>
        <div className={styles.philosophyCard}>
          <p className={styles.philosophyText}>
            Sou um <strong>eterno aprendiz</strong>:{' '}
            <em>"Ensine ao justo, e ele aumentará em saber"</em> (Provérbios 9:9b). Continuarei explorando para aprender cada vez mais.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} - Desenvolvedor de Software`}
      description="Desenvolvedor de Software com mais de 10 anos de experiência em transformar desafios de negócio em soluções tecnológicas eficientes e escaláveis.">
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
