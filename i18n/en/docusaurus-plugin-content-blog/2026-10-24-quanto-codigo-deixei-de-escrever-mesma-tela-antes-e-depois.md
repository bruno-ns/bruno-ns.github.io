---
slug: quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois
title: "How much code I didn't write: the same screen before and after the components"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

I took a real ERP registration screen, with five tabs and 69 fields, and remade it using the components that AI helped me build. The old screen has **700 lines**. The new one is **135**. And they both have exactly the same 69 fields. So where did the other 565 lines go? 🤔

{/* truncate */}

**If you want to jump straight to the code, go to the section: [Before and After Side by Side](#antes-e-depois-lado-a-lado).**

In [first](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) I told how the AI learned xHarbour by reading code and built a library of components. Now I want to show what this means in practice, with numbers, because anyone can say “it got easier”.

> A phrase I learned in my childhood: `Falar até papagaio fala` 😁

## The chosen screen {/* #a-tela-escolhida */}

I chose the **branch registration** (here I will call it `cad_0001`). It's an old screen, which has worked well for years, and has everything that a typical ERP record has:

- a list to choose the record (New, Edit, Delete, View);
- a dialogue with **five tabs** (branch data, administrators, portal configuration and other information);
- 69 controls between text fields, CPF, CNPJ, ZIP code, telephone, email, date, time, currency and check boxes;
- load the bank record, lock it so that another user cannot edit it at the same time, validate the mandatory ones and save.

> *Note: the names of tables, fields and screens have been changed so as not to expose data from the real project. The code structure and numbers are the real ones.*

To compare fairly, I only counted the part of the `cad_0001.prg` that is **the screen**: opening, loading, locking, validating and recording. I left out the auxiliary functions that other routines also use (search for branches by code, list branches) and an integration with another system that happens after recording.

## Before and after, side by side {/* #antes-e-depois-lado-a-lado */}

### Before: everything in hand {/* #antes-tudo-na-mão */}

On the old screen, each field is a position in a `aDados` array, created with 66 positions. The `REDEFINE` links the control (screen field) to that position, and the `WHEN` of each field controls whether it can edit:

```xbase
aDados := array(66)
aoGets := aClone( aDados )
...
define dialog odlg_0001 resource "CAD_0001" title rot1 + ' - ' + rot2
redefine folderEX oFld ID 1101 OF oDlg_0001 ;
         prompt '&1-Dados', '&2-Admis', '&3-Gerente', '&4-Portal', '&5-Outras Informações' ;
         dialogs 'CAD_0001A', 'CAD_0001B', 'CAD_0001C', 'CAD_0001D', 'CAD_0001E'

   redefine Get aoGets[02] var aDados[02] picture '@!'                   id 202 of oFld:aDialogs[1] when( !lSai_0001 .and. lEdita ) update
   redefine Get aoGets[03] var aDados[03] picture '@!'                   id 203 of oFld:aDialogs[1] when( !lSai_0001 .and. lEdita ) update
   redefine Get aoGets[10] var aDados[10] picture '99.999-999'           id 210 of oFld:aDialogs[1] when( !lSai_0001 .and. lEdita ) update
   redefine Get aoGets[11] var aDados[11] picture '99-9999XX9999'        id 211 of oFld:aDialogs[1] when( !lSai_0001 .and. lEdita ) update
   redefine Get aoGets[20] var aDados[20] picture '@! NN.NNN.NNN/NNNN-99' id 220 of oFld:aDialogs[1] when( !lSai_0001 .and. lEdita ) update
   ...
```

So far it seems normal. The problem starts later. To **load** the record, the screen mounts the `SELECT` in hand, opens an alias, checks if another user is editing and copies column by column to the array. And to **write** to the database, assemble it again column by column, now in reverse:

```xbase
aSave := {{'fl_codigo',        aDados[01] }, ;
          {'fl_razao',         aDados[02] }, ;
          {'fl_sigla',         aDados[03] }, ;
          {'fl_logradouro',    aDados[04] }, ;
          {'fl_numero',        aDados[05] }, ;
          ...                                   // mais 60 linhas iguais a essas
          {'fl_campanha',      aDados[58] }}
```

This save list alone has **67 lines**. And do you know what happens when someone creates a new column in the table? You have to remember to touch the `array(66)`, the `REDEFINE`, when loading, when recording, and hope not to get the position number wrong. In total, the `aDados[n]` appears **233 times** in the screen code.

### After: each field knows where it comes from and where it goes {/* #depois-cada-campo-sabe-de-onde-vem-e-para-onde-vai */}

On the new screen, the field says which column it belongs to, and the `XSDATASET` takes care of the rest:

```xbase
FUNCTION cad_0001( nAcao, hDados )

    LOCAL oDlg, oDsFilial, oPesquisa, oFld1001

    DEFINE XSDATASET oDsFilial TABLE 'cad_filial' KEY 'fl_id' AUTOINCREMENT

    DEFINE XSPESQUISA oPesquisa ;
        TITLE 'Tabela de Filiais' ;
        COLUMNS { 'fl_codigo', 'fl_cnpj', 'fl_sigla', 'fl_razao', 'fl_cidade', 'fl_uf' } ;
        HEADERS { 'Filial', 'CNPJ', 'Sigla', 'Razão', 'Cidade', 'UF' } ;
        KEY 'fl_id' ;
        ACTIONS fAcaoDaTelaListagem ;
        DATASET oDsFilial ;
        FORM cad_0001( nAcao, hDados )

    IF nAcao == NIL
        ACTIVATE XSPESQUISA oPesquisa      // abre a lista: Novo, Editar, Excluir, Visualizar
        RETURN NIL
    ENDIF

    DEFINE XSDIALOG oDlg RESOURCE "cad_0001" TITLE "Cadastro de Filiais" MODE nAcao DATASET oDsFilial RECORD hDados

    REDEFINE XSFOLDER oFld1001 PROMPT '&1-Dados', '&2-Admis', '&3-Gerente', '&4-Portal', '&5-Outras Informações' ID 1001 OF oDlg
    REDEFINE XSBTNBMP TYPE BTN_TYPE_SAVE DATASET oDsFilial CLOSE_ON_SAVE .T. ID 501 OF oDlg
    REDEFINE XSBTNBMP TYPE BTN_TYPE_EXIT DATASET oDsFilial ID 510 OF oDlg

    // Aba 1
    REDEFINE XSGET DATASET oDsFilial FIELD 'fl_razao' LABEL 'Razão Social:' REQUIRED .T. ID 102 OF oFld1001:Aba( 1 )
    REDEFINE XSGET DATASET oDsFilial FIELD 'fl_cep'   LABEL 'CEP:'      TYPE GET_TYPE_CEP      ID 110 OF oFld1001:Aba( 1 )
    REDEFINE XSGET DATASET oDsFilial FIELD 'fl_fone'  LABEL 'Telefone:' TYPE GET_TYPE_TELEFONE ID 111 OF oFld1001:Aba( 1 )
    REDEFINE XSGET DATASET oDsFilial FIELD 'fl_cnpj'  LABEL 'CNPJ:'     TYPE GET_TYPE_CNPJ     ID 120 OF oFld1001:Aba( 1 )
    ...

    ACTIVATE XSDIALOG oDlg CENTERED

RETURN NIL
```

Notice a few things:

- **There is no array.** The value of each field is within the dataset.
- **There is no `SELECT` or `UPDATE`.** The `XSDIALOG` with `MODE` and `RECORD` loads the record chosen in the search; the save button checks the mandatory ones and only saves the columns that have changed.
- **There is no handwritten mask.** The `TYPE GET_TYPE_CEP` already has a mask, validation and alignment.
- **The field label comes together** (`LABEL`), so the `.rc` does not need a `SAY` for each field.
- **The tabs find the pages alone** by the name of the dialog (`cad_0001A`, `cad_0001B`...).
- **Preview** leaves everything read-only with no `WHEN` written by me.

If you read the article [AI learned xHarbour by reading code](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) you might even be thinking that `"a linha de código economizado aqui foi gastado tudo na criação de componentes, ficando elas por elas"`, but remember that when we develop components there really is a lot of code written as we have to worry about events, treatments, exceptions, etc. The result can be seen in the long term, both in code reuse and maintenance, which makes it much easier, believe me, just the fact of having the validation of CPF, CNPJ, accounts, zip code, telephone number, this already helps a lot in maintenance, as recently as I write here the CNPJ went from just numbers to accepting alphanumeric, and guess what, we had to change the way of validating in several different places due to the scattered functions, and if components had been used, it would be enough to change it in a single component and the entire system was updated.

## The result {/* #o-resultado */}

![Stacked bar chart comparing the branch registration screen: previously 471 lines of code, 112 comments and 117 blank, total 700; then 96 code, 22 comments and 17 blank, total 135.](/img/serie-ia-xharbour/cadastro-antes-depois.svg)

| | Before (`cad_0001.prg`) | After (`teste_cad_0001.prg`) |
| :-- | --: | --: |
| Fields `REDEFINE` | 69 | 69 |
| Uses of `aDados[n]` | 233 | 0 |
| Handwritten SQL Lines | 29 | 0 |
| List of speakers to record | 67 lines | 0 |

And the lines for each screen, separately:

| Lines | Code | Comments and documentation | Blank | Total |
| :----- | -----: | -----: | -----: | -----: |
| Before (`cad_0001.prg`, just the screen part) | 471 | 112 | 117 | 700 |
| After (`teste_cad_0001.prg`) | 96 | 22 | 17 | 135 |

There are **565 fewer lines, around 80%**. And the most interesting thing is that the `REDEFINE` are the same 69. In other words, the savings didn't come from "writing the fields in a shorter way", it came from **removing from the screen everything that is repeated across the entire screen**: loading, saving, validating, masking.

### Being honest with the numbers {/* #sendo-honesto-com-os-números */}

So as not to seem like I'm selling miracles (lol), some caveats:

- The new screen is a **test screen**. Some specific business rules from the old screen (a limit validation, an integration that runs after recording) have not yet been migrated. They will enter as dataset events (`ON VALIDATE`, `ON AFTER SAVE`), and each one must add up to a few lines.
- The editing lock (marking the record as "being edited by so-and-so" so that another user doesn't change it at the same time) the old screen does it and the dataset **doesn't do it yet**. It's on the list of things to come.
- The 135 lines include 18 lines of documentation comment at the top, which the old screen did not have.
- The code that "disappeared" did not cease to exist: it is inside the components, written **once** and tested on 21 test screens. That's exactly the idea.

## What about the `.rc`? {/* #e-o-rc */}

On the old screen, the `.res` file (the screen design) was edited by hand in another tool (IDE) separate from where the `.prg` source code is edited. In the new one, it was designed in a **visual editor within VS Code**, which also writes much of this `.prg` code itself. But that's a topic for [another article](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md), because this story deserves an article of its own.

## What the AI did and what I did {/* #o-que-a-ia-fez-e-o-que-eu-fiz */}

AI wrote the components and the screen editor (another article to talk about this). I chose the old screen as a reference, dragged it component by component, as someone new to the project might do, defined how each thing should work (for example: the dataset only records what changed, the exit button asks if you want to discard the changes) and tested by opening the screen, typing, saving, editing and deleting until no more errors appeared.

> *I confess that the first version of the new screen opened with an error. A field was linked twice in the same column and, when deleting the text with Backspace, the parameters gave an error. The AI ​​found the cause and, in addition to correcting it, made the dataset report this error when the screen opens. An error that becomes a rule does not return.*

## Next article {/* #próximo-artigo */}

In the [next article](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md) I will tell you something that has bothered me since 2020, when I started with xHarbour: debugging the code. Until recently, to know the value of a variable, I spread `?` throughout the code. Now there is breakpoint, F10 and F11 in VS Code, like in any modern language.
