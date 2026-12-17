---
slug: extensao-sem-manutencao-editor-de-telas-vscode
title: The extension that no one else maintained and the screen editor I always wanted
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin, vscode]
---

The Harbor extension for VS Code that everyone uses has stopped being maintained by the author. Instead of complaining, I decided to improve it. The result was 8 pull requests, 489 automated tests, a documentation site in four languages ​​and the functionality I've wanted since 2021: **design FiveWin screens by dragging components, within VS Code**, like a real IDE. 🎨

{/* truncate */}

**If you want to go straight to the screen editor, go to the section: [The screen editor](#o-editor-de-telas).**

## The problem with depending on something without an owner {/* #o-problema-de-depender-de-algo-sem-dono */}

Antonino Perricone's [harbourCodeExtension](https://github.com/APerricone/harbourCodeExtension) extension is the basis for programming Harbor in VS Code: colors, debugger, symbols, validation with the compiler. But the author stopped maintaining it. Using an extension that the developer will no longer maintain has a silent cost:

- bug that appears is not fixed (validator relative paths did not work in our project, for example);
- the things that are needed in everyday life never arrive: autocomplete that understands classes, warning of unused variables while typing, formatter that respects the team standard;
- and each VS Code update is a hope not to break anything.

Searching, I found a fork maintained by [ankerdata](https://github.com/ankerdata/harbourCodeExtension), with testing, CI and regular releases. My first question was: is it worth contributing to them or doing everything in my own fork, just for my project? I chose to contribute. I forked them and each improvement became **a separate, generic pull request**, with nothing specific to my ERP. What belongs to my project stays in my project settings.

> *This decision required more work (all in English, all with tests, all with documentation), but it makes sense: if the improvement is good for me, it's good for other Harbor developers too. And if one day they accept it, I'll stop keeping it alone.*

## What was done {/* #o-que-foi-feito */}

| PR | What |
| :- | :---- |
| 1 | Relative paths and `${workspaceFolder}` in the validator |
| 2 | False unused parameter warnings in preprocessor generated code |
| 3 | Hide a compiler warning type (`W0001`, for example) |
| 4 | Unused variables marked **as you type**, without compiling |
| 5 | Explanation of each compiler warning, in English and Portuguese, with quick fix |
| 6 | Formatter: capitals, spaces, and format **only changed lines** when saving |
| 7 | Autocomplete that understands the object class **and the screen editor** |
| 8 | `STATIC FUNCTION` that no one calls, marked as you type |

![Stacked bar chart with lines added by pull request, separated into code, comments and documentation, and blank: autocomplete + screen editor 12,682 of code and 16,344 in total; documentation site 496 code and 7,308 in total; 1,678 code formatter and 1,976 total; explanation of 857 code warnings and 1,528 total; unused variables 494 code and 679 in total; unused static routines 221 code and 356 total; preprocessor parameters 251 code and 346 in total; 204 code and 297 total validator paths; hide warnings 172 code and 266 in total.](/img/serie-ia-xharbour/extensao-linhas-por-pr.svg)

## The screen editor {/* #o-editor-de-telas */}

Until now, to create a screen in FiveWin, I edited the `.res` file using Visual Studio, clicking and dragging but without interaction or command to generate the `.prg`.

At the end are position and size in "dialog units". To find out if it was good, just compile the resource, link the system and open the screen. And then I still had to write a `REDEFINE` for each control in the `.prg`, with the same ID, without making a mistake.

Now it looks like this:

![Screenshot of the screen editor in VS Code: on the left, the registration screen with tabs and the selected Name field, with measurement lines showing the distance to neighbors; on the right, the component palette and the properties panel for the selected field; below, the tray with the screen dataset.](/img/serie-ia-xharbour/editor-visao-geral.png)

Right click on the `.rc`, or create a new one, **Harbour: Open in screen designer**, and the screen appears as it will appear in the program. Drag component from the palette, move, resize, align. The file remains a normal `.rc`, compiled with `brc32` to generate the `.res` file.

### The toolbar {/* #a-barra-de-ferramentas */}

![Screen editor toolbar: list of file dialogs, Go to field, align and same size buttons, grid, tab order, measurement mode, unit, zoom, dialog variable, copy and insert REDEFINE, generate the .prg and list of screen .prg.](/img/serie-ia-xharbour/editor-barra-ferramentas.png)

From left to right: the file dialog, **Go to** (finds any control on a large screen by ID, name or text), align and match size, grid, **tab order**, **measurements** and their unit, zoom, the dialog variable, copy/insert the `REDEFINE`, **generate the `.prg`** and the list of `.prg` linked to the screen.

### The palette with my components {/* #a-paleta-com-os-meus-componentes */}

![XS-filtered component palette, showing library components: button with image, button, grid, checkbox, drop-down list, dataset, tabs, field, multi-line text, period, options and search F2.](/img/serie-ia-xharbour/editor-paleta-componentes.png)

Here's the part I like most. The palette doesn't just have Windows and FiveWin controls: it has **the components of my project**. And I didn't register any of them by hand. The editor reads the `#xcommand REDEFINE` rules from my `.ch` files and assembles each component, with all clauses. Did you create a new clause in `.ch`? Saved, it appears on the panel. This works for any library, not just mine.

### The properties {/* #as-propriedades */}

![Properties panel of an XSGET field: component, text, ID, class, alignment, style, position, size, variable and the generated REDEFINE line; below, the command clauses such as VAR, DATASET, FIELD, LABEL, TYPE, VALID, REQUIRED and others, each with the type of value it accepts.](/img/serie-ia-xharbour/editor-propriedades.png)

Each clause of the command becomes a field, and under the name it says what it accepts: text, number, `.T./.F.`, object, code. The `DATASET` suggests the screen's datasets and the `FIELD` suggests the columns of that dataset. And notice the **REDEFINE** line at the top: it is exactly the code that goes to the `.prg`.

### Measures, as in a high-yield IDE {/* #medidas-como-numa-ide-de-alto-rendimento */}

![Screen editor with a selected field and orange measurement lines: the distance to the top field, to the next field and to the bottom edge of the page, with the numbers in pixels; equal distances appear in pink with the equals sign.](/img/serie-ia-xharbour/editor-medidas.png)

This was requested by me after using design tools: when moving a control, lines show the distance to the nearest neighbor on each side (or to the edge). When two distances are equal, they turn pink with `=`, so you can leave the space between the fields equal without counting the grid dot. And the field label counts as part of it, so as not to touch one field to another's label.

### Tab order {/* #ordem-de-tabulação */}

![Editor in tab order mode: each tab control shows a red number with its position, and the side panel lists the controls in Tab order, with arrows to change the order.](/img/serie-ia-xharbour/editor-ordem-tabulacao.png)

Press **T**, click on the fields in the order the Tab should follow (or drag in the panel). The `.prg` writes the `REDEFINE` in that same order.

> *Note that in the image the second radio option appears as "Button". It's a known limitation: the editor still treats each radio option as a separate control. It is noted for a future version.*

## The screen code exits by itself {/* #o-código-da-tela-sai-sozinho */}

Draw the screen you want, then just click **Generate / update the .prg** (Shift+F7), and `Voilà`:

```xbase
FUNCTION Clientes()

    // designer:begin CAD_0771
    LOCAL oDlg
    LOCAL oDsCliente

    DEFINE XSDATASET oDsCliente TABLE 'cad_cliente' KEY 'cli_id'

    DEFINE XSDIALOG oDlg RESOURCE "CAD_0771" TITLE "Clientes"

    REDEFINE XSGET DATASET oDsCliente FIELD 'cli_nome' LABEL 'Nome:' REQUIRED .T. ID 101 OF oDlg
    REDEFINE XSGET DATASET oDsCliente FIELD 'cli_cpf'  LABEL 'CPF:'  TYPE GET_TYPE_CPF  ID 102 OF oDlg
    REDEFINE XSBTNBMP TYPE BTN_TYPE_SAVE DATASET oDsCliente ID 501 OF oDlg
    // designer:end

    ACTIVATE XSDIALOG oDlg CENTERED     // daqui pra baixo é meu, o editor não mexe

RETURN NIL
```

The editor only rewrites what is between `designer:begin` and `designer:end`. And it works both ways: I changed a clause in the code and saved it? The screen receives the change. Did I change the screen? The code receives in the next update. Has it changed for both? He asks which one to keep.

And it warns of problems **before** the program runs: repeated ID, two fields linked in the same database column, empty mandatory clause, tab without a page in the `.rc`. Errors that before I only saw when creating the exe to open the screen or crashing in front of the user.

### How did it go to create a new screen {/* #como-ficou-criar-uma-tela-nova */}

1. Right click on the folder → **Harbour: New screen (.rc)**, type the name and title.
2. Drag the fields, fill in `DATASET` and `FIELD`, adjust with the measurements.
3. Shift+F7 generates `.prg`.
4. I compile the `.rc` and `.prg` as usual.

In the video, the complete path: the dataset with the table and schema, the fields, the Save button and the generated `.prg`. It starts without sound; To hear the narration from the beginning, click **Listen with narration**.

<div dangerouslySetInnerHTML={{__html: '<div style="position:relative"><video id="video-editor-de-telas" src="/img/serie-ia-xharbour/editor-de-telas.mp4" poster="/img/serie-ia-xharbour/editor-de-telas-capa.jpg" autoplay muted loop playsinline controls preload="metadata" style="width:100%;border-radius:8px;display:block" onvolumechange="if(!this.muted){var b=this.parentNode.querySelector(\'button\');if(b){b.style.display=\'none\'}}" aria-label="Vídeo do editor de telas no VS Code: o dataset é adicionado com tabela, schema e chave, os campos Nome e CPF e o botão Salvar são arrastados e configurados, e o Shift+F7 gera o código .prg da tela."></video><button type="button" onclick="var v=document.getElementById(\'video-editor-de-telas\');v.muted=false;v.volume=1;v.currentTime=0;v.play();this.style.display=\'none\'" style="position:absolute;top:12px;right:12px;padding:8px 14px;border:0;border-radius:999px;background:rgba(0,0,0,.75);color:#fff;font-size:15px;font-weight:600;cursor:pointer">🔊 Listen with narration</button></div>'}} />

A simple registration screen, which used to take an afternoon between drawing and writing `REDEFINE`, now takes just minutes. The test screen in the images above (four tabs and 17 controls, loading and recording in the bank) is in the editor format and opens in it for any adjustment.

## Organizing everything: a pre-production branch and a website {/* #organizando-tudo-uma-branch-de-pré-produção-e-um-site */}

With 8 PRs open at the same time, testing them all together became a problem. The solution was a `staging` branch (pre-production) that brings together all the PRs: each change is made in its PR branch and then goes into `staging`, where the CI runs the tests and generates the installer (`.vsix`) for me to approve.

![Diagram: the ankerdata master is copied to the fork master; One branch comes out of it per PR (8 PRs and documentation branches); they all come together in staging, where the CI runs the tests, generates the VSIX and publishes the site.](/img/serie-ia-xharbour/branches-extensao.svg)

And all the documentation became an automatically generated website (VitePress, published on GitHub Pages), in English, Portuguese, Spanish and Italian, designed for those just starting out: what each resource is, why it exists and how to use it step by step. The site settings table is generated directly from the extension code, so it never goes out of date.

## The numbers {/* #os-números */}

![Three cards: 8 PRs opened in the fork plus 2 documentation branches; 489 automated tests; 41 VSIX type approval with 302 manual test steps.](/img/serie-ia-xharbour/numeros-da-extensao.svg)

| What | Quantity |
| :---- | :------------ |
| Pull requests | 8 (+ 2 documentation branches) |
| Automated Tests | 489 |
| Homologation versions (`.vsix`) | 41 |
| Annotated manual testing steps | 302 |

The lines, separated:

| Lines | Code | Comments and documentation | Blank | Total |
| :----- | -----: | -----: | -----: | -----: |
| Added (all branches together) | 17,013 | 7,993 | 2,861 | 27,867 |
| Screen editor (editor code) | 7,774 | 1,279 | 459 | 9,512 |

This last number is what I like to show the most. Each new version became a `.vsix`, I installed it in my VS Code and followed a manual testing script, written down in a file. There were 41 versions and 302 steps. The AI ​​wrote the automated tests; the manuals were mine. If there was a bug or I didn't like a feature or how it turned out, I would ask AI to make the changes or corrections. Of course, this was possible because it is not my first IDE that I have come across, much less the first language, so because of the experience I was able to ask AI for functionality that actually exists in IDEs.

## My impression {/* #minha-impressão */}

When I wrote the request to the AI, I literally sent: *"everything that a visual IDE/GUI would do, I want, I can do without leaving vs code with the extension"* (with a typo and everything lol). Of course, I'm summarizing the prompt I made for AI because most of my prompts start by writing down in a file the idea that's in my head, features, what I want visually, etc. I thought it was too much to ask. It wasn't. What made it possible wasn't a magic prompt, it was splitting it into parts (one PR per subject), requiring testing on each part, and testing each version myself.

And it was a good feeling: the extension that was stopped started moving again, and what I did could help other Harbor developers, not just my project.
