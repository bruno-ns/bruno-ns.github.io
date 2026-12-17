---
slug: debug-linha-a-linha-xharbour-vscode-adeus-interrogacao
title: "Line-by-line debug of xHarbour in VS Code: goodbye to ?"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, debug]
---

Since 2020, when I started with xHarbour, debugging code was like this: put a `?` in the middle of the code, compile, run, see the value, delete the `?`, compile again. Repeat until you find the problem. Today I put a breakpoint in VS Code, press F5 and go line by line looking at the variables. It doesn't seem like much for those who program in Java or Python, but for those who live on a legacy ERP, this changes their day. 🐞

{/* truncate */}

**If you want to go straight to how to configure, go to the section: [How was the day to day](#como-ficou-o-dia-a-dia).**

There are other articles where I write about what I built with AI in 2026. In the previous ones I talked about the [](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) components and the [code economy on a real ](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md) screen.

## How it was before {/* #como-era-antes */}

Anyone who works with xHarbour and FiveWin on a large project probably knows this ritual:

```xbase
FUNCTION CalculaTaxa( nValor, nDias )

   LOCAL nTaxa := BuscaTaxa( nDias )

   ? "nTaxa:", nTaxa              // pra ver o valor...
   MsgInfo( cValToChar( nValor ) ) // ...ou assim, numa janelinha

   nValor := nValor * ( 1 + nTaxa / 100 )

RETURN nValor
```

And the flow was always the same:

1. Place the `?` (or a `MsgInfo`, or a `Alert`) where you thought the problem was.
2. Compile the source and link the entire executable.
3. Open the system, log in, navigate to the screen, repeat the step that gives the error.
4. See the value. Most of the time, it turns out that the problem was somewhere else.
5. Return to step 1.
6. In the end, **remember to remove all `?`** before going into production (and no, we don't always remember lol).

> Here is an important observation because there were already other methods for doing line-by-line debugging in VS Code, but when we configured them in the real ERP project, created a long time ago (well before VS Code existed), they did not work as expected. There was always a difficulty and it didn't navigate line by line, nor inspected, in the end, it didn't work as I would like, like other modern languages.

In an ERP with thousands of sources, each turn like this cost minutes, not to say much more than that. A slightly more difficult investigation would cost the day.

## Why didn't I use the debugger? {/* #por-que-não-usava-o-debugger */}

Harbor's extension for VS Code even had a debugger. The problem is that it **didn't work properly in our environment**: xHarbour 1.2.3 (a 2020 build), Borland compiler, FiveWin 20.02. The breakpoints appeared as invalid, the program did not stop where it should, or stopped at every line. The extension was also unmaintained by the original author, so there was no one to turn to.

## What AI discovered {/* #o-que-a-ia-descobriu */}

Here again the AI shined by reading code. The debugger works like this: inside your program there is a Harbor module, `dbg_lib.prg`, which talks to VS Code through a local socket (port 6110). VS Code says "stop at line 42", "next line", "give me the variables", and the module responds.

![Diagram: VS Code with the Harbor extension talks via socket 127.0.0.1:6110 with the debug executable, which has dbg_lib.prg inside and uses xHarbour's hb_dbg_* API. The debug build generates this executable separately, and the production build continues generating the same executable as before.](/img/serie-ia-xharbour/debug-linha-a-linha.svg)

Reading the original `dbg_lib.prg` and xHarbour sources, the AI found the reasons why it didn't work:

- **The module depended on an internal function that in our build did not return what it expected.** To find out if a line could have a breakpoint, it asked for the list of modules for the VM using a path that, in xHarbour 1.2.3, returns empty. Result: every breakpoint was "invalid". The solution was to rewrite this part using xHarbour's native debug API (`hb_dbg_GetSourceFiles`, `hb_dbg_IsValidStopLine`).
- **The module itself cannot be compiled with debug information** (`/b`), otherwise it tries to debug itself and the link breaks. He got a `#pragma -b-` at the top.
- **The compiler does not define `__XHARBOUR__` in the `.prg` preprocessor** in this build, only at the C level. Without passing `/D__XHARBOUR__` in the compilation, the code took the Harbor path and did not link.
- **A "harmless" call caused a stop on every line.** Forcing activation of the debugger right at the beginning was interpreted by the VM as "the user pressed stop", on all lines. The rule remained: let the VM activate the debugger when there is a reason.

> *These four items seem simple written like this, but each one was an investigation. There was a whole session of "compile, run, don't stop at the breakpoint, read the VM source, try again". The difference with my `?` ritual is that the AI was doing these laps, and I was checking and testing.*

## Without breaking production {/* #sem-quebrar-a-produção */}

A demand of mine from the beginning: **the production build couldn't change anything**. The entire team compiles the system with the same `.bat` as always, and anyone who doesn't use VS Code cannot be affected.

So there were two variants side by side:

| | Production | Debug |
| :-- | :-- | :-- |
| Command | `Build_ALL.bat` / `LinkerEXE.bat` | `Build_ALL.bat DEBUG` / `LinkerEXE.bat DEBUG` |
| Objects | `obj\` | `obj_dbg\` |
| Executable | `ERP.EXE` (same as before, bit-for-bit) | `ERP_DBG.EXE` (with the `dbg_lib.prg` and `/b`) |

And one more trap that became a rule in the `AGENTS.md`: the `.bat` **must** be with a CRLF line end. With LF (the default in Linux, where the AI ​​runs) the Windows CMD does not find the `CALL :LABEL` labels and the script simply does not work, with no clear message.

## How was the day to day {/* #como-ficou-o-dia-a-dia */}

1. Open the `.prg` and click on the edge of the line to set the breakpoint (the red dot).
2. I press **F5** and choose "ERP DEBUG line by line".
3. Before opening, the pre-release task compiles **only what changed** and links the debug executable.
4. The system opens; I go to the screen; he stops in my line.

```json
{
  "type": "harbour-dbg",
  "request": "launch",
  "name": "ERP DEBUG linha a linha",
  "program": "${workspaceFolder}\\ERP_DBG.EXE",
  "stopOnEntry": false,
  "terminalType": "none",
  "preLaunchTask": "Compile DEBUG",
  "workingDir": "${workspaceFolder}\\",
  "sourcePaths": [
    "${workspaceFolder}\\"
  ]
}
```

With the program stopped:

| Key | Do |
| :---- | :-- |
| **F10** | Next line |
| **F11** | Enter the line function |
| **Shift+F11** | Exits current role |
| **F5** | Continues until the next breakpoint |
| **Shift+F5** | To the debug |

And the **Variables** panel shows the `LOCAL`, `STATIC`, `PRIVATE` and `PUBLIC` alone, the **Inspection** evaluates any expression (`aLista[1,2]`, `oCliente:cCPF`), hovering over a variable shows the value and the **Call Stack** shows who called who. Without any `?`.

## What is not yet perfect {/* #o-que-ainda-não-é-perfeito */}

- The debug executable is slower than the production one (it has the debug agent inside and the line information). It is not to be used in its place.
- Did you change a `.ch`? Incremental compilation doesn't notice; You have to run the full debug build.
- Conditional breakpoint exists, but it has been little tested in our environment.
- There is no "edit and continue": the code changed, stop, press F5 again.

## The numbers {/* #os-números */}

| What | Quantity |
| :---- | :------------ |
| Changed files | 8 |
| Change to production executable | none |

The lines, separated:

| Lines | Code | Comments and documentation | Blank | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inserted in total (8 files) | 1,833 | 1,074 | 399 | 3,306 |
| `dbg_lib.prg` adapted | 1,437 | 138 | 78 | 1,653 |
| Usage Guide (`DEBUG.md`) | 0 | 210 | 73 | 283 |

## My impression {/* #minha-impressão */}

This was the work that gave me the most "wow" feeling. Not because the code is big, but because it's the type of problem that I would never have time to investigate: reading the xHarbour VM source, understanding a debugging protocol and finding out why an internal function comes back empty in a specific 2020 build. Besides, this time was the third time I tried to configure a decent debug for the ERP project. The AI ​​did the digging; I asked the right questions and tested each hypothesis in the system for real.

Here's a tip for those who are still on the `?` team: you can have real debugging in xHarbour. Just don't expect it to work on its own on the first F5. 😅
