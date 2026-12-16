---
slug: debug-linha-a-linha-xharbour-vscode-adeus-interrogacao
title: "Debug linha a linha de xHarbour no VS Code: adeus ao ?"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, debug]
---

Desde 2020, quando comecei com xHarbour, depurar código era assim: colocar um `?` no meio do código, compilar, rodar, ver o valor, apagar o `?`, compilar de novo. Repetir até achar o problema. Hoje eu coloco um breakpoint no VS Code, aperto F5 e ando linha a linha olhando as variáveis. Parece pouco para quem programa em Java ou Python, mas para quem vive num ERP legado isso muda o dia. 🐞

{/* truncate */}

**Se você quiser ir direto para como configurar, vá para a seção: [Como ficou o dia a dia](#como-ficou-o-dia-a-dia).**

Existe outros artigo onde escrevo sobre o que construí com IA em 2026. Nos anteriores falei dos [componentes](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) e da [economia de código numa tela real](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md).

## Como era antes

Quem trabalha com xHarbour e FiveWin num projeto grande provavelmente conhece esse ritual:

```xbase
FUNCTION CalculaTaxa( nValor, nDias )

   LOCAL nTaxa := BuscaTaxa( nDias )

   ? "nTaxa:", nTaxa              // pra ver o valor...
   MsgInfo( cValToChar( nValor ) ) // ...ou assim, numa janelinha

   nValor := nValor * ( 1 + nTaxa / 100 )

RETURN nValor
```

E o fluxo era sempre o mesmo:

1. Colocar o `?` (ou um `MsgInfo`, ou um `Alert`) onde achava que estava o problema.
2. Compilar o fonte e linkar o executável inteiro.
3. Abrir o sistema, fazer login, navegar até a tela, repetir o passo que dá o erro.
4. Ver o valor. Na maioria das vezes, descobrir que o problema estava em outro lugar.
5. Voltar ao passo 1.
6. No fim, **lembrar de tirar todos os `?`** antes de subir para produção (e não, nem sempre a gente lembra rsrsrs).

> Aqui tem uma observação importante pois já existia outros métodos para fazer debug linha a linha no VS Code, mas quando configurávamos no projeto real do ERP, criado a muito tempo atrás (bem antes do VS Code existir), não funcionava como o esperado. Sempre tinha uma dificuldade e não navegava linha a linha, nem inspecionava, em fim, não funcionava como gostaria, igual a outras linguagens modernas.

Num ERP com milhares de fontes, cada volta dessa custava minutos, pra não dizer bem mais que isso. Uma investigação um pouco mais difícil custava o dia.

## Por que não usava o debugger?

A extensão de Harbour para o VS Code até tinha um depurador. O problema é que ele **não funcionava direito no nosso ambiente**: xHarbour 1.2.3 (um build de 2020), compilador Borland, FiveWin 20.02. Os breakpoints apareciam como inválidos, o programa não parava onde devia, ou parava em toda linha. A extensão também estava sem manutenção do autor original, então não tinha a quem recorrer.

## O que a IA descobriu

Aqui de novo a IA brilhou lendo código. O depurador funciona assim: dentro do seu programa vai um módulo em Harbour, o `dbg_lib.prg`, que conversa com o VS Code por um socket local (porta 6110). O VS Code manda "pare na linha 42", "próxima linha", "me dá as variáveis", e o módulo responde.

![Diagrama: o VS Code com a extensão Harbour conversa pelo socket 127.0.0.1:6110 com o executável de debug, que tem o dbg_lib.prg dentro e usa a API hb_dbg_* do xHarbour. O build de debug gera esse executável à parte, e o build de produção continua gerando o mesmo executável de antes.](../static/img/serie-ia-xharbour/debug-linha-a-linha.svg)

Lendo o `dbg_lib.prg` original e os fontes do xHarbour, a IA encontrou os motivos de não funcionar:

- **O módulo dependia de uma função interna que no nosso build não devolve o que ele esperava.** Para saber se uma linha pode ter breakpoint, ele pedia a lista de módulos para a VM por um caminho que, no xHarbour 1.2.3, volta vazio. Resultado: todo breakpoint era "inválido". A solução foi reescrever essa parte usando a API nativa de debug do xHarbour (`hb_dbg_GetSourceFiles`, `hb_dbg_IsValidStopLine`).
- **O próprio módulo não pode ser compilado com informação de debug** (`/b`), senão ele tenta se depurar e o link quebra. Ele ganhou um `#pragma -b-` no topo.
- **O compilador não define `__XHARBOUR__` no pré-processador do `.prg`** nesse build, só no nível C. Sem passar `/D__XHARBOUR__` na compilação, o código pegava o caminho do Harbour e não linkava.
- **Uma chamada "inofensiva" fazia parar em toda linha.** Forçar a ativação do debugger logo no início era interpretado pela VM como "o usuário apertou para parar", em todas as linhas. A regra ficou: deixar a VM ativar o debugger quando tiver motivo.

> *Esses quatro itens parecem simples escritos assim, mas cada um foi uma investigação. Teve sessão inteira de "compila, roda, não para no breakpoint, lê o fonte da VM, tenta de novo". A diferença para o meu ritual do `?` é que quem fazia essas voltas era a IA, e eu ia conferindo e testando.*

## Sem quebrar a produção

Uma exigência minha desde o início: **o build de produção não podia mudar nada**. O time inteiro compila o sistema com os mesmos `.bat` de sempre, e quem não usa VS Code não pode ser afetado.

Então ficaram duas variantes lado a lado:

| | Produção | Debug |
| :-- | :-- | :-- |
| Comando | `Build_ALL.bat` / `LinkerEXE.bat` | `Build_ALL.bat DEBUG` / `LinkerEXE.bat DEBUG` |
| Objetos | `obj\` | `obj_dbg\` |
| Executável | `ERP.EXE` (o mesmo de antes, bit a bit) | `ERP_DBG.EXE` (com o `dbg_lib.prg` e `/b`) |

E mais uma armadilha que virou regra no `AGENTS.md`: os `.bat` **precisam** estar com fim de linha CRLF. Com LF (o padrão no Linux, onde a IA roda) o CMD do Windows não encontra os rótulos do `CALL :LABEL` e o script simplesmente não funciona, sem mensagem clara.

## Como ficou o dia a dia

1. Abro o `.prg` e clico na margem da linha para pôr o breakpoint (a bolinha vermelha).
2. Aperto **F5** e escolho "ERP DEBUG linha a linha".
3. Antes de abrir, a tarefa de pré-lançamento compila **só o que mudou** e linka o executável de debug.
4. O sistema abre; vou até a tela; ele para na minha linha.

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

Com o programa parado:

| Tecla | Faz |
| :---- | :-- |
| **F10** | Próxima linha |
| **F11** | Entra na função da linha |
| **Shift+F11** | Sai da função atual |
| **F5** | Continua até o próximo breakpoint |
| **Shift+F5** | Para o debug |

E o painel **Variáveis** mostra os `LOCAL`, `STATIC`, `PRIVATE` e `PUBLIC` sozinhos, o **Inspeção** avalia qualquer expressão (`aLista[1,2]`, `oCliente:cCPF`), passar o mouse numa variável mostra o valor e a **Pilha de Chamadas** mostra quem chamou quem. Sem nenhum `?`.

## O que ainda não é perfeito

- O executável de debug é mais lento que o de produção (tem o agente de debug dentro e a informação de linha). Não é para usar no lugar dele.
- Mudou um `.ch`? A compilação incremental não percebe; tem que rodar o build completo de debug.
- Breakpoint condicional existe, mas foi pouco testado no nosso ambiente.
- Não tem "editar e continuar": mudou o código, para, aperta F5 de novo.

## Os números

| O quê | Quantidade |
| :---- | :--------- |
| Arquivos alterados | 8 |
| Mudança no executável de produção | nenhuma |

As linhas, separadas:

| Linhas | Código | Comentários e documentação | Em branco | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inseridas no total (8 arquivos) | 1.833 | 1.074 | 399 | 3.306 |
| `dbg_lib.prg` adaptado | 1.437 | 138 | 78 | 1.653 |
| Guia de uso (`DEBUG.md`) | 0 | 210 | 73 | 283 |

## Minha impressão

Esse foi o trabalho que mais me deu a sensação de "uau". Não porque o código seja grande, mas porque é o tipo de problema que eu nunca teria tempo de investigar: ler o fonte da VM do xHarbour, entender um protocolo de depuração e descobrir por que uma função interna volta vazia num build específico de 2020. Fora que dessa vez era a terceira vez que tentava configurar um debug descente para o projeto do ERP. A IA fez a escavação; eu fiz as perguntas certas e testei cada hipótese no sistema de verdade.

Fica a dica para quem ainda está no time do `?`: dá para ter depuração de verdade em xHarbour. Só não espere que funcione sozinho no primeiro F5. 😅
