---
slug: extensao-sem-manutencao-editor-de-telas-vscode
title: "A extensão que ninguém mais mantinha e o editor de telas que eu sempre quis"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin, vscode]
---

A extensão de Harbour para o VS Code que todo mundo usa parou de ser mantida pelo autor. Em vez de reclamar, resolvi melhorar ela. O resultado foram 8 pull requests, 489 testes automatizados, um site de documentação em quatro idiomas e a funcionalidade que eu queria desde 2021: **desenhar as telas do FiveWin arrastando componentes, dentro do VS Code**, como numa IDE de verdade. 🎨

{/* truncate */}

**Se você quiser ir direto para o editor de telas, vá para a seção: [O editor de telas](#o-editor-de-telas).**

## O problema de depender de algo sem dono

A extensão [harbourCodeExtension](https://github.com/APerricone/harbourCodeExtension) do Antonino Perricone é a base de quem programa Harbour no VS Code: cores, depurador, símbolos, validação com o compilador. Só que o autor deixou de manter. Usar uma extensão ao qual o desenvolvedor não vai mais dar manutenção tem um custo silencioso:

- bug que aparece não é corrigido (os caminhos relativos do validador não funcionavam no nosso projeto, por exemplo);
- as coisas que fazem falta no dia a dia nunca chegam: autocompletar que entende classes, aviso de variável não usada enquanto digita, formatador que respeita o padrão do time;
- e cada atualização do VS Code é uma torcida para não quebrar nada.

Pesquisando, encontrei um fork mantido pela [ankerdata](https://github.com/ankerdata/harbourCodeExtension), com testes, CI e lançamentos regulares. Minha primeira dúvida foi: vale a pena contribuir com eles ou fazer tudo num fork meu, só para o meu projeto? Escolhi contribuir. Fiz um fork deles e cada melhoria virou **um pull request separado, genérico**, sem nada específico do meu ERP. O que é do meu projeto fica nas configurações do meu projeto.

> *Essa decisão deu mais trabalho (tudo em inglês, tudo com testes, tudo com documentação), mas faz sentido: se a melhoria é boa para mim, é boa para outros desenvolvedores Harbour também. E se um dia eles aceitarem, eu paro de manter sozinho.*

## O que foi feito

| PR | O quê |
| :- | :---- |
| 1 | Caminhos relativos e `${workspaceFolder}` no validador |
| 2 | Avisos falsos de parâmetro não usado em código gerado pelo pré-processador |
| 3 | Esconder um tipo de aviso do compilador (`W0001`, por exemplo) |
| 4 | Variáveis não usadas marcadas **enquanto digita**, sem compilar |
| 5 | Explicação de cada aviso do compilador, em inglês e português, com correção rápida |
| 6 | Formatador: maiúsculas, espaços, e formatar **só as linhas alteradas** ao salvar |
| 7 | Autocompletar que entende a classe do objeto **e o editor de telas** |
| 8 | `STATIC FUNCTION` que ninguém chama, marcada enquanto digita |

![Gráfico de barras empilhadas com as linhas adicionadas por pull request, separadas em código, comentários e documentação, e em branco: autocompletar + editor de telas 12.682 de código e 16.344 no total; site de documentação 496 de código e 7.308 no total; formatador 1.678 de código e 1.976 no total; explicação dos avisos 857 de código e 1.528 no total; variáveis não usadas 494 de código e 679 no total; rotinas static não usadas 221 de código e 356 no total; parâmetros do pré-processador 251 de código e 346 no total; caminhos do validador 204 de código e 297 no total; esconder avisos 172 de código e 266 no total.](../static/img/serie-ia-xharbour/extensao-linhas-por-pr.svg)

## O editor de telas

Até aqui, para fazer uma tela no FiveWin, eu editava o arquivo `.res` usando o Visual Studio, clicando e arrastando mas sem interação ou comando para gerar o `.prg`.

No final são posição e tamanho em "unidades de diálogo". Para saber se ficou bom, só compilando o recurso, linkando o sistema e abrindo a tela. E depois ainda tinha que escrever no `.prg` um `REDEFINE` para cada controle, com o mesmo ID, sem errar.

Então pensei comigo mesmo, vou melhorar essa extensão com ajuda a Inteligência Artificial, e foi exatamente o que comecei a fazer. Sempre crio um arquivo markdown descrevendo a ideia que está na minha cabeça, e claro já colocando instruções de designer, estrutura, organização de código, conforme a experiência que tenho. Depois de vários tokens e instruções obtive um editor de tela funcional no VS Code.

Agora fica assim:

![Captura do editor de telas no VS Code: à esquerda, a tela de cadastro com abas e o campo Nome selecionado, com linhas de medida mostrando a distância até os vizinhos; à direita, a paleta de componentes e o painel de propriedades do campo selecionado; embaixo, a bandeja com o dataset da tela.](../static/img/serie-ia-xharbour/editor-visao-geral.png)

Clique com o botão direito no `.rc`, ou crie um novo, **Harbour: Open in screen designer**, e a tela aparece como vai ficar no programa. Arrasta componente da paleta, move, redimensiona, alinha. O arquivo continua sendo um `.rc` normal, compilado com o `brc32` para gerar o arquivo `.res`.

### A barra de ferramentas

![Barra de ferramentas do editor de telas: lista dos diálogos do arquivo, campo Ir para, botões de alinhar e de mesmo tamanho, grade, ordem de tabulação, modo das medidas, unidade, zoom, variável do diálogo, copiar e inserir REDEFINE, gerar o .prg e a lista dos .prg da tela.](../static/img/serie-ia-xharbour/editor-barra-ferramentas.png)

Da esquerda para a direita: o diálogo do arquivo, o **Ir para** (acha qualquer controle numa tela grande pelo ID, nome ou texto), alinhar e igualar tamanho, grade, **ordem de tabulação**, **medidas** e a unidade delas, zoom, a variável do diálogo, copiar/inserir os `REDEFINE`, **gerar o `.prg`** e a lista dos `.prg` ligados à tela.

### A paleta com os meus componentes

![Paleta de componentes filtrada por XS, mostrando os componentes da biblioteca: botão com imagem, botão, grade, caixa de marcar, lista suspensa, dataset, abas, campo, texto de várias linhas, período, opções e pesquisa F2.](../static/img/serie-ia-xharbour/editor-paleta-componentes.png)

Aqui está a parte que eu mais gosto. A paleta não tem só os controles do Windows e do FiveWin: ela tem **os componentes do meu projeto**. E eu não cadastrei nenhum deles à mão. O editor lê as regras `#xcommand REDEFINE` dos meus arquivos `.ch` e monta cada componente, com todas as cláusulas. Criou uma cláusula nova no `.ch`? Salvou, ela aparece no painel. Isso funciona para qualquer biblioteca, não só a minha.

### As propriedades

![Painel de propriedades de um campo XSGET: componente, texto, ID, classe, alinhamento, estilo, posição, tamanho, variável e a linha REDEFINE gerada; abaixo, as cláusulas do comando como VAR, DATASET, FIELD, LABEL, TYPE, VALID, REQUIRED e outras, cada uma com o tipo de valor que aceita.](../static/img/serie-ia-xharbour/editor-propriedades.png)

Cada cláusula do comando vira um campo, e embaixo do nome ele diz o que aceita: texto, número, `.T./.F.`, objeto, código. O `DATASET` sugere os datasets da tela e o `FIELD` sugere as colunas desse dataset. E repare na linha **REDEFINE** lá em cima: é exatamente o código que vai para o `.prg`.

### Medidas, como numa IDE de alto rendimento

![Editor de telas com um campo selecionado e linhas laranja de medida: a distância até o campo de cima, até o campo ao lado e até a borda de baixo da página, com os números em pixels; as distâncias iguais aparecem em rosa com o sinal de igual.](../static/img/serie-ia-xharbour/editor-medidas.png)

Essa foi pedida por mim depois de usar ferramentas de design: ao mover um controle, linhas mostram a distância até o vizinho mais próximo de cada lado (ou até a borda). Quando duas distâncias são iguais, ficam rosa com `=`, então dá para deixar o espaço entre os campos igual sem contar pontinho da grade. E o rótulo do campo conta como parte dele, para não encostar um campo no rótulo do outro.

### Ordem de tabulação

![Editor no modo de ordem de tabulação: cada controle da aba mostra um número vermelho com a sua posição, e o painel lateral lista os controles na ordem do Tab, com setas para mudar a ordem.](../static/img/serie-ia-xharbour/editor-ordem-tabulacao.png)

Aperta **T**, clica nos campos na ordem que o Tab deve seguir (ou arrasta no painel). O `.prg` escreve os `REDEFINE` nessa mesma ordem.

> *Repare que na imagem a segunda opção do rádio aparece como "Button". É uma limitação conhecida: o editor ainda trata cada opção do rádio como um controle separado. Está anotado para uma próxima versão.*

E nem todo campo precisa ir para o banco. Com `DATASET` e `FIELD`, o que é digitado é gravado; só com `VAR`, o valor fica na tela, o que serve para uma simulação ou um cálculo. Os dois podem conviver na mesma tela:

![Editor de telas com uma tela de teste de três abas; a aba Simulação tem campos ligados apenas a VAR, que não são gravados no banco, e a lista suspensa Finalidade está selecionada, com as suas propriedades no painel à direita.](../static/img/serie-ia-xharbour/editor-field-e-var.png)

## O código da tela sai sozinho

Desenhou a tela que você quer, então basta clicar em **Generate / update the .prg** (Shift+F7), e `Voilà`:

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

O editor só reescreve o que está entre `designer:begin` e `designer:end`. E funciona nos dois sentidos: mudei uma cláusula no código e salvei? A tela recebe a mudança. Mudei na tela? O código recebe na próxima atualização. Mudou nos dois? Ele pergunta qual manter.

E ele avisa de problemas **antes** de o programa rodar: ID repetido, dois campos ligados na mesma coluna do banco, cláusula obrigatória vazia, aba sem página no `.rc`. Erros que antes eu só via quando criava o exe para abrir a tela ou caía na frente do usuário.

### Como ficou criar uma tela nova

1. Botão direito na pasta → **Harbour: New screen (.rc)**, digito o nome e o título.
2. Arrasto os campos, preencho `DATASET` e `FIELD`, ajusto com as medidas.
3. Shift+F7 gera o `.prg`.
4. Compilo o `.rc` e o `.prg` como sempre.

No vídeo, o caminho completo: o dataset com a tabela e o schema, os campos, o botão Salvar e o `.prg` gerado. Ele começa sem som; para ouvir a narração desde o início, clique em **Ouvir com narração**.

<div dangerouslySetInnerHTML={{__html: '<div style="position:relative"><video id="video-editor-de-telas" src="/img/serie-ia-xharbour/editor-de-telas.mp4" poster="/img/serie-ia-xharbour/editor-de-telas-capa.jpg" autoplay muted loop playsinline controls preload="metadata" style="width:100%;border-radius:8px;display:block" onvolumechange="if(!this.muted){var b=this.parentNode.querySelector(\'button\');if(b){b.style.display=\'none\'}}" aria-label="Vídeo do editor de telas no VS Code: o dataset é adicionado com tabela, schema e chave, os campos Nome e CPF e o botão Salvar são arrastados e configurados, e o Shift+F7 gera o código .prg da tela."></video><button type="button" onclick="var v=document.getElementById(\'video-editor-de-telas\');v.muted=false;v.volume=1;v.currentTime=0;v.play();this.style.display=\'none\'" style="position:absolute;top:12px;right:12px;padding:8px 14px;border:0;border-radius:999px;background:rgba(0,0,0,.75);color:#fff;font-size:15px;font-weight:600;cursor:pointer">🔊 Ouvir com narração</button></div>'}} />

Uma tela de cadastro simples, que antes levava a tarde entre desenhar e escrever `REDEFINE`, agora sai em minutos. A tela de teste das imagens acima (quatro abas e 17 controles, carregando e gravando no banco) está no formato do editor e abre nele para qualquer ajuste.

## Organizando tudo: uma branch de pré-produção e um site

Com 8 PRs abertos ao mesmo tempo, testar todos juntos virou um problema. A solução foi uma branch `staging` (pré-produção) que junta todos os PRs: cada mudança é feita na branch do PR dela e depois entra na `staging`, onde o CI roda os testes e gera o instalador (`.vsix`) para eu homologar.

![Diagrama: o master da ankerdata é copiado para o master do fork; dele saem uma branch por PR (8 PRs e as branches de documentação); todas se juntam na staging, onde o CI roda os testes, gera o VSIX e publica o site.](../static/img/serie-ia-xharbour/branches-extensao.svg)

E toda a documentação virou um site gerado automaticamente (VitePress, publicado no GitHub Pages), em inglês, português, espanhol e italiano, pensado para quem está começando: o que é cada recurso, por que existe e como usar passo a passo. A tabela de configurações do site é gerada direto do código da extensão, então nunca fica desatualizada.

## Os números

![Três cartões: 8 PRs abertos no fork mais 2 branches de documentação; 489 testes automatizados; 41 VSIX de homologação com 302 passos de teste manual.](../static/img/serie-ia-xharbour/numeros-da-extensao.svg)

| O quê | Quantidade |
| :---- | :--------- |
| Pull requests | 8 (+ 2 branches de documentação) |
| Testes automatizados | 489 |
| Versões de homologação (`.vsix`) | 41 |
| Passos de teste manual anotados | 302 |

As linhas, separadas:

| Linhas | Código | Comentários e documentação | Em branco | Total |
| :----- | -----: | -----: | -----: | -----: |
| Adicionadas (todas as branches juntas) | 17.013 | 7.993 | 2.861 | 27.867 |
| Editor de telas (código do editor) | 7.774 | 1.279 | 459 | 9.512 |

Esse último número é o que eu mais gosto de mostrar. Cada versão nova virava um `.vsix`, eu instalava no meu VS Code e seguia um roteiro de testes manuais, anotado num arquivo. Foram 41 versões e 302 passos. A IA escrevia os testes automatizados; os manuais eram comigo. Se tivesse um bug ou não gostava de uma funcionalidade ou como ficou então pedia para IA fazer as alterações ou correções. Claro que isso era possível pois não é a minha primeira IDE que tenho contato, muito menos a primeira linguagem, então por causa da experiência conseguia pedir para IA funcionalidade que realmente existem em IDEs.

## Minha impressão

Quando escrevi o pedido para a IA, mandei literalmente: *"tudo que uma IDE visual/GUI faria eu quero pode fazer sem sair do vs code com a extensão"* (com erro de digitação e tudo rsrsrs). Claro que estou resumindo o prompt que fiz para IA pois a maioria dos meus prompt começa escrevendo em um arquivo a ideia que está na minha cabeça, funcionalidades, o que quero visualmente, etc. Achei que era pedir demais. Não era. O que tornou possível não foi um prompt mágico, foi dividir em partes (um PR por assunto), exigir teste em cada parte e testar eu mesmo cada versão.

E ficou um sentimento bom: a extensão que estava parada voltou a andar, e o que eu fiz pode ajudar outros desenvolvedores Harbour, não só o meu projeto.
