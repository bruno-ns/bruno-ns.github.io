---
slug: quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois
title: "Quanto código eu deixei de escrever: a mesma tela antes e depois dos componentes"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

Peguei uma tela de cadastro real do ERP, com cinco abas e 69 campos, e refiz usando os componentes que a IA me ajudou a construir. A tela antiga tem **700 linhas**. A nova tem **135**. E as duas têm exatamente os mesmos 69 campos. Então pra onde foram as outras 565 linhas? 🤔

{/* truncate */}

**Se você quiser pular direto para o código, vá para a seção: [Antes e depois, lado a lado](#antes-e-depois-lado-a-lado).**

No [primeiro](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) eu contei como a IA aprendeu xHarbour lendo código e construiu uma biblioteca de componentes. Agora quero mostrar o que isso significa na prática, com números, porque falar "ficou mais fácil" qualquer um fala.

> Uma frase que aprendi na minha infância: `Falar até papagaio fala` 😁

## A tela escolhida

![A mesma tela, com 69 campos e 5 abas: 700 linhas antes e 135 linhas depois, uma redução de 80%.](../static/img/serie-ia-xharbour/linkedin-antes-depois-1x1.png)

Escolhi o **cadastro de filiais** (aqui vou chamar de `cad_0001`). É uma tela antiga, que funciona bem há anos, e que tem tudo que um cadastro típico do ERP tem:

- uma lista para escolher o registro (Novo, Editar, Excluir, Visualizar);
- um diálogo com **cinco abas** (dados da filial, administradores, configuração do portal e outras informações);
- 69 controles entre campos de texto, CPF, CNPJ, CEP, telefone, e-mail, data, hora, moeda e caixas de marcar;
- carregar o registro do banco, travar para outro usuário não editar ao mesmo tempo, validar os obrigatórios e gravar.

> *Observação: os nomes de tabela, campos e telas foram trocados para não expor dados do projeto real. A estrutura do código e os números são os de verdade.*

Para comparar de forma justa, eu contei só a parte do `cad_0001.prg` que é **da tela**: abrir, carregar, travar, validar e gravar. Deixei de fora as funções auxiliares que outras rotinas também usam (buscar filial pelo código, listar filiais) e uma integração com outro sistema que acontece depois de gravar.

## Antes e depois, lado a lado

### Antes: tudo na mão

Na tela antiga, cada campo é uma posição de um array `aDados`, criado com 66 posições. O `REDEFINE` liga o controle (campo da tela) a essa posição, e o `WHEN` de cada campo controla se pode editar:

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

Até aqui parece normal. O problema começa depois. Para **carregar** o registro, a tela monta o `SELECT` na mão, abre um alias, confere se outro usuário está editando e copia coluna por coluna para o array. E para **gravar** em banco de dados, monta de novo coluna por coluna, agora ao contrário:

```xbase
aSave := {{'fl_codigo',        aDados[01] }, ;
          {'fl_razao',         aDados[02] }, ;
          {'fl_sigla',         aDados[03] }, ;
          {'fl_logradouro',    aDados[04] }, ;
          {'fl_numero',        aDados[05] }, ;
          ...                                   // mais 60 linhas iguais a essas
          {'fl_campanha',      aDados[58] }}
```

Só essa lista do salvar tem **67 linhas**. E sabe o que acontece quando alguém cria uma coluna nova na tabela? Tem que lembrar de mexer no `array(66)`, no `REDEFINE`, no carregar, no gravar, e torcer pra não errar o número da posição. No total o `aDados[n]` aparece **233 vezes** no código da tela.

### Depois: cada campo sabe de onde vem e para onde vai

Na tela nova o campo diz qual coluna ele pertence, e o `XSDATASET` cuida do resto:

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

Repare em algumas coisas:

- **Não tem array.** O valor de cada campo fica dentro do dataset.
- **Não tem `SELECT` nem `UPDATE`.** O `XSDIALOG` com `MODE` e `RECORD` carrega o registro escolhido na pesquisa; o botão salvar confere os obrigatórios e grava só as colunas que mudaram.
- **Não tem máscara escrita à mão.** O `TYPE GET_TYPE_CEP` já traz máscara, validação e alinhamento.
- **O rótulo do campo vem junto** (`LABEL`), então o `.rc` não precisa de um `SAY` para cada campo.
- **As abas acham as páginas sozinhas** pelo nome do diálogo (`cad_0001A`, `cad_0001B`...).
- **Visualizar** deixa tudo somente leitura sem nenhum `WHEN` escrito por mim.

Se você leu o artigo [A IA aprendeu xHarbour lendo código](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) você pode até estar pensando que `"a linha de código economizado aqui foi gastado tudo na criação de componentes, ficando elas por elas"`, mas lembre-se que quando desenvolvemos componentes realmente existe muito código escrito pois tem que se preocupar com eventos, tratamentos, exceções, etc. O resultado se vê a longo prazo, tanto em reaproveitamento de código quanto manutenção que facilita muito, acreditem, só o fato de ter a validação de CPF, CNPJ, contas, CEP, telefone, isso já ajuda muito nas manutenções, pois recentemente enquanto escrevo aqui o CNPJ passou de somente números para aceitar alfanumérico, e adivinhem, tivemos que mudar a forma de validar em vários locais diferentes devido as funções espalhadas sendo que se tivesse sendo usado componentes bastava alterar em um único componente e todo o sistema era atualizado.

## O resultado

![Gráfico de barras empilhadas comparando a tela de cadastro de filiais: antes 471 linhas de código, 112 de comentários e 117 em branco, total 700; depois 96 de código, 22 de comentários e 17 em branco, total 135.](../static/img/serie-ia-xharbour/cadastro-antes-depois.svg)

| | Antes (`cad_0001.prg`) | Depois (`teste_cad_0001.prg`) |
| :-- | --: | --: |
| `REDEFINE` de campos | 69 | 69 |
| Usos de `aDados[n]` | 233 | 0 |
| Linhas de SQL escritas à mão | 29 | 0 |
| Lista de colunas para gravar | 67 linhas | 0 |

E as linhas de cada tela, separadas:

| Linhas | Código | Comentários e documentação | Em branco | Total |
| :----- | -----: | -----: | -----: | -----: |
| Antes (`cad_0001.prg`, só a parte da tela) | 471 | 112 | 117 | 700 |
| Depois (`teste_cad_0001.prg`) | 96 | 22 | 17 | 135 |

São **565 linhas a menos, cerca de 80%**. E o mais interessante é que os `REDEFINE` são os mesmos 69. Ou seja, a economia não veio de "escrever os campos de um jeito mais curto", veio de **tirar da tela tudo que se repete em toda tela**: carregar, gravar, validar, mascarar.

### Sendo honesto com os números

Para não parecer que estou vendendo milagre (rsrsrs), algumas ressalvas:

- A tela nova é uma **tela de teste**. Algumas regras de negócio específicas da tela antiga (uma validação de limite, uma integração que roda depois de gravar) ainda não foram migradas. Elas vão entrar como eventos do dataset (`ON VALIDATE`, `ON AFTER SAVE`), e cada uma deve somar algumas linhas.
- A trava de edição (marcar o registro como "sendo editado por fulano" para outro usuário não mexer ao mesmo tempo) a tela antiga faz e o dataset **ainda não faz**. Está na lista do que vem por aí.
- As 135 linhas incluem 18 linhas de comentário de documentação no topo, que a tela antiga não tinha.
- O código que "sumiu" não deixou de existir: ele está dentro dos componentes, escrito **uma vez** e testado em 21 telas de teste. É exatamente essa a ideia.

## E o `.rc`?

Na tela antiga, o arquivo `.res` (o desenho da tela) era editado à mão em outra ferramenta (IDE) separada de onde é editado o código fonte do `.prg`. Na nova, ele foi desenhado num **editor visual dentro do VS Code**, que também escreve boa parte desse código `.prg` sozinho. Mas isso é assunto para o [outro artigo](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md), porque essa história merece um artigo só para ela.

## O que a IA fez e o que eu fiz

A IA escreveu os componentes e o editor de tela (outro artigo para falar sobre isso). Eu escolhi a tela antiga como referência, fui arrastando componente por componente, como alguém novo no projeto poderia fazer, defini como cada coisa deveria funcionar (por exemplo: o dataset grava só o que mudou, o botão sair pergunta se quer descartar as alterações) e testei abrindo a tela, digitando, salvando, editando e excluindo até não aparecer mais nenhum erro.

> *Confesso que a primeira versão da tela nova abriu com erro. Um campo estava ligado duas vezes na mesma coluna e, ao apagar o texto com Backspace, dava erro nos parâmetros. A IA achou a causa e, além de corrigir, fez o dataset acusar esse erro na hora que a tela abre. Erro que vira regra não volta.*

## Próximo artigo

No [próximo artigo](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md) vou contar uma coisa que me incomodava desde 2020, quando comecei com xHarbour: depurar o código. Até pouco tempo, para saber o valor de uma variável, eu espalhava `?` pelo código. Agora tem breakpoint, F10 e F11 no VS Code, como em qualquer linguagem moderna.
