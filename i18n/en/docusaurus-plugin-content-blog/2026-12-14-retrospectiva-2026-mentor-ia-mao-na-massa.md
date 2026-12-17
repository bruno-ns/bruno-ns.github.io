---
slug: retrospectiva-2026-mentor-ia-mao-na-massa
title: "2026: I mentor, AI hands-on"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, prompt-engineering]
---

In March I wrote that AI had managed to create **a** component in xHarbour and I was surprised. In December I look back and see a component library, a working debug, a VS Code extension with screen editor and a documentation site in four languages. I hardly wrote any of these lines of code. But you also couldn't have done any of this without me. This article is about this division of labor. 🧭

{/* truncate */}

**If you want to jump straight to the lessons, go to the section: [What I Learned From Mentoring an IA](#o-que-eu-aprendi-sendo-mentor-de-uma-ia).**

## The year in a timeline {/* #o-ano-em-uma-linha-do-tempo */}

- **2025**: disappointment. The AI ​​went into a loop and deleted a business rule for the build to pass. I missed a weekend.
- **March 2026**: the new chance. The first component in xHarbour, with the AI ​​reading a library to learn the language.
- **April to August**: an entire project in Python (which I didn't even know how to program) with free models and a 773-line `AGENTS.md` ([I counted here](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md)).
- **October to December**: back to xHarbour, now at Claude Code with the Opus models, and everything this series told.

## How much did it cost in tokens {/* #quanto-custou-em-tokens */}

Those of you who use AI to program already know: large projects are very time consuming. I did an approximate survey of local records of Claude Code sessions, from November onwards (the oldest records were not saved on my computer):

![Three cards: 9.2 thousand AI responses between 11/10 and 12/16/2026; 11.7 million tokens written by AI, including code, texts and commands; 2.8 billion context tokens reread, most in cache.](/img/serie-ia-xharbour/numeros-da-ia.svg)

The frightening number is 2.8 billion, but it needs to be understood: with each response, the AI re-reads the context of the conversation (the rules, the files it has already read, what has already been done). Most of this comes from the cache and costs much less than a new token. The number that shows the real work is in the middle: **11.7 million tokens written**, between code, documentation, tests and explanations for me.

> *Was it worth it? For what was delivered, yes. But I'm aware that it's not cheap, and that's why I insist so much on a well-done prompt and registered rule: every unnecessary turn is a token thrown away.*

## The division of labor {/* #a-divisão-do-trabalho */}

![Diagram: I, as mentor and navigator, decide what to do, write the prompt with context, review each line and test it on the real screen; the AI, as a pilot, reads the example code, plans, writes the code, compiles it, runs the tests and documents what it learned. The two parties are in testing and checking. If the AI ​​learned something, it becomes a rule in .agents; If I made a mistake, I point it out, she corrects it and records it.](/img/serie-ia-xharbour/fluxo-mentor-ia.svg)

Since March I have been using the *pair programming* idea from Extreme Programming: I am the **navigator** and the AI ​​is the **pilot**. Over time this became clearer:

**What's mine:**
- know what the system needs (no one better than those who experience ERP on a daily basis);
- write the request with context: what to do, why, what cannot be broken, which files serve as an example;
- review what was done and **test it on the real screen**;
- decide when something is ready.

**What about AI:**
- read code (a lot of code) and learn the pattern;
- write, compile, run automated tests;
- investigate the cause when something goes wrong;
- document what you learned so you don't make mistakes again.

## What I learned from mentoring an AI {/* #o-que-eu-aprendi-sendo-mentor-de-uma-ia */}

### 1. AI learns from example, so choose the example wisely {/* #1-a-ia-aprende-com-exemplo-então-escolha-bem-o-exemplo */}

What excited me most this year was seeing the AI learn FiveWin by reading the library source and the project's good screens. But she learns the pattern you show, including the bad one. When I indicated a poorly written screen as a reference, she copied the defects. Choosing the example became part of the prompt.

### 2. An error that becomes a rule does not return {/* #2-erro-que-vira-regra-não-volta */}

Each trap discovered became a note on `.agents/`. Broken accents due to saving in UTF-8, `.bat` that does not run without CRLF, the window style that blocked the screen, the class that was not registered. Today there are more than 6 thousand lines of context, and each line is an error that cannot be repeated.

### 3. Monitoring and testing is the most important part {/* #3-monitorar-e-testar-é-a-parte-mais-importante */}

This is the point I most want to make. The AI ​​of 2026 is very good, but **it makes mistakes**, and some errors only appear when someone uses the system. Some real cases from this year:

- **The field that became an object without warning.** A way of writing the command (`VAR` followed by `DATASET`) made the preprocessor understand something else: the variable received the field object. It compiled without any warning. Just testing the screen appeared.
- **The save that broke in a tab.** A test screen with the mandatory options field empty, within a tab, gave an error when saving. The routine that takes focus to the field forgot that a group of options is not a window. I found it by testing; the AI ​​corrected it in the component, and the error no longer existed on **all** screens, not just that one.
- **The resource of a real screen was overwritten.** A test screen was created with the same file name as a real screen, and the script that compiles the resources wrote the test over the production screen resource. I caught it by looking at what had changed before the commit.
- **The files deleted from the temporary folder.** To clean two log files that it had created, the AI ​​ran a wildcard command (`*.txt`) in the Windows temporary folder and deleted files from other programs along with it. It wasn't anything important, but it was a good lesson: she warned me herself, recorded the rule ("delete only by exact name") and didn't repeat it.

In all these cases, the AI ​​was the one who found the cause and corrected it. But it was the test that realized something was wrong. Therefore, in my rules, every task ends with the AI ​​saying **what was tested and what was not**, and I read that part very carefully. One of the phrases I wrote to her the most this year was: *"stop being stupid and generating code with bugs: analyze properly what you haven't tested"*.

### 4. Automated testing for AI, manual testing for me {/* #4-testes-automatizados-para-a-ia-testes-manuais-para-mim */}

In the VS Code extension, the AI wrote 489 automated tests. Even so, I approved 41 versions following a script of 302 manual steps. One does not replace the other: automated testing ensures that what used to work continues to work; The manual guarantees that what was done is what I wanted, and even then problems appeared or it wasn't well "designed".

### 5. In-depth knowledge remains essential {/* #5-conhecer-a-fundo-continua-sendo-essencial */}

I repeat what I said in March, now with more certainty: if I didn't know xHarbour, FiveWin and the ERP inside out, I wouldn't know what to ask for and maybe I wouldn't even realize when the answer was wrong. AI greatly speeds up who knows where to go. For those who don't know, it can accelerate in the wrong direction.

## What remains of 2026 {/* #o-que-fica-de-2026 */}

I started the year disappointed with AI and ended it excited, but not dazzled. Today's AI can learn a poorly documented language by reading code, write thousands of consistent lines, investigate a bug inside the "virtual machine" of a 2020 compiler, and document it all for beginners in four languages. That's impressive. But what turned this into something **consistent** was the method: orders with context, registered rules, in parts, tests on everything and a human checking each delivery.

I follow the same motto as in March: I am an eternal learner. *"Teach the righteous, and he will increase in knowledge"* (Proverbs 9:9b). In 2027 I want to take this method and continue evolving, so that it's not just me who is the mentor, and so that more ERP screens leave the old way.

## The series numbers {/* #os-números-da-série */}

| What | Quantity |
| :---- | :------------ |
| Commits to components | 70 |
| Components created | 13 |
| Pull requests in the extension | 8 (+ 2 documentation) |
| Automated tests in the extension | 489 |
| Approval versions / manual steps | 41 / 302 |
| AI Answers (Nov–Dec) | ~9.2 thousand |
| AI-written tokens | ~11.7 million |
| Lines of code written by me | almost none (only small adjustments) |

And the lines, separated into code, comments and blank:

| Lines | Code | Comments and documentation | Blank | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inserted in components | 14,266 | 17,267 | 9,053 | 40,586 |
| Real screen before (`cad_0001`) | 471 | 112 | 117 | 700 |
| Real screen after (`teste_cad_0001`) | 96 | 22 | 17 | 135 |
| Line-by-line debug | 1,833 | 1,074 | 399 | 3,306 |
| Extension (all branches) | 17,013 | 7,993 | 2,861 | 27,867 |

And that last line is not a reason to be proud in itself, not to mention that it is even dangerous if it is misunderstood. The pride is that, even without writing the code, every line passed my eye and my test before being considered ready.
