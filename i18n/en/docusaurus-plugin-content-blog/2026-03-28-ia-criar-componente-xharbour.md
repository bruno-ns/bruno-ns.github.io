---
slug: utilizei-ia-para-criar-um-componente-em-uma-linguagem-de-programação-desconhecida
title: "I used AI to create a component in an \"unknown\" programming language"
authors: bruno-silva
tags: [ia, harbour]
---

Can AI really program autonomously in an "unknown" language with little documentation? 🤔

{/* truncate */}

**If you want to skip the story and go straight to the practice, go to the section: [Insights before talking to IA](#insights-antes-de-falar-com-a-ia).**

Although my programming base is Java — both in college and professionally — in 2020 I received the challenge of developing in xHarbour (or Harbor).

I had never heard of this language until then. Of course, I searched the internet and realized that it didn't deviate from the reality of a standard programming language. It is object-oriented and has a common structure and syntax, with its traditional "IF and ELSE". I spoke to my contractor, accepted the commitment, and began my programming journey on xHarbour.

## The unknown language (xHarbour) {/* #a-linguagem-desconhecida-xharbour */}

It's a language with little content available on the internet, but what exists is good and helps a lot. I did what every developer does (or should do) when learning a new language: I read the official documentation. I started looking at native functions, syntax, how to build a class and I began to understand everything. In parallel, I started programming at the company, asking a lot of my co-workers who already knew the technology — and I asked a lot of questions!

> *I note that I called it an "unknown" language in the title because it doesn't usually appear in the main results of surveys like [Stack Overflow Developer Survey](https://survey.stackoverflow.co).*

Despite the little online content, I learned easily. I confess that I was surprised by what language can do. It does not lag behind many modern languages. I analyzed the native source code and the attached examples, delving deeper with each new demand.

One of the things we had was a graphics library (GUI) with several components, of which I also had access to the source code. I realized that I could create specific components for the project I took on, aiming to reduce the need for repetitive coding or optimize existing screens. I ended up not doing this at the time due to the volume of urgent demands and lack of time.

## The Age of Artificial Intelligence {/* #a-era-da-inteligência-artificial */}

Currently (I write this in 2026), we are in an Artificial Intelligence race. Everything started to gain strength between 2022 and 2023, with significant developments. I've been testing different AIs, models and contexts. I realized that they helped a lot, but when it came time to **develop real projects**, the result was not what I expected.

I'm talking about developing a medium-sized project: routes, complex business rules, data validation, two-factor authentication, architecture, unit tests, CI/CD, etc. At the turn of the 2025 semester, I tried to create a project in Java with the help of AI. I made a sketch in Markdown about the objective, architecture and layers. I sent *prompts* and it generated a list of tasks ("To-Do"). I refined this list and instructed the AI ​​to do it part by part.

The premise was: before making the *commit*, the AI ​​needed to test by doing the *build*. Then, I manually tested it myself to avoid false positives and read **every line** of code generated. Nothing, absolutely nothing, that the AI ​​wrote I stopped reading, I looked at every code it generated.

In the first tasks, it was smooth. But there came a time when the AI ​​started to make mistakes. There were moments where I would undo everything, point out the error, give new instructions and ask to redo it. Until it went bad: she entered a loop that seemed endless. She would get the coding wrong, the *build* would break, she would read the error herself and try to fix it, but it only got worse. He began to "hallucinate" and went completely out of scope.

### My Disappointment {/* #minha-decepção */}

It got to the point where the AI ​​deleted an entire business rule only for the error to disappear in the *build*. That, for me, was the end. I had already spent almost my entire weekend, not to mention my entire weekend, to not have something consistent.

> *I must highlight that the basics of a project the AI ​​delivered perfectly: login, routes, repositories, Git configurations and libraries. Among other things that every beginning of a project has.*

I was disappointed and tired with what was generated. The lesson was: AI was useful for many things, but not for developing a medium-sized project from end to end. And what I wanted to do wasn't that complex.

## Emergence of a new chance {/* #surgimento-de-uma-nova-chance */}

We have reached 2026. A lot of water has passed under the bridge: tool developments, context improvements, etc. One day, reading the blog of a developer and entrepreneur who had exactly the same problem as me, I came across the article: [From Zero to Post-Production in 1 Week - How to use AI in Real Projects](https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/).

From reports, AI had finally reached a much higher stage. Given this new perspective, I decided to put it to the test: I'm going to make the AI ​​create a complex visual component in xHarbour, inheriting GUI classes from an existing library. Let's see if she can handle it.

## Insights before talking to AI {/* #insights-antes-de-falar-com-a-ia */}

Reading the aforementioned publication, I identified something that I already did instinctively, but didn't make clear to the AI: the use of the **Extreme Programming (XP) and Pair Programming** methodology. As the article says: *"A code generator receives a spec and returns output. A pair of pair programming talks."*

I made it clear to the AI that we would use XP. I would be the **Senior Navigator** (setting the direction, questioning decisions, correcting the route) and the AI ​​would be the **Pilot** (writing the code, testing and presenting solutions).

*(Confession: I haven't applied tests or CI covered in XP at this time. I did this deliberately for a good reason, don't judge me!)*

The golden *insight* was this: use a clear methodology, treat the AI as a learner and take directional control.

## Making AI study {/* #fazendo-a-ia-estudar */}

I started by creating a file called `IDEA.md`. There I wrote that we would use Extreme Programming, our roles, the project objective, the language and the folder structure.

Since xHarbour has little public knowledge base, I had the AI ​​"study" the language. I directed the reading to a specific folder containing a library with well-structured object-oriented code in xHarbour, in addition to its documentation. I asked at the prompt to analyze each file and class inheritance in depth.

The AI ​​read it in good time, not too fast but it also didn't take an hour to read the entire folder.

After reading, I executed a command from the AI ​​tool (`/init`). Basically, this creates a file called `AGENTS.md`, which works as an instruction manual and rules so the AI ​​doesn't get lost during sessions. (Many AIs use this instruction mechanic at the project level, operating directly from the Linux terminal in the root folder).

> Note: I was using AI on a Linux terminal. Many AIs for development have this type of interaction where you use the terminal to speak directly to the AI ​​and it has access to the folder you are in on the terminal (as long as you authorize reading the folder).

The AI ​​processed the library and created coding guidelines, syntax, suggestions for improvements, and commenting standards. This generated 6 rules Markdown files, referenced in `AGENTS.md`.

```text
Estrutura gerada pela IA para entender o contexto do projeto:
.iacode/
├── .gitignore
├── commit-flow.md
├── component-flow.md
├── estudo.md
└── rules/
    ├── comentarios.md
    ├── library.md
    ├── melhorias.md
    └── sintaxe.md
```

| Note: The `.iacode` folder name is fictitious. I decided to ensure that you who are reading this material do not get stuck or migrate to a specific AI, but seek to find out if your AI has the same features reported here. The `.gitignore` file was created by the AI ​​itself.

## Component {/* #componente */}

Finally I started developing the first component in xHarbour: a customized input for data entry, like any `<input>` in life. I described the parent class to inherit from, the file name, the need for a `.ch` file for constants (DEFINE in Harbor), and the creation of pseudofunctions. I also asked for a native implementation of CPF/CNPJ validation (with messages and background color change in case of error), validation that I consider basic for this type of component.


Of course, here I am greatly summarizing the prompt sent to IA, as it consisted of several lines. I spent a good 30 minutes crafting this detailed prompt — and a few more minutes making coffee.

I sent the instructions and the "magic" began. The AI ​​created a to-do list in the terminal and executed it. In the first review of the generated code, I noticed the lack of initialization of some variables from the inherited class, duplicate attributes and the use of undeclared constants in the `.ch` file.

I reported the details to the AI. I instructed that the CPF/CNPJ validation function could be simplified and extracted to a dedicated `.prg` file.

> I apologize for not posting the prompts used here, as I didn't expect the AI ​​to do what I wanted so well, as after all I already had a problem with it not doing correctly what I asked for, which is why I didn't have good expectations.
> But how the AI ​​fulfilled what I wanted made me very happy and I decided to write and report a little about it.

### Testing the component {/* #testando-o-componente */}

After a long time and a few more interactions with the AI, I finally tested the component by instantiating it via `REDEFINE` in a _Dialog_. And guess what? It didn't work, it generated an error, lol. 

I was already expecting an error. But to my delight it was something very simple, it was the lack of declaration of a constant that came from the parent class. All I had to do was create the constant in the `.ch` file and that's it, oddly enough **it worked perfectly**, it validated the CPF and CNPJ I entered, displayed messages and changed the background color as requested. 

I was very surprised and happy at the same time to be able to make the AI ​​write all the code while I was the co-pilot instructing it. **Yes, I didn't write any code, just prompts and reviews.**

> There were some very superficial details that I didn't mention here that I thought weren't necessary to try to be more direct in what I did. But I tried to report every detail here.

## My impression {/* #minha-impressão */}

Trying to analyze it from an outside the box angle I can say: if I hadn't delved into the language natively, I wouldn't know how to direct the AI. Making a component requires structure, behavior and methods. Although programming a component is not that simple. Therefore, understanding the language in depth remains essential.

Knowing the AI ​​tool and reading its documentation is also crucial. Without it, I wouldn't know the path, the available terminal commands, and the best model to choose.

I follow the motto that I am an **eternal learner**: *"Teach the righteous, and he will increase in knowledge"* (Proverbs 9:9b). I will continue to explore AI so that it generates more value with less friction.

--- 

## Flow to make life easier {/* #fluxo-para-facilitar-a-vida */}

From all the interaction, I had the idea of creating a flow for creating new components so that the AI wouldn't make the same mistakes. After all, flow and commands are one of the tools built into the AI ​​that I was using. (I note that this is not exclusive but many other AIs for developers use this same feature) 
And ended up creating a file called `.iacode/component-flow.md`

In the same vein, I created a flow and command to commit, to speed up my commit process, especially the part of describing what was done, the most time-consuming and "boring" part to do. Generated the file `.iacode/commit-flow.md`

Now I just need to send the command `/component` or `/commit` and the AI will start its own flow for each of the requests.

## Next steps {/* #próximos-passos */}

I will continue to evolve this component by adding zip code search and validation, phone validation, event triggering and other day-to-day needs in xHarbour. The goal is to make work easier not just for me, but for the entire team.

## Project Data {/* #dados-do-projeto */}

It took me about 11 hours (two nights of work) to finish everything. The effort resulted in 7 distinct commits (3 features, 1 chore, 1 fix and 2 docs).

### Generated component {/* #componente-gerado */}

| Archive | Lines | Type |
| ----------------------- | --------- | --------------- |
| `componente.prg` | 595 | xHarbour (.prg) |
| `componente.ch` | 158 | Include (.ch) |
| `valida.prg` | 442 | Functions (.prg) |
| **Component subtotal** | **1,195** | **Code** |

### AI Context Files {/* #arquivos-de-contexto-da-ia */}
| Archive | Lines | Type |
| -------------------- | --------- | --------------------- |
| `commit-flow.md` | 287 | Flow documentation |
| `component-flow.md` | 221 | Flow documentation |
| `estudo.md` | 79 | Study |
| `AGENTS.md` | 601 | Agent Handbook |
| `rules/*.md` | 934 | Rules |
| **Subtotal .aicode** | **2,122** | **Documentation** |

### Flow used {/* #fluxo-utilizado */}

See that it is a very summarized image but for those who read the publication you will be able to understand the image.

![Detailed technical flow diagram, with text in Brazilian Portuguese, illustrating a software development process that combines the Extreme Programming (XP) methodology with artificial intelligence. The diagram is organized top to bottom and left to right, with arrows connecting the sections.](/img/2026-03-28-ia-criar-componente-xharbour_fluxo_trabalho_pair_programming_com_ia.png)