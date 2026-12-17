---
slug: ia-aprendeu-xharbour-lendo-codigo-componentes
title: "AI learned xHarbour by reading code: from one component to an entire library"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

In March I was surprised that AI managed to create **a** component in xHarbour. Now, a few months later, she helped me build an entire library of visual components, with database registration, search, tabs, paginated grid and documentation. And the most impressive thing: she learned all of this by reading example code. 🤯

{/*truncate*/}

**If you want to skip the story and go straight to the technical part, go to the section: [The components that were born](#os-componentes-que-nasceram).**

## Where did I stop {/* #onde-eu-tinha-parado */}

In the March article I said that I made the AI "study" xHarbour by reading a graphical library with object-oriented code, I created the `AGENTS.md` and a data entry component with CPF/CNPJ validation came out. It worked, I was happy, and I ended up saying that I would continue to evolve the component.

What was supposed to be "evolving a component" became something else. Looking at the project I work on, an **ERP for the financial sector** with thousands of sources in xHarbour and FiveWin, I noticed that every screen repeated the same things: declaring a data array, a `REDEFINE` for each field, loading the bank record by hand, validating a mandatory field by hand, assembling the `UPDATE` by hand... Screen after screen, the same code copied and pasted with small differences.

> *Note: for obvious reasons I changed the names of the project, screens and components in this article. O prefixo dos componentes aqui vai aparecer como `XS` e as telas como `cad_0001`, mas a estrutura e os números são reais.*

So the question I was asking myself changed: **can AI help me build a library of components that eliminates this repetition?**

## The tool: Claude Code with Opus templates {/* #a-ferramenta-claude-code-com-os-modelos-opus */}

In previous articles I masked the tool name and then used tools with free templates. This time I'll be direct: all the work in this series was done in **Claude Code**, running in the terminal (WSL, within Windows), with the **Claude Opus** models. I used Claude for a very simple reason, firstly to test whether it was more efficient than free tools, and look, it produced a much better result, and I'll continue with it until I decide to test another paid AI tool.

I started paying for the basic plan for just one month so I could test it, and I ended up liking the results. The real project scenario is a large, detailed ERP from an old environment: 2020 compiler, FiveWin graphics library, Windows-1252 files, `.bat` scripts that only work with CRLF, `.rc` resources compiled with `brc32`. And I confess that this part surprised me a lot.

> *This is not advertising, no one paid me anything (I wish lol). It's just the tool I used and I think it's fair to say what it was.*

## AI learning from example code {/* #a-ia-aprendendo-com-código-de-exemplo */}

Here's the thing that excited me the most all year. xHarbour has little material on the internet, and FiveWin even less. The AI ​​doesn't "know" FiveWin the way it knows React or Java. So how did she do it?

**Reading the code.** I showed where the FiveWin sources were (the library's `source` folder, with the classes `TGet`, `TXBrowse`, `TFolderEx`, `TDialog`...) and some sources from the ERP itself that I knew were well written. From then on she:

- read the parent class before inheriting (`CLASS TXSGet FROM TGet`), to know which `DATA` and `METHOD` existed;
- checked the parameters that FiveWin passes to each event block before using (and this avoided a lot of errors, I'll tell you later);
- I copied the **pattern** of the screens that I indicated as good examples, and not that of the bad screens;
- and when I discovered something new, I recorded it in a notes file so as not to make mistakes again in the next session.

This last point is what made the difference. In March, AI learned and forgot. Now she learned and **noted it down**. Each trap found became a section in the `.agents/notas-componentes.md` file, and the next time she read it before moving. It's the same principle that I talked about in the [AGENTS.md](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md)] article, but applied in a language where AI starts practically from scratch.

## The components that were born {/* #os-componentes-que-nasceram */}

There were 13 components, all inheriting from FiveWin controls, plus support classes. A single `#include "xs.ch"` brings it all to the screen.

| Command | What is it for |
| :------ | :------------- |
| `XSGET` | Field with type: CPF, CNPJ, CEP, date, time, currency, decimal, telephone, email, account... with mask, validation, mandatory and search F2 |
| `XSMULTIGET` | Multi-line text with character limit and counter |
| `XSPERIODO` | Start and end date in a single command, with shortcuts (today, this month, last 30 days) |
| `XSCOMBOBOX` | Drop-down list with the amount going to the bank and highlighting mandatory |
| `XSCHECKBOX` | Check box that records `1/0`, `S/N` or whatever you want |
| `XSRADIO` | Exclusive options, with the recorded value of each one |
| `XSBROWSE` | Array or SQL grid, paginated on demand, with database filters, in-cell editing and export |
| `XSBUTTON` / `XSBTNBMP` | Buttons with type: save, exit, clear |
| `XSDATASET` | Screen recording: loads by key, validates mandatory and records (without window) |
| `XSDIALOG` | The dialog with mode (Add, Change, View) and focus on the first field |
| `XSFOLDER` | Tabs that find pages by name alone |
| `XSPESQUISA` | The generic search screen (F2), which also opens the registration |

In practice, a field that previously needed a mask, validation and mandatory color written by hand, now looks like this:

```xbase
#include "xs.ch"

REDEFINE XSGET cCpf     TYPE GET_TYPE_CPF      ID 103 OF oDlg
REDEFINE XSGET dNasc    TYPE GET_TYPE_DATA     ID 104 OF oDlg
REDEFINE XSGET nRenda   TYPE GET_TYPE_MOEDA    ID 105 OF oDlg   // alinhado à direita sozinho
REDEFINE XSGET cFone    TYPE GET_TYPE_TELEFONE ID 106 OF oDlg   // fixo, celular ou 0800
REDEFINE XSGET cNome    LABEL 'Nome:' REQUIRED .T. MAX_LENGTH 40 ID 102 OF oDlg
```

In the middle of development I had an idea that I had already used when I programmed in Delphi and that is to make the `Data Set` component to communicate with the database and store information in it such as table, schema and other things needed to interact with the database. So `XSDATASET` was born where the idea was to create an object and store the database data and in the `XSGET` component an attribute with the name of the database column that that field is linked to.

Example where loading and recording in the bank, a `XSDATASET` connected to the fields:

```xbase
DEFINE XSDATASET oDsCliente TABLE 'cad_cliente' KEY 'cli_id' AUTOINCREMENT

REDEFINE XSGET DATASET oDsCliente FIELD 'cli_nome' LABEL 'Nome:' REQUIRED .T. ID 102 OF oDlg
REDEFINE XSGET DATASET oDsCliente FIELD 'cli_cpf'  TYPE GET_TYPE_CPF          ID 103 OF oDlg

// O botão salvar confere os obrigatórios, monta o INSERT ou o UPDATE e grava
REDEFINE XSBTNBMP TYPE BTN_TYPE_SAVE DATASET oDsCliente ID 501 OF oDlg
```

Notice that in the second block the field doesn't even have a variable. The value is inside the dataset and whoever needs it asks the dataset (`oDsCliente:Value( 'cli_nome' )`). Maybe in another article I'll show a real full screen before and after this, and how much code was gone.

## The difficulties (and there were many) {/* #as-dificuldades-e-foram-muitas */}

It would be dishonest to say that it was just a matter of sending a prompt and beautiful code would come out. There were a lot of things that only appeared when I actually opened the screen. Some that were highlighted:

### The system closed without leaving an error {/* #o-sistema-fechava-sem-deixar-erro */}

That was the worst. I opened the screen, closed it, and the entire system disappeared. No `log`, no message, nothing. After much investigation (the AI ​​reading the FiveWin button source line by line), we discovered that the button image was released twice by GDI+. Windows killed the process without giving it time to record anything. In this part there was a moment when I asked the AI ​​to add `log` records to the file all the way to the button click, only then did the AI ​​understand where the problem was. Here's a tip for those who understand.

### The screen would freeze at 100% CPU {/* #a-tela-travava-com-100-de-cpu */}

On a tabbed screen, clicking a button left the system "Not Responding" forever. The cause was a style (`DS_CONTROL`) in the tab pages: the Windows dialog manager entered the hidden pages looking for the next control and never exited the loop. It took away the style, it resolved. But to get to that... lol.

### "Cannot create Dialog Box" {/* #cannot-create-dialog-box */}

Sometimes the screen opened, sometimes it didn't. It depended on which screen had been opened before! FiveWin registers the window class with the Harbor class name, so my `FROM TFolderEx` class registered `TXSFOLDER`, but `.rc` called for `TFolderEx`. If no screen with the original folder had been opened before, Windows refused the entire dialog.

### Broken accents and scripts that did not run {/* #acentos-quebrados-e-scripts-que-não-rodavam */}

The fonts are Windows-1252 and the AI, in the beginning, saved in UTF-8 and the accents became `�`. And the `.bat` need CRLF: with LF the CMD simply doesn't find the `CALL :LABEL` labels. It became a rule at `AGENTS.md` in the first week.

### The preprocessor and multiple inheritance {/* #o-pré-processador-e-a-herança-múltipla */}

The commands (`#xcommand`) are a separate language. There were clauses that didn't work because they were in the wrong order of the rule, and there were cases where writing `VAR` followed by `DATASET` made the preprocessor understand another form of the command, the variable received the field object and **compiled without any warning**. This type of error only appears when testing.

> *Here comes an important part that I defend in the use of AI, where I am the mentor and the AI is the one who does it, where testing each part is necessary and after finding an error, guide the AI with the details of where it found it, after which event, before which event, so these cases of errors and failures the AI can find, **but I was the one who realized that something was wrong, testing the screen**.*

## The main commands I used {/* #os-principais-comandos-que-usei */}

It's not just talking to the AI. Over time I created some shortcuts that sped things up a lot:

- **`AGENTS.md` as index**: it became small and only points to the guides by subject within the `.agents/` folder (syntax, team conventions, FiveWin, compilation, components...). The AI ​​reads only what it needs for the task.
- **`/newcomponent`**: a guided flow to create a new component, with mandatory rules (every parameter has a clause in the command **and** a method in the object, usage guide, test screen).
- **`/commit`**: the commit flow in the Conventional Commits pattern, which I had already shown in March.
- **Compile before saying finished**: the AI ​​compiles what changed with `harbour.exe -w3`, compares the warnings with the previous version and tells me what has and has not been tested.

```text
Estrutura atual da pasta de contexto da IA:
.agents/
├── AGENTS.md               (índice: regras que valem sempre + onde buscar cada assunto)
├── notas-componentes.md    (armadilhas já descobertas)
├── component-flow.md       (/newcomponent)
├── commit-flow.md          (/commit)
├── docs/                   (toolchain, catálogo de componentes, editor de telas, debug...)
└── rules/                  (sintaxe, convenções, comentários, FiveWin, .rc, .bat)
```

## The numbers {/* #os-números */}

| What | Quantity |
| :---- | :------------ |
| Commits to components | 70 (30 feat, 17 docs, 10 fix, 6 test, 5 refactor, 2 build) |
| Components | 13, plus support classes |
| Manual Test Screens | 21 |
| Usage guides (one per component) | 12 |

Separating what was inserted in these commits:

| Lines | Code | Comments and documentation | Blank | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inserted in component commits | 14,266 | 17,267 | 9,053 | 40,586 |

![Stacked bar chart with component lines per folder, separated into code, comments and documentation, and blank: 6,410 code classes, 4,899 comment classes and 3,888 blank classes (15,197 in total); context of IA 6,252 and guides 5,495, only documentation and blank lines; 3,665 test screens; .ch commands 2,677; common functions 1.756.](/img/serie-ia-xharbour/componentes-linhas-por-parte.svg)

> Don't be alarmed when you see more comments than code, in real development and with real good practices this is how it happens, you leave comments sometimes larger than the function itself to demonstrate how to use it, the objective and any level of developer knows what to do with that function.

Notice one thing in the graph: the AI ​​context (the `.agents` folder) has more lines than the usage guides. This is not an exaggeration, it is an investment. Every line there is an error that cannot be repeated.

### How long until it becomes stable? {/* #quanto-tempo-até-ficar-estável */}

Adding the sessions, many of which took place at night after work, it took just over **three weeks of effective work** until I considered the library stable: with the components used in real screens, the test screens passing and no new errors appearing. Most of this time wasn't the AI ​​writing code, it was me testing, finding problems, explaining the problem and checking the fix.

## My impression {/* #minha-impressão */}

In March I finished the article in surprise. Now I finish excited. The AI ​​of 2026 is no longer the one that deleted my business rule for the build to pass. It reads code from a language that almost no one uses, understands the pattern, follows the rules I write and, most importantly, **tells you when you haven't tested something**.

But what I said before still applies: if I didn't know xHarbour and FiveWin in depth, I wouldn't know what to ask for, nor would I realize when the answer was wrong. AI gets its hands dirty; I continue to be the one who knows where the dough has to go.

## Next articles in the series {/* #próximos-artigos-da-série */}

1. **AI learned xHarbour by reading code** (this article)
2. [How much code I didn't write: the same screen before and after](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md)
3. [Line-by-line debug in VS Code: goodbye to `?`](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md)
4. [The extension no one else maintained and the screen editor I always wanted](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md)
5. [2026: I mentor, the hands-on AI](./2026-12-14-retrospectiva-2026-mentor-ia-mao-na-massa.md)
