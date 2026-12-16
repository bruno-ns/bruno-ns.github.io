---
slug: retrospectiva-2026-mentor-ia-mao-na-massa
title: "2026: eu mentor, a IA com a mão na massa"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, prompt-engineering]
---

Em março eu escrevi que a IA tinha conseguido criar **um** componente em xHarbour e eu fiquei surpreso. Em dezembro olho para trás e vejo uma biblioteca de componentes, um debug que funciona, uma extensão do VS Code com editor de telas e um site de documentação em quatro idiomas. Eu praticamente não escrevi nenhuma dessas linhas de código. Mas também não daria para ter feito nada disso sem mim. Este artigo é sobre essa divisão de trabalho. 🧭

{/* truncate */}

**Se você quiser ir direto para as lições, vá para a seção: [O que eu aprendi sendo mentor de uma IA](#o-que-eu-aprendi-sendo-mentor-de-uma-ia).**

## O ano em uma linha do tempo

- **2025**: a decepção. A IA entrou em loop e apagou uma regra de negócio para o build passar. Perdi um fim de semana.
- **Março de 2026**: a nova chance. O primeiro componente em xHarbour, com a IA lendo uma biblioteca para aprender a linguagem.
- **Abril a agosto**: um projeto inteiro em Python (que eu nem sabia programar) com modelos gratuitos e um `AGENTS.md` de 773 linhas ([contei aqui](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md)).
- **Outubro a dezembro**: de volta ao xHarbour, agora no Claude Code com os modelos Opus, e tudo o que esta série contou.

## Quanto custou em tokens

Você que usa IA para programar já sabe: projeto grande consome muito. Fiz um levantamento aproximado pelos registros locais das sessões do Claude Code, de novembro em diante (os registros mais antigos não ficaram guardados no meu computador):

![Três cartões: 9,2 mil respostas da IA entre 10/11 e 16/12/2026; 11,7 milhões de tokens escritos pela IA, entre código, textos e comandos; 2,8 bilhões de tokens de contexto relidos, a maior parte em cache.](../static/img/serie-ia-xharbour/numeros-da-ia.svg)

O número que assusta é o de 2,8 bilhões, mas ele precisa ser entendido: a cada resposta a IA relê o contexto da conversa (as regras, os arquivos que já leu, o que já foi feito). A maior parte disso vem do cache e custa bem menos que um token novo. O número que mostra o trabalho de verdade é o do meio: **11,7 milhões de tokens escritos**, entre código, documentação, testes e as explicações para mim.

> *Valeu a pena? Para o que foi entregue, sim. Mas tenho consciência de que não é barato, e é por isso que eu insisto tanto em prompt bem feito e regra registrada: cada volta desnecessária é token jogado fora.*

## A divisão do trabalho

![Diagrama: eu, como mentor e navegador, decido o que fazer, escrevo o prompt com o contexto, reviso cada linha e testo na tela de verdade; a IA, como piloto, lê o código de exemplo, planeja, escreve o código, compila, roda os testes e documenta o que aprendeu. As duas partes se encontram em testar e conferir. Se a IA aprendeu algo, vira regra no .agents; se errou, eu aponto, ela corrige e registra.](../static/img/serie-ia-xharbour/fluxo-mentor-ia.svg)

Desde março eu uso a ideia do *pair programming* do Extreme Programming: eu sou o **navegador** e a IA é o **piloto**. Com o tempo isso ficou mais claro:

**O que é meu:**
- saber o que o sistema precisa (ninguém melhor que quem vive o ERP no dia a dia);
- escrever o pedido com contexto: o que fazer, por quê, o que não pode quebrar, quais arquivos servem de exemplo;
- revisar o que foi feito e **testar na tela de verdade**;
- decidir quando algo está pronto.

**O que é da IA:**
- ler código (muito código) e aprender o padrão;
- escrever, compilar, rodar os testes automatizados;
- investigar a causa quando algo dá errado;
- documentar o que aprendeu para não errar de novo.

## O que eu aprendi sendo mentor de uma IA

### 1. A IA aprende com exemplo, então escolha bem o exemplo

O que mais me empolgou no ano foi ver a IA aprender FiveWin lendo o fonte da biblioteca e as telas boas do projeto. Mas ela aprende o padrão que você mostra, inclusive o ruim. Quando eu indicava uma tela mal escrita como referência, ela copiava os vícios. Escolher o exemplo virou parte do prompt.

### 2. Erro que vira regra não volta

Cada armadilha descoberta virou uma nota no `.agents/`. Acentos quebrados por salvar em UTF-8, `.bat` que não roda sem CRLF, o estilo de janela que travava a tela, a classe que não era registrada. Hoje são mais de 6 mil linhas de contexto, e cada linha é um erro que não se repete.

### 3. Monitorar e testar é a parte mais importante

Esse é o ponto que eu mais quero deixar. A IA de 2026 é muito boa, mas **ela erra**, e alguns erros só aparecem quando alguém usa o sistema. Alguns casos reais deste ano:

- **O campo que virava objeto sem aviso.** Uma forma de escrever o comando (`VAR` seguido de `DATASET`) fazia o pré-processador entender outra coisa: a variável recebia o objeto do campo. Compilava sem nenhum aviso. Só testando a tela apareceu.
- **O salvar que quebrava numa aba.** Uma tela de teste com o campo de opções obrigatório vazio, dentro de uma aba, dava erro ao salvar. A rotina que leva o foco até o campo esquecia que um grupo de opções não é uma janela. Achei testando; a IA corrigiu no componente, e o erro deixou de existir em **todas** as telas, não só naquela.
- **O recurso de uma tela de verdade sobrescrito.** Uma tela de teste foi criada com o mesmo nome de arquivo de uma tela real, e o script que compila os recursos gravou o teste por cima do recurso da tela de produção. Peguei olhando o que tinha mudado antes do commit.
- **Os arquivos apagados da pasta temporária.** Para limpar dois arquivos de log que ela mesma tinha criado, a IA rodou um comando com curinga (`*.txt`) na pasta temporária do Windows e apagou arquivos de outros programas junto. Não era nada importante, mas foi uma boa lição: ela mesma me avisou, registrou a regra ("apagar só pelo nome exato") e não repetiu.

Em todos esses casos a IA foi quem achou a causa e corrigiu. Mas quem percebeu que algo estava errado foi o teste. Por isso, nas minhas regras, toda tarefa termina com a IA dizendo **o que foi testado e o que não foi**, e eu leio essa parte com muita atenção. Uma das frases que mais escrevi para ela este ano foi: *"pare de ser burra e gerar código com bug: analise direito isso que você não testou"*.

### 4. Testes automatizados para a IA, testes manuais para mim

Na extensão do VS Code, a IA escreveu 489 testes automatizados. Mesmo assim eu homologuei 41 versões seguindo um roteiro de 302 passos manuais. Um não substitui o outro: o teste automatizado garante que o que funcionava continua funcionando; o manual garante que o que foi feito é o que eu queria, e mesmo assim aparecia problemas ou não ficava bem "desenhado".

### 5. Conhecer a fundo continua sendo essencial

Repito o que disse em março, agora com mais certeza: se eu não conhecesse xHarbour, FiveWin e o ERP por dentro, não saberia o que pedir e talvez nem perceberia quando a resposta estava errada. A IA acelera muito quem sabe para onde ir. Para quem não sabe, ela pode acelerar na direção errada.

## O que fica de 2026

Eu comecei o ano decepcionado com a IA e termino empolgado, mas não deslumbrado. A IA de hoje consegue aprender uma linguagem com pouca documentação lendo código, escrever milhares de linhas consistentes, investigar um bug dentro da "máquina virtual" de um compilador de 2020 e documentar tudo isso para iniciantes em quatro idiomas. Isso é impressionante. Mas o que transformou isso em algo **consistente** foi o método: pedidos com contexto, regras registradas, por partes, testes em tudo e um humano conferindo cada entrega.

Sigo com o mesmo lema de março: sou um eterno aprendiz. *"Ensine ao justo, e ele aumentará em saber"* (Provérbios 9:9b). Em 2027 quero levar esse método e continuar evoluindo, para que não seja só eu o mentor, e para que mais telas do ERP saiam do jeito antigo.

## Os números da série

| O quê | Quantidade |
| :---- | :--------- |
| Commits nos componentes | 70 |
| Componentes criados | 13 |
| Pull requests na extensão | 8 (+ 2 de documentação) |
| Testes automatizados na extensão | 489 |
| Versões de homologação / passos manuais | 41 / 302 |
| Respostas da IA (nov–dez) | ~9,2 mil |
| Tokens escritos pela IA | ~11,7 milhões |
| Linhas de código escritas por mim | quase nenhuma (só pequenos ajustes) |

E as linhas, separadas em código, comentários e em branco:

| Linhas | Código | Comentários e documentação | Em branco | Total |
| :----- | -----: | -----: | -----: | -----: |
| Inseridas nos componentes | 14.266 | 17.267 | 9.053 | 40.586 |
| Tela real antes (`cad_0001`) | 471 | 112 | 117 | 700 |
| Tela real depois (`teste_cad_0001`) | 96 | 22 | 17 | 135 |
| Debug linha a linha | 1.833 | 1.074 | 399 | 3.306 |
| Extensão (todas as branches) | 17.013 | 7.993 | 2.861 | 27.867 |

E essa última linha não é motivo de orgulho por si só, pra não dizer que é até perigosa se for mal entendida. O orgulho é que, mesmo sem escrever o código, cada linha passou pelo meu olho e pelo meu teste antes de ser considerada pronta.
