---
slug: ia-aprendeu-xharbour-lendo-codigo-componentes
title: "A IA aprendeu xHarbour lendo código: de um componente para uma biblioteca inteira"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

Em março eu fiquei surpreso porque a IA conseguiu criar **um** componente em xHarbour. Agora, alguns meses depois, ela me ajudou a construir uma biblioteca inteira de componentes visuais, com cadastro gravando no banco, pesquisa, abas, grade paginada e documentação. E o mais impressionante: ela aprendeu tudo isso lendo código de exemplo. 🤯

{/*truncate*/}

**Se você quiser pular a história e ir direto para a parte técnica, vá para a seção: [Os componentes que nasceram](#os-componentes-que-nasceram).**

## Onde eu tinha parado

No artigo de março eu contei que fiz a IA "estudar" xHarbour lendo uma biblioteca gráfica com código orientado a objetos, criei o tal do `AGENTS.md` e saiu um componente de entrada de dados com validação de CPF/CNPJ. Funcionou, fiquei alegre, e terminei falando que ia continuar evoluindo o componente.

O que era pra ser "evoluir um componente" virou outra coisa. Olhando o projeto que eu trabalho, um **ERP do setor financeiro** com milhares de fontes em xHarbour e FiveWin, percebi que toda tela repetia as mesmas coisas: declarar um array de dados, um `REDEFINE` para cada campo, carregar o registro do banco na mão, validar campo obrigatório na mão, montar o `UPDATE` na mão... Tela após tela, o mesmo código copiado e colado com pequenas diferenças.

> *Observação: por motivos óbvios eu troquei os nomes do projeto, das telas e dos componentes neste artigo. O prefixo dos componentes aqui vai aparecer como `XS` e as telas como `cad_0001`, mas a estrutura e os números são reais.*

Então a pergunta que eu me fazia mudou: **será que a IA consegue me ajudar a construir uma biblioteca de componentes que acabe com essa repetição?**

## A ferramenta: Claude Code com os modelos Opus

Nos artigos anteriores eu mascarei o nome da ferramenta e depois usei ferramentas com modelos gratuitos. Desta vez vou ser direto: todo o trabalho desta série foi feito no **Claude Code**, rodando no terminal (WSL, dentro do Windows), com os modelos **Claude Opus**. Utilizei o Claude por um motivo muito simples, primeiro foi para testar se era mais eficiente que ferramentar gratuitas, e olha só, produziu um resultado muito melhor, e continuo com ela até eu resolver testar outra ferramenta de IA paga.

Comecei pagando plano básico apenas um mês para poder testar, e acabei gostando do resultado. O cenário do projeto real é um ERP grande e cheio de detalhes de um ambiente antigo: compilador de 2020, biblioteca gráfica FiveWin, arquivos em Windows-1252, scripts `.bat` que só funcionam com CRLF, recursos `.rc` compilados com `brc32`. E confesso que essa parte me surpreendeu muito.

> *Isso não é propaganda, ninguém me pagou nada (quem dera rsrsrs). É só a ferramenta que eu usei e acho justo dizer qual foi.*

## A IA aprendendo com código de exemplo

Aqui está o ponto que mais me empolgou durante todo o ano. xHarbour tem pouco material na internet, e FiveWin menos ainda. A IA não "sabe" FiveWin do jeito que sabe React ou Java. Então como ela fez?

**Lendo o código.** Eu mostrei onde estavam os fontes do FiveWin (a pasta `source` da biblioteca, com as classes `TGet`, `TXBrowse`, `TFolderEx`, `TDialog`...) e alguns fontes do próprio ERP que eu sabia que estavam bem escritos. A partir daí ela:

- lia a classe pai antes de herdar (`CLASS TXSGet FROM TGet`), para saber quais `DATA` e `METHOD` existiam;
- conferia os parâmetros que o FiveWin passa para cada bloco de evento antes de usar (e isso evitou muito erro, depois eu conto);
- copiava o **padrão** das telas que eu indicava como bons exemplos, e não o das telas ruins;
- e quando descobria algo novo, registrava num arquivo de notas para não errar de novo na próxima sessão.

Esse último ponto é o que fez a diferença. Em março a IA aprendia e esquecia. Agora ela aprendia e **anotava**. Cada armadilha encontrada virava uma seção no arquivo `.agents/notas-componentes.md`, e na próxima vez ela lia antes de mexer. É o mesmo princípio que contei no artigo do [AGENTS.md](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md), só que aplicado numa linguagem onde a IA começa praticamente do zero.

## Os componentes que nasceram

Foram 13 componentes, todos herdando de controles do FiveWin, mais as classes de apoio. Um único `#include "xs.ch"` traz tudo para a tela.

| Comando | Para que serve |
| :------ | :------------- |
| `XSGET` | Campo com tipo: CPF, CNPJ, CEP, data, hora, moeda, decimal, telefone, e-mail, conta... com máscara, validação, obrigatório e pesquisa F2 |
| `XSMULTIGET` | Texto de várias linhas com limite e contador de caracteres |
| `XSPERIODO` | Data inicial e final num comando só, com atalhos (hoje, este mês, últimos 30 dias) |
| `XSCOMBOBOX` | Lista suspensa com o valor que vai para o banco e destaque de obrigatório |
| `XSCHECKBOX` | Caixa de marcar que grava `1/0`, `S/N` ou o que você quiser |
| `XSRADIO` | Opções exclusivas, com o valor gravado de cada uma |
| `XSBROWSE` | Grade de array ou SQL, paginada sob demanda, com filtros no banco, edição na célula e exportação |
| `XSBUTTON` / `XSBTNBMP` | Botões com tipo: salvar, sair, limpar |
| `XSDATASET` | O registro da tela: carrega pela chave, valida os obrigatórios e grava (sem janela) |
| `XSDIALOG` | O diálogo com modo (Inclusão, Alteração, Visualização) e foco no primeiro campo |
| `XSFOLDER` | Abas que acham as páginas sozinhas pelo nome |
| `XSPESQUISA` | A tela de pesquisa genérica (F2), que também abre o cadastro |

Na prática, um campo que antes precisava de máscara, validação e cor de obrigatório escritos à mão, agora fica assim:

```xbase
#include "xs.ch"

REDEFINE XSGET cCpf     TYPE GET_TYPE_CPF      ID 103 OF oDlg
REDEFINE XSGET dNasc    TYPE GET_TYPE_DATA     ID 104 OF oDlg
REDEFINE XSGET nRenda   TYPE GET_TYPE_MOEDA    ID 105 OF oDlg   // alinhado à direita sozinho
REDEFINE XSGET cFone    TYPE GET_TYPE_TELEFONE ID 106 OF oDlg   // fixo, celular ou 0800
REDEFINE XSGET cNome    LABEL 'Nome:' REQUIRED .T. MAX_LENGTH 40 ID 102 OF oDlg
```

No meio do desenvolvimento eu tive uma ideia que já tinha usado quando programei em Delphi e é fazer o componente `Data Set` para fazer a comunicação com o banco de dados e nele armazenar informações como tabela, schema entre outras coisas a mais necessárias para interagir com o banco de dados. Então nasceu o `XSDATASET` onde a ideia foi cria um objeto e armazenar os dados da base e no componente `XSGET` um atributo com o nome da coluna de banco de dados que aquele campo está ligado.

Exemplo onde carregando e gravando no banco, um `XSDATASET` ligado aos campos:

```xbase
DEFINE XSDATASET oDsCliente TABLE 'cad_cliente' KEY 'cli_id' AUTOINCREMENT

REDEFINE XSGET DATASET oDsCliente FIELD 'cli_nome' LABEL 'Nome:' REQUIRED .T. ID 102 OF oDlg
REDEFINE XSGET DATASET oDsCliente FIELD 'cli_cpf'  TYPE GET_TYPE_CPF          ID 103 OF oDlg

// O botão salvar confere os obrigatórios, monta o INSERT ou o UPDATE e grava
REDEFINE XSBTNBMP TYPE BTN_TYPE_SAVE DATASET oDsCliente ID 501 OF oDlg
```

Repare que no segundo bloco o campo nem tem variável. O valor fica dentro do dataset e quem precisa dele pergunta para o dataset (`oDsCliente:Value( 'cli_nome' )`). Talvez em outro  artigo eu mostro uma tela real inteira antes e depois disso, e quanto código foi embora.

## As dificuldades (e foram muitas)

Seria desonesto dizer que foi só mandar prompt e sair código bonito. Teve muita coisa que só apareceu quando eu abri a tela de verdade. Algumas que ficaram marcadas:

### O sistema fechava sem deixar erro

Esse foi o pior. Abria a tela, fechava, e o sistema inteiro sumia. Sem `log`, sem mensagem, nada. Depois de muita investigação (a IA lendo o fonte do botão do FiveWin linha por linha), descobrimos que a imagem do botão era liberada duas vezes pelo GDI+. O Windows derrubava o processo sem dar tempo de gravar nada. Nessa parte teve um momento eu pedi para a IA adicionar registros de `log` em arquivo em todo o caminho até o click do botão, só aí a IA entendeu onde estava o problema. Fica aí a dica para bom entendedor.

### A tela travava com 100% de CPU

Numa tela com abas, clicar num botão deixava o sistema "Não está respondendo" para sempre. A causa era um estilo (`DS_CONTROL`) nas páginas das abas: o gerenciador de diálogos do Windows entrava nas páginas escondidas procurando o próximo controle e nunca saía do laço. Tirou o estilo, resolveu. Mas pra chegar nisso... rsrsrs.

### "Cannot create Dialog Box"

Às vezes a tela abria, às vezes não. Dependia de qual tela tinha sido aberta antes! O FiveWin registra a classe de janela com o nome da classe Harbour, então a minha classe `FROM TFolderEx` registrava `TXSFOLDER`, mas o `.rc` pedia `TFolderEx`. Se nenhuma tela com a pasta original tivesse sido aberta antes, o Windows recusava o diálogo inteiro.

### Acentos quebrados e scripts que não rodavam

Os fontes são Windows-1252 e a IA, no começo, salvava em UTF-8 e os acentos viravam `�`. E os `.bat` precisam de CRLF: com LF o CMD simplesmente não acha os rótulos do `CALL :LABEL`. Virou regra no `AGENTS.md` logo na primeira semana.

### O pré-processador e a herança múltipla

Os comandos (`#xcommand`) são uma linguagem à parte. Teve cláusula que não funcionava porque estava na ordem errada da regra, e teve caso onde escrever `VAR` seguido de `DATASET` fazia o pré-processador entender outra forma do comando, a variável recebia o objeto do campo e **compilava sem nenhum aviso**. Esse tipo de erro só aparece testando.

> *Aqui entra uma parte importante que defendo no uso da IA, onde eu sou o mentor e a IA é quem faz, onde testar cada parte é preciso e depois de encontrar erro orientar a IA os detalhes de onde encontrou, após qual evento, antes de qual evento, então esses casos de erros e falhas a IA consegue achar, **mas quem percebeu que tinha algo errado fui eu, testando a tela**.*

## Os principais comandos que usei

Não é só conversar com a IA. Com o tempo eu montei uns atalhos que aceleraram muito:

- **`AGENTS.md` como índice**: ele ficou pequeno e só aponta para os guias por assunto dentro da pasta `.agents/` (sintaxe, convenções do time, FiveWin, compilação, componentes...). A IA lê só o que precisa para a tarefa.
- **`/newcomponent`**: um fluxo guiado para criar componente novo, com as regras obrigatórias (todo parâmetro tem cláusula no comando **e** método no objeto, guia de uso, tela de teste).
- **`/commit`**: o fluxo de commit no padrão Conventional Commits, que eu já tinha mostrado em março.
- **Compilar antes de dizer que terminou**: a IA compila o que mudou com `harbour.exe -w3`, compara os avisos com a versão anterior e me diz o que foi e o que **não** foi testado.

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

## Os números

| O quê | Quantidade |
| :---- | :--------- |
| Commits nos componentes | 70 (30 feat, 17 docs, 10 fix, 6 test, 5 refactor, 2 build) |
| Componentes | 13, mais as classes de apoio |
| Telas de teste manual | 21 |
| Guias de uso (um por componente) | 12 |

Separando o que foi inserido nesses commits:

| Linhas | Código | Comentários e documentação | Em branco | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inseridas nos commits dos componentes | 14.266 | 17.267 | 9.053 | 40.586 |

![Gráfico de barras empilhadas com as linhas dos componentes por pasta, separadas em código, comentários e documentação, e em branco: classes 6.410 de código, 4.899 de comentários e 3.888 em branco (15.197 no total); contexto da IA 6.252 e guias 5.495, só documentação e linhas em branco; telas de teste 3.665; comandos .ch 2.677; funções comuns 1.756.](../static/img/serie-ia-xharbour/componentes-linhas-por-parte.svg)

> Não se assuste ao ver mais comentários que código, em um desenvolvimento real e com boas práticas de verdade é assim que acontece, você deixa comentários as vezes maiores que a própria função para demonstrar como usar, objetivo e qualquer nível de desenvolvedor saiba o que fazer com aquela função.

Repare numa coisa no gráfico: o contexto da IA (a pasta `.agents`) tem mais linhas que os guias de uso. Isso não é exagero, é investimento. Cada linha ali é um erro que não se repete.

### Quanto tempo até ficar estável?

Somando as sessões, ao qual muitas foram a noite depois do expediente, foram pouco mais de **três semanas de trabalho efetivo** até eu considerar a biblioteca estável: com os componentes usados em telas reais, as telas de teste passando e nenhum erro novo aparecendo. A maior parte desse tempo não foi a IA escrevendo código, foi eu testando, achando problema, explicando o problema e conferindo a correção.

## Minha impressão

Em março eu terminei o artigo surpreso. Agora eu termino empolgado. A IA de 2026 não é mais aquela que deletou minha regra de negócio para o build passar. Ela lê código de uma linguagem que quase ninguém usa, entende o padrão, segue as regras que eu escrevo e, o mais importante, **avisa quando não testou algo**.

Mas continua valendo o que eu disse lá atrás: se eu não conhecesse xHarbour e FiveWin a fundo, não saberia o que pedir, nem perceberia quando a resposta estava errada. A IA coloca a mão na massa; eu continuo sendo quem sabe para onde a massa tem que ir.

## Próximos artigos da série

1. **A IA aprendeu xHarbour lendo código** (este artigo)
2. [Quanto código eu deixei de escrever: a mesma tela antes e depois](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md)
3. [Debug linha a linha no VS Code: adeus ao `?`](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md)
4. [A extensão que ninguém mais mantinha e o editor de telas que eu sempre quis](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md)
5. [2026: eu mentor, a IA com a mão na massa](./2026-12-14-retrospectiva-2026-mentor-ia-mao-na-massa.md)
