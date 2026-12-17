---
slug: agents-md-o-manual-que-ensina-ia-a-pensar
title: "AGENTS.md: The manual that teaches AI how to think about your project"
authors: bruno-silva
tags: [ia, agents-md, kilo-ai, opencode, python, fastapi]
---

I built a medium-sized project in Python — a language I've never programmed professionally — without typing a single line of code. I only used free AI models. And the secret? (as it seems) A 773-line file called `AGENTS.md`.

{/*truncate*/}

**If you want to skip the story and go straight to practice, go to the section: [What is AGENTS.md](#o-que-é-o-agentsmd).**

## The context: a Java developer trying to program in Python {/* #o-contexto-um-desenvolvedor-java-tentando-programar-em-python */}

Although I am currently not working directly professionally, my learning base is Java. Python? I know it from above. I've never programmed professionally on it, I don't have it as a hobby, I don't know the shortcuts, I don't know the libraries by heart. But in April 2026, I decided to test something that had been bothering me since 2025: **was AI finally ready to develop real projects?**

I had already tried before. At the turn of 2025, I used AI to create a project in Java — my own language. The result? The AI ​​started to make mistakes, went into an infinite loop, deleted an entire business rule just for the build to stop failing. I wasted an entire weekend to have something inconsistent. I was disappointed.

But in 2026, the tools have evolved. I read an article by Akita about how to use AI in real projects, and decided to give it another chance. The difference now? I wasn't going to program. The AI ​​would program. I was going to be the **Senior Navigator** — setting direction, questioning decisions, correcting the route. AI would be the **Pilot** — writing the code, testing and coming up with solutions.

> *Note: I had never programmed in Python before this. I don't know if this is courage or madness. Maybe a little of both.*

## The tool: from Kilo AI to opencode AI {/* #a-ferramenta-de-kilo-ai-para-opencode-ai */}

I started using **Kilo AI**, VS Code and a Linux terminal with integrated AI that allows you to interact directly with the code. Kilo got me started — I was able to configure the project, the famous `/init` command, create the basic structure and the first endpoints. It worked, but it had a limitation: the free AI models available were not delivering the quality I needed for a medium-sized project. And I was also keen to test new tools different from Claude Code and preferably with free models with plenty of daily tokens to be used.

> I looked for free models not only out of curiosity but also to see quality and the famous costs that currently, when writing this article, are consuming at high levels.

That's when I discovered **opencode AI** — a terminal tool that runs on Linux and allows you to talk directly to the AI, which has full access to the project folder. The big balcony? It works with **100% free templates**. No subscription, no credit card, (almost) no token limit. I was using opencode with templates like *Ling 3.0 Flash Fin Free*, *Nemotron 3 Ultra Free*, *MiMo V2.5 Free*, and *Big Pickle*, to build the entire project.

> *For those who want to know more, opencode is available at [opencode.ai](https://opencode.ai). It is an open source tool that runs on the terminal and connects to several model providers.*

The transition was natural. Opencode gave me terminal access, reading files, executing commands — everything I needed to control the development flow. And the best part: I didn't pay anything.

## What is AGENTS.md {/* #o-que-é-o-agentsmd */}

Returning to the question in the title: what is this file that “teaches AI how to think”?

`AGENTS.md` is a Markdown file placed at the root of the project. It works like an **instruction and rules manual** for AI. Every time a new session is started, the AI ​​reads this file and begins to understand the context of the project — architecture, conventions, commands, design decisions, what it can and cannot do.

In my project, `AGENTS.md` has **773 lines**. It is not a README. It is not documentation for humans. It is a written document **for the AI ​​to interpret and follow**. Contains:

- Complete system architecture
- Code standards that must be followed
- Available commands (tests, lint, build)
- Mandatory safety rules
- Naming conventions
- What should never be done (such as committing without authorization)
- Folder structure and responsibilities for each module

```text
Estrutura simplificada do que o AGENTS.md cobre:
├── 🚀 Comandos Essenciais (setup, testes, lint)
├── 🏗️ Arquitetura e Convenções (padrão async-first)
├── ⚙️ Características Técnicas (banco, auth, carrinho)
├── 📝 Arquivos que NÃO devem ser commitados
├── 🔧 Dicas de Desenvolvimento (10 regras práticas)
├── 📋 Mudanças Implementadas e Pendências
├── 🔒 Requisitos de Desenvolvimento Seguro
└── 📚 Referências Internas
```

### Why 773 lines? {/* #por-que-773-linhas */}

Because AI needs **explicit context**. She doesn't make intelligent guesses—or rather, she does, but she's often wrong. When I asked "create an authentication endpoint", the AI ​​could create it with synchronous SQLAlchemy, or use `session.query()` instead of `select()`, or forget to use `async def`. Everything wrong for the project pattern.

Every time I fixed an error like that, I added the rule to `AGENTS.md`. **The file grew organically, error by error, correction by correction.** It was a kind of "error diary" that turned into a manual.

## How AGENTS.md works in practice {/* #como-o-agentsmd-funciona-na-prática */}

I will give a concrete example. In the beginning, when I asked the AI to create an endpoint, it did something like this:

```python
# Errado - a IA gerava isso no início
from sqlalchemy.orm import Session

def get_users(db: Session):
    return db.query(User).all()
```

After several corrections, I added the "Async-First Standard" section to `AGENTS.md`:

```python
# Correto - agora a IA sempre gera isso
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

async def get_users(session: AsyncSession):
    result = await session.execute(select(User))
    return result.scalars().all()
```

The change was not just syntactical. It involved an **architectural philosophy** — async-first, SQLAlchemy 2.0, asynchronous sessions, explicit relationship loading. Everything documented in `AGENTS.md` with examples of what to do and what **not** to do.

Another example: the AI ​​used to create migrations without `COMMENT ON COLUMN`. Column documentation is important for maintenance. I added the rule:

```markdown
**Comentários em colunas**: Toda coluna nova criada em migrations deve ter 
`COMMENT ON COLUMN` explicando o objetivo, o motivo da criação e o que é 
armazenado.
```

From that point on, the AI started to automatically generate migrations with comments.

## What AI Delivered (and What I Did) {/* #o-que-a-ia-entregou-e-o-que-eu-fiz */}

I'll be blunt: **I didn't type a line of Python code**. All business logic, endpoints, models, schemas, tests, migrations — everything was generated by AI. My participation was:

- Define the architecture on the `AGENTS.md`
- Create detailed prompts for each feature
- Review the generated code (each line)
- Fix bugs and add rules to `AGENTS.md`
- Manually test the features
- Making design decisions when the AI hesitated
- Periodic security reviews

The project resulted in:

| Metric | Value |
| --- | --- |
| Commits | 230 |
| Python Files | 119 |
| Python Lines | 66,158 |
| HTML files | 55 |
| HTML lines | 19,908 |
| SQL Migrations | 5 |
| Lines in AGENTS.md | 773 |
| Duration | ~4 months (April–August 2026) |

### What the project is {/* #o-que-o-projeto-é */}

It is a complete web application for statistical analysis. Includes:

- **FastAPI API** with JWT RSA authentication
- **PostgreSQL database** with custom domains and audit triggers
- **Cart system** with payment via InfinitePay (Pix and Card)
- **Asynchronous worker** for analysis processing
- **Admin panel** with dashboard, metrics and user management
- **Frontend** with Alpine.js and Jinja2 (minimalist cyberpunk)
- **Unit and E2E Tests** with Playwright
- **Migration system** versioned

All of this built by an AI that I controlled through the terminal.

## The secret: AGENTS.md as long-term memory {/* #o-segredo-o-agentsmd-como-memória-de-longo-prazo */}

The great thing about `AGENTS.md` is not just documenting rules. It's creating a **persistent memory** for the AI. Without it, each new session started from scratch. The AI ​​did not remember previous decisions, established patterns, or mistakes it had already made.

With the `AGENTS.md`, the AI arrives at the project and already knows:

- "This project uses async-first, never synchronous"
- "Use `select()` instead of `session.query()`"
- "Monetary values are `Integer` in cents, never `Float`"
- "Use `with_for_update()` in any financial flow"
- "Never commit without explicit user authorization"
- "Canvas with Chart.js must have `animation: false` to avoid infinite loop"

This last rule, by the way, came from a bug that cost me hours. The AI ​​generated a Chart.js chart inside an Alpine.js `<template x-if>`. The canvas was removed and re-added to the DOM, and Chart.js went into an infinite loop trying to call `ctx.save()` in a null context. Classic mistake. After solving it, I added the rule to `AGENTS.md` — and the AI ​​never made that mistake again.

## Tips for those who want to replicate the model {/* #dicas-para-quem-quiser-replicar-o-modelo */}

If you want to use AI to develop real projects, here are some tips based on my experience:

1. **Start with AGENTS.md before any code**. Define architecture, standards and rules. The more detailed, the better.

2. **Treat the AI ​​like a learner, not a senior**. She needs explicit instruction. Don't assume she "knows" what to do.

3. **Read each line of generated code**. It doesn't matter if there are 100 or 10,000 lines. Read everything. It's the only way to guarantee quality.

4. **Document errors**. When the AI ​​makes a mistake, don't just fix it — add the rule in AGENTS.md. This creates an accumulative memory.

5. **Use clear methodology**. I used Extreme Programming (XP) with Pair Programming. I was the Navigator, the AI ​​was the Pilot. Without a methodology, you lose control.

6. **Don't be in a hurry**. The project took 4 months. It's not instantaneous. But the result is consistent and working.

## Conclusion {/* #conclusão */}

The `AGENTS.md` is not magic. It is a text file. But it represents something powerful: the ability to **transfer human knowledge to an AI** in a structured and persistent way. Every line in this file is a decision I made, a mistake I corrected, a standard I established.

The most interesting thing is that the file continues to grow. Each new feature brings new rules, new learning. It is a living document, which evolves along with the project.

And most importantly: **I'm not a Python programmer**. I never went. But with the AI ​​as the Pilot and me as the Navigator, I managed to build a medium-sized project that works, has tests, has security, has documentation and has an architecture that makes sense.

AI does not replace the developer. It amplifies what you already know. And if you don't know anything about the language, `AGENTS.md` is the bridge that connects your domain knowledge to the code that the AI ​​generates.

---

## References {/* #referências */}

- Silva, B. N. (2026). *I used AI to create a component in an "unknown"* programming language. BlogBruno. Available at: [I used AI to create a component in an "unknown" programming language ](http://localhost:3000/blog/utilizei-ia-para-criar-um-componente-em-uma-linguagem-de-programa%C3%A7%C3%A3o-desconhecida)

- Akita, K. (2026). *From Zero to Post-Production in 1 Week - How to use AI in Real Projects*. Akita Chronicles. Available at: [https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/](https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/)

- OpenCode AI. *AI tool for development via terminal*. Available at: [https://opencode.ai](https://opencode.ai)

- Kilo AI. *IDE with integrated AI for development*. Available at: [https://kilo.ai](https://kilo.ai)
