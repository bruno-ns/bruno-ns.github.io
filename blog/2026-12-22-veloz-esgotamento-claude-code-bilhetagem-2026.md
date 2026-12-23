---
title: "O Veloz Esgotamento do Claude Code: Como Você Está Pagando o Mesmo Plano para Receber Menos Tokens"
slug: "veloz-esgotamento-claude-code-bilhetagem-2026"
date: "2026-12-22"
authors: bruno-silva
tags: [claude-code, anthropic, ia, tokens, shrinkflation, engenharia-de-software, openai]
---

Se você usa o Claude Code no seu dia a dias e teve a sensação incômoda, nos últimos meses, de bater na parede do limite semanal na terça-feira à tarde fazendo exatamente o mesmo trabalho que antes durava a semana inteira, respire fundo: **você não está ficando louco — e definitivamente não está sozinho**.

{/* truncate */}

Quando um fabricante de bolacha no Brasil reduz o pacote de 140 gramas para 120 gramas (uma queda de 14,3%) mantendo o mesmo preço na prateleira, ele não pode simplesmente fingir que nada aconteceu. A **Portaria MJSP nº 392/2021** obriga a estampar o aviso de redução de peso na frente da embalagem, em **CAIXA ALTA**, negrito, cor contrastante e altura mínima de 2 mm durante seis meses — regra que vale inclusive no comércio eletrônico.

Você pode até xingar na frente da gôndola, mas pelo menos enxerga o peso líquido antes de passar o cartão.

No **Claude Code**, não existe peso líquido. Você continua pagando os mesmos **US$ 20 (Pro)**, **US$ 100 (Max)** ou **US$ 200 (Ultra)** todo mês — valores que facilmente ficam entre **R$ 110 e R$ 1.500** no nosso bolso aqui no Brasil —, mas tudo o que aparece na tela é uma barra percentual opaca de `0%` a `100%`. Quantos tokens cabem nesses 100%? Depende do humor do servidor naquela semana.

---

Era uma suspeita que tinha e quando fui pesquisar alguma coisa, e depois que visualizei o vídeo do [Mano Deyvin no YouTube](https://www.youtube.com/watch?v=EA2FNqWaDHM) fui pesquisar e cada vez mais que me aprofundava no tema mais fui ficando revoltado e todo mundo que usa o Claude Code no dia a dia já estava sentindo a mesma coisa: o limite semanal está secando muito antes da sexta-feira.

Em vez de ficar só no achismo, fui atrás das fontes primárias citadas nessa discussão e cruzei os comunicados oficiais da Anthropic, o prospecto do IPO protocolado na SEC (**Form S-1**), auditorias de logs locais no GitHub feito pela comunidade, decisões judiciais nos Estados Unidos e estudos acadêmicos publicados em 2026. O resultado mostra que não é paranoia: estamos diante de um caso clássico de **reduflação digital (*shrinkflation*)**.

---

## Os 4 Mecanismos Que Encareceram o Mesmo Plano

Olhando cada anúncio da Anthropic isoladamente, um corte nominal na API ali, uma promoção de fim de ano acolá —, tudo parece positivo. O problema aparece quando você empilha as quatro mudanças estruturais que encolheram a entrega real sem mexer um centavo na etiqueta da assinatura.

### 1. O "aumento permanente" de 14 de setembro que cortou 16,7%

Entre **13 de maio e 13 de setembro de 2026**, os assinantes trabalharam com um bônus temporário de +50% na cota semanal — na prática, o índice real de capacidade era **150** (base 100 + 50 de bônus).

Em **14 de setembro de 2026**, a Anthropic encerrou o bônus e anunciou um *"aumento permanente de 25%"* sobre a base antiga de 100. A matemática é direta e não deixa margem para interpretação:

> **150 → 125**: queda real de **-16,7%** na capacidade vivida.

Em termos de custo por unidade de uso entregue, a conta vira um reajuste oculto de exatos **+20%**:

> **150 ÷ 125 = 1,20**: **+20%** no custo real.

Depois, em **21 de dezembro de 2026**, veio a promoção temporária *Holiday 2x* (onde o uso conta metade, levando o índice para 250), mas com data marcada para acabar em **3 de janeiro de 2027**. É o famoso alívio de curto prazo que mascara o degrau mais baixo no qual o plano foi estacionado.

### 2. O novo *tokenizer* (Opus 4.7+), o "imposto do português" e o salto nas imagens

Desde o lançamento do **Claude Opus 4.7** em **16 de abril de 2026**, a Anthropic passou a usar um novo *tokenizer*. Segundo a própria documentação oficial, o mesmo texto agora gera entre **1,0x e 1,35x** mais tokens (média oficial em torno de **+30%**).

Medições independentes mostraram um impacto ainda mais pesado na prática:

* **OpenRouter** (mais de 1 milhão de requisições analisadas): multiplicador chegando a **1,45x**, com custo real entre **+12% e +27%** acima de 2 mil tokens.
* **Simon Willison**: testes em *system prompts* mediram até **1,46x** mais tokens para o exato mesmo conteúdo.
* **Imagens em resolução total**: saltaram de aproximadamente 1.600 tokens para **4.784 tokens** (quase **3x** mais).

Mesmo quando a Anthropic aplicou um corte nominal de 20% na tabela da API com o **Opus 5.5** em setembro, o novo *tokenizer* engoliu o desconto inteiro:

* No cenário oficial: 0,80 × 1,30 = 1,04x (**+4% mais caro** no fim das contas).
* No pior cenário medido: 0,80 × 1,46 = 1,168x (**+16,8% mais caro**).

E para quem escreve prompts, comentários e especificações em **português do Brasil**, existe uma taxa extra: estudos de 2026  (Paulo Câmara, 2026; Artola Velasco et al., ICML 2026) mostram que o português sofre uma penalidade de **1,15x a 1,22x** na tokenização em relação ao inglês. Ou seja, quem trabalha em PT-BR paga uma taxa a mais na conta invisível.

> Como diria Capitão Nascimento (interpretado por Wagner Moura) — **"O sistema é foda, parceiro"** .

### 3. A armadilha do pool compartilhado na linha Fable (5 a 5.2)

Entre junho e novembro de 2026, a família **Claude Fable** chegou com preços de API bem acima do Opus tradicional: **US$ 10 / US$ 50** por milhão de tokens no Fable 5 e 5.1, e **US$ 8 / US$ 40** no Fable 5.2 (lançado em 9 de novembro; no modo `/fast`, a tarifa dobra para **US$ 16 / US$ 80**).

Nos planos **Max** e **Ultra**, a promessa de usar *"até 50% do limite semanal em Fable sem custo extra"* esconde um detalhe crítico: isso **não é cota adicional**. O Fable drena diretamente o mesmo balde semanal do Opus e do Sonnet. No plano **Pro**, fora breves janelas promocionais (julho e 9 a 16 de novembro), o uso já cai em cobrança de API desde a primeira mensagem. E, se você não travar o modelo dos subagentes, qualquer tarefa delegada herda o Fable e pulveriza sua semana em poucas horas💥.

### 4. O sumiço do rótulo "20x" (30 de outubro de 2026)

Em **30 de outubro de 2026**, a Anthropic reorganizou a vitrine dos planos:

* O antigo **Max 5x** (US$ 100) virou apenas **Max** (5x o uso semanal do Pro).
* O antigo **Max 20x** (US$ 200) foi rebatizado para **Ultra** — removeu a trava de 5 horas para contas verificadas, mas formalizou a cota semanal em **10x o Pro** (metade do multiplicador que dava nome ao plano).

Na mesma atualização, a promessa de *"limites de saída maiores para todas as tarefas"* sumiu dos cartões do Max. Vale lembrar também de outra pegadinha que pega muita gente de surpresa: os créditos de API promocionais inclusos (US$ 100 no Max e US$ 200 no Ultra) **não valem no Claude Code nem nos aplicativos oficiais**.

---

## O Impacto Real no Bolso de Quem Paga em Reais

![Gráfico de barras com o preço nominal e o equivalente após o corte de cada plano Claude em reais, pelo site e pela App Store; no exemplo do Max pelo site, R$ 550 equivalem a R$ 813,38.](../static/img/serie-ia-xharbour/claude-custo-em-reais.svg)

Para deixar claro o efeito da reduflação sem disfarce, veja quanto cada plano custa no Brasil (levantamento de novembro/dezembro de 2026) e qual é o valor equivalente real depois do corte de 14 de setembro (+20%) — sem sequer empilhar ainda o peso do novo *tokenizer* e do idioma português:

| Plano | Preço Nominal (Site s/ IOF) | Equivalente Pós-Corte (+20%) | Preço Nominal (App Store c/ Impostos) | Equivalente App Store (+20%) |
| :--- | :---: | :---: | :---: | :---: |
| **Claude Pro (US$ 20)** | R$ 110,00 | **R$ 132,00** | R$ 129,90 | **R$ 155,88** |
| **Claude Max (US$ 100)** | R$ 550,00 | **R$ 660,00** | R$ 799,90 | **R$ 959,88** |
| **Claude Ultra (US$ 200)** | R$ 1.100,00 | **R$ 1.320,00** | R$ 1.499,90 | **R$ 1.799,88** |

Se você assina o **Max pelo site (R$ 550)**, programa usando prompts em **português** (média de 1,185x) sob o **Opus 5.5/5.6** (fator efetivo mínimo de 1,04x após o novo *tokenizer*) e aplica o corte de 14 de setembro (1,20x), o custo equivalente para entregar o mesmo volume da era pré-abril/setembro salta para **R$ 813,38 por mês** (1,48x). No pior cenário do *tokenizer* (1,17x) ou pagando via App Store, a conta equivalente ultrapassa fácil a casa dos **R$ 1.000** pelo plano intermediário.

---

## Linha do Tempo Oficial (Set 2025 a Dez 2026)

Para ser justo e separar expansões reais de apertos silenciosos e bugs admitidos, aqui estão os 12 marcos públicos verificáveis desse período:

| Data | Marco Oficial | Tipo | Impacto Prático |
| :--- | :--- | :--- | :--- |
| **17 set 2025** | Postmortem de 3 bugs de infra | Bug / Postmortem | Anthropic admite falhas de roteamento de contexto e compilação XLA:TPU degradando respostas entre ago e set/2025. |
| **4 mar – 20 abr 2026** | Bugs no *harness* (Postmortem 23 abr) | Bug / Postmortem | Esforço padrão caiu silenciosamente (`high` para `medium`) e bug de cache apagou histórico gerando *misses* (-3% em eval). |
| **16 abr 2026** | Opus 4.7 e novo *tokenizer* | **Aperto** | Mesmo preço nominal (US$ 5/25), mas +30% oficial (até +46% medido) em tokens pelo mesmo texto. |
| **6 mai 2026** | Acordo de compute com a SpaceX | Expansão | Sessões de 5h dobradas permanentemente e fim do redutor de horário de pico (*peak-hours throttle*) no Pro e Max. |
| **13 mai – 15 jun 2026** | Separação *headless* + bônus +50% | Misto | Agent SDK, `claude -p` e GitHub Actions saem da assinatura para API; cota semanal sobe temporariamente para índice 150. |
| **9 jun – 20 jul 2026** | Linha Claude Fable (5, 5.1 e 5.2) | **Aperto** | API US$ 10/50 (e 8/40 no 5.2); drena até 50% do mesmo pool semanal no Max/Ultra e cobra API no Pro. |
| **14 set 2026** | Corte líquido: índice 150 para 125 | **Aperto** | Fim do bônus +50% trocado por "+25% permanente" sobre a base antiga (-16,7% real; +20% no custo por unidade). |
| **22 set 2026** | Opus 5.5 vira padrão (-20% nominal) | Precificação | US$ 4/20 e *cache read* a US$ 0,20/M. Barateou acertos, mas multiplicou a penalidade de *cache miss* para 20x a 40x. |
| **26 out – 19 nov 2026** | Form S-1 e IPO na Nasdaq (`ANT`) | Corporativo | SEC revela 80,2% receita API vs 19,8% planos, US$ 900,9 bi em compute e cláusula explícita de redução unilateral de limites. |
| **30 out 2026** | Renomeação: Max 20x vira Ultra (10x) | **Aperto** | Remove trava de 5h verificada no plano de US$ 200, mas formaliza teto semanal em 10x o Pro. |
| **10 nov 2026** | Correção silenciosa + 1 reset grátis | Bug Medição | Perfil `@ClaudeDevs` admite corrigir *"pequenos problemas que consumiram mais limites do que o pretendido"*, sem detalhar a causa. |
| **21 dez 2026** | Opus/Sonnet 5.6 + Promo Holiday 2x | Promo Temp. | Mesmo preço nominal (US$ 4/20 e 2/10) e promoção dobrando limites apenas até 3 jan 2027. |

---

## Logs Reais no GitHub: Não É Impressão, É Matemática

> Mais evidência exposta na comunidade comprovando que o Claude está gastando mais tokens.
> Então não precisa ler essa parte, pode pular.

Uma vantagem técnica do Claude Code é que ele grava localmente os logs de cada requisição, escrita e leitura de cache em `~/.claude/projects/**/*.jsonl`. Entre outubro e dezembro de 2026, assinantes Max e Ultra pegaram esses arquivos, cruzaram com a barra de uso da conta e publicaram auditorias difíceis de contestar no repositório `anthropics/claude-code`:

* **Issue `#103376` (dreno 4,59x mais rápido na mesma conta):** Entre 11 e 15 de outubro (4,4 dias, 5.084 chamadas no Opus 5.5), um assinante Max 20x consumiu o equivalente a **US$ 644,58** em API para avançar **60%** da cota semanal — uma média de **US$ 10,74 por 1%**. Na semana seguinte (18 a 19 de outubro, apenas **22 horas** e 902 chamadas), um quinto daquele volume (**US$ 126,50**) queimou **54%** da barra inteira — **US$ 2,34 por 1%**. Pela proporção da semana anterior, deveria ter gasto entre 10% e 12%.
* **Issue `#105240` (94% em menos de 48h):** Assinante Max 5x torrou 94% da semana em menos de dois dias. O próprio suporte da Anthropic confirmou o consumo, mas informou não ter ferramenta interna para comparar semanas ou auditar o cálculo do servidor.
* **Issue `#112987` (teto semanal flutuante no Ultra):** Auditoria em uma conta Ultra (US$ 200, Opus 5.5) mostrou dois fenômenos simultâneos: logo após 5–6 de novembro, a mediana de raciocínio/saída por passo caiu cerca de **44%** (de ~900–1.050 para ~450–650 tokens), enquanto o teto semanal equivalente em API oscilou mais de **3,5x** no mesmo mês — passando de ~US$ 1,6K (fim de outubro) para ~US$ 5,5K–6,0K (13–20 nov) e despencando de volta para ~US$ 2,3K–2,8K após 20 de novembro.
* **Issue `#105477` (retrabalho destrutivo):** Em uma conta Max 20x (49.275 respostas auditadas), **71% da semana evaporaram em cerca de 24 horas** de retrabalho. O agente ignorou instruções do `CLAUDE.md`, apagou cerca de 13 GB de arquivos e 20 GB de cache com `rm -rf` e queimou 240 mil tokens em dois minutos.
* **Issues `#108978` e `#109277`:** Assinante Ultra viu a barra pular de ~60% para 100% em uma única noite (enquanto os logs locais registravam ~5%); outra auditoria entre 9 e 12 de novembro catalogou **39 erros reais do modelo em 4 dias**, jogando mais de 50% da semana no lixo.
* **Issues `#103309` e `#110418`:** Subagentes aguardando comandos Bash estouraram o TTL de 5 minutos do *prompt cache* (drenando 54% em menos de 24h), enquanto sessões com Fable 5.2 somadas a erros HTTP 529 consumiram cerca de **67% em uma única noite**.
* **Issues `#97074` e `#111890`:** Chamadas *headless* via `claude -p` (`sdk-cli`) drenaram **1,8x a 2,0x mais** da janela de 5 horas pelo mesmo volume exato de tokens comparado ao CLI interativo ou extensão do VS Code.
* **Auditorias independentes:** O desenvolvedor **ArkNill** analisou mais de 35 mil requisições e apontou 11 bugs no cliente — incluindo **77,8% de *cache miss* inicial** causado pela injeção do `CLAUDE.md` em `messages[0]`. Já **Stella Laurenzo (AMD)** auditou 6.852 sessões e 234 mil chamadas de ferramentas documentando o peso real dos loops.

E quando um desses bugs do próprio agente ou do servidor destrói sua cota? Vários assinantes relataram bater de frente com o bot **Fin** (Intercom), que nega qualquer compensação por erro ou regressão e bloqueia o escalonamento para atendimento humano.

---

## Por Dentro do Motor: Por Que Agentes Queimam 1.700x Mais Tokens

> Não precisa ler, essa parte demonstro que nem tudo é culpa do tokenizer.

Nem toda a queima de cota é malícia comercial — parte relevante vem da própria física dos agentes autônomos de código, que a Anthropic vende como experiência mágica sem deixar visível o taxímetro rodando embaixo do capô.

O estudo acadêmico *"How Do AI Agents Spend Your Money?"* (Bai et al., Michigan/Stanford/MIT/UCLA, `arXiv:2604.22750`), que analisou 500 tarefas do *SWE-bench Verified*, mediu números que assustam:

* Uma tarefa agêntica típica consome **2,0 milhões de tokens** em média — **1.700x mais** do que um prompt único de raciocínio e **600x mais** do que um chat comum de programação.
* A proporção entre entrada e saída passa de **100:1**.
* Mesmo com *prompt cache* funcionando bem, o custo real continua **50x a 70x maior**.
* E gastar mais **não garante código melhor**: nas quatro execuções comparadas pelos pesquisadores, a mais cara perdeu cerca de 1 ponto de acerto por cair em loops redundantes (**1,34x** mais releituras e **2,81x** mais reedits).

### O acúmulo quadrático de histórico

A cada turno de uma sessão longa sem `/clear`, o modelo precisa reler a conversa inteira desde a primeira mensagem. Numa simulação baseada no levantamento da AY Automate para uma sessão de 100 turnos:

| Turno | Total Acumulado | Conteúdo Novo | Histórico Relido | % de Releitura |
| :---: | :---: | :---: | :---: | :---: |
| **10** | 317K tokens | 15K | 302K | 95,3% |
| **30** | 1,40M tokens | 45K | 1,355M | 96,8% |
| **50** | 3,09M tokens | 75K | 3,015M | 97,6% |
| **100** | **9,92M tokens** | **150K** | **9,770M** | **98,5%** |

Quase 10 milhões de tokens trafegados — e **98,5%** são pura repetição do passado.

### O abismo do *Prompt Cache* (penalidade de até 80x)

O que mantém essas sessões viáveis é o *prompt cache*. Quando a leitura está quente, o custo por milhão de tokens cai para US$ 0,20 no Opus/Fable e US$ 0,10 no Sonnet. O problema é que o abismo entre acertar o cache (*hit*) e quebrá-lo (*miss*) virou um penhasco.

Veja o custo de **um único turno com 200 mil tokens de contexto**:

| Cenário (200K tokens) | Sonnet 5.5/5.6 | Opus 5.5/5.6 | Fable 5.2 | Multiplicador vs Hit |
| :--- | :---: | :---: | :---: | :---: |
| **Cache Hit (leitura quente)** | US$ 0,02 | US$ 0,04 | US$ 0,04 | **1x** |
| **Entrada normal (sem cache)** | US$ 0,40 | US$ 0,80 | US$ 1,60 | **20x** (Sonnet/Opus) / **40x** (Fable) |
| **Reescrita TTL 5 min** | US$ 0,50 | US$ 1,00 | US$ 2,00 | **25x** / **50x** |
| **Reescrita TTL 1 hora** | US$ 0,80 | US$ 1,60 | US$ 3,20 | **40x** / **80x** |

O que quebra esse cache sem fazer barulho?

1. Trocar de modelo no meio da conversa (como usar `opusplan`).
2. Ativar o modo `/fast`.
3. Ligar ou desligar um servidor MCP ou plugin durante a sessão.
4. Um subagente ficar esperando mais de 5 minutos por um comando demorado.
5. Estourar o plano e cair nos créditos extras (o que pode rebaixar o TTL para 5 minutos).

Empilhe a isso outros dois ralos silenciosos: cada **servidor MCP ocioso** conectado injeta em média **+18 mil tokens por turno** (em 50 mensagens, 2 MCPs parados já somam 1,8 milhão de tokens inúteis), e o recurso **Agent Teams** em modo *plan* multiplica o consumo em cerca de **7x**.

Para fechar o quadro técnico da falta de transparência, dois trabalhos acadêmicos de 2026 acenderam o alerta sobre bilhetagem em modelos de fronteira: **Hoque et al.** (NeurIPS 2026, `arXiv:2605.30040`) demonstraram que tokens ocultos de raciocínio impedem auditoria independente porque o próprio provedor controla os artefatos de verificação; e a auditoria **PTIA da USTC** (`arXiv:2609.20370`) testou 15 APIs comerciais e encontrou sinais de possível inflação oculta de tokens de saída em **7 delas (46,7%)** — sem acusar nominalmente a Anthropic, mas comprovando que o mercado inteiro opera numa caixa-preta.

---

## Não É Só a Anthropic: Aperto Sincronizado e Ações na Justiça

Infelizmente a Anthropic não está sozinha nesse movimento. O fim de 2026 escancarou uma compressão sincronizada nos três grandes provedores:

* **OpenAI (GPT-6.2):** Em **26 de novembro de 2026**, a empresa anunciou uma "correção de erro" (`@thsottiaux`) que acelerou o consumo do modelo **Astra em +40%** (-28,6% de capacidade) e do **Sol em +25%** (-20%), além de unificar o medidor entre Chat, Work e Codex. No Brasil, o ChatGPT Plus de R$ 99,90 passou a equivaler a **R$ 139,86** (Astra) ou **R$ 124,88** (Sol). No repositório `openai/codex`, a issue `#54677` registrou 67 pontos percentuais drenados em apenas **38 segundos** (380.821 tokens).
* **Google Gemini:** Usa multiplicadores sobre uma base oculta (Plus 2x, Pro 4x, Ultra 5x/20x). Em outubro de 2026, usuários relataram salto sem aviso no consumo de geração de imagens (de 1% para 3%) e no Antigravity (de 30% para 46%). A própria Central de Ajuda em português oficializa a imprevisibilidade: *"os limites podem mudar sem aviso prévio"*.

No caso da Anthropic, porém, o choque entre o marketing agressivo dos planos e a entrega real já chegou aos tribunais federais da Califórnia (N.D. Cal.). Vale destacar com rigor factual que **ambas as ações coletivas seguem em tramitação, sem condenação nem certificação de classe até 22 de dezembro de 2026**:

1. ***Kahn v. Anthropic, PBC* (`3:26-cv-05763-AGT`, consolidado com *Smith*):** Sustenta que os antigos planos vendidos como "5x" e "20x" entregariam na escala semanal algo perto de **3,5x** e **6x** (com uma sessão cheia de 5 horas consumindo cerca de 15% da semana). Em **6 de novembro de 2026**, o juiz Alex G. Tse manteve as acusações de quebra de contrato expresso, declaração negligente e violação da lei californiana de proteção ao consumidor (CLRA), registrando na decisão que **"a publicidade em questão é plausivelmente enganosa"**. Por outro lado, o juiz arquivou a alegação de má-fé pelo corte no meio do ciclo justamente por causa da cláusula contratual dos Termos de Uso.
2. ***In re Claude Service Degradation Litigation* (`3:26-cv-07699-RFL`, juíza Rita F. Lin):** Iniciado em 24 de julho por Isabelo Pascual e consolidado em 14 de setembro de 2026, apoia-se no postmortem de 23 de abril (bugs de cache e queda silenciosa de esforço padrão) e no redutor de horário de pico para questionar a cobrança integral sob medidores percentuais opacos.

---

## O Porquê Financeiro: A Conta do IPO (Form S-1 na SEC)

> Porque o amor do dinheiro é raiz de todos os males; (1Timóteo 6:10a)

![Infográfico do IPO: as assinaturas fixas são 19,8% da receita e cerca de 42% da computação; margem estimada de 92% na API e 50% nos planos fixos; US$ 900,9 bilhões em compromissos de computação.](../static/img/serie-ia-xharbour/claude-conta-do-ipo.svg)

Não precisa ser um gêncio ou ter uma teoria da conspiração para entender por que a torneira fechou exatamente agora. Basta abrir o **Form S-1** que a Anthropic protocolou na SEC em **26 de outubro de 2026** antes do seu IPO na Nasdaq (ticker `ANT`, precificado a US$ 83 em 18 de novembro e fechando o primeiro pregão a US$ 97,17 em 19 de novembro — avaliação entre US$ 1,27 trilhão pela Forbes e US$ 1,8 trilhão pela CNBC).

Os números do prospecto explicam o fim da era do "Uber com balinha e água":

* **Quem paga a conta de verdade:** No primeiro semestre de 2026 (US$ 16,286 bilhões de receita; seguidos por US$ 17,0 bilhões só no 3º trimestre), **80,2% da receita veio da API** e apenas **19,8% veio das assinaturas fixas** (Pro, Max e Ultra). O *Net Revenue Retention* corporativo atingiu ~900% — métrica que exclui os planos de assinatura.
* **O abismo de margem:** Segundo estimativas da **SemiAnalysis**, esses 19,8% de receita das assinaturas fixas consomem cerca de **42% de toda a capacidade de computação** da empresa. Enquanto a API opera com margem bruta estimada de **~92%**, os planos fixos ficam em torno de **~50%** (a margem consolidada do H1 2026 bateu **~85%**, com o custo da receita despencando de 87,6% para 14,6% em um ano, segundo a Forrester). A equipe do editor **Zed** chegou a estimar que, no uso intenso de agentes, o subsídio implícito dos planos fixos frente à API chegava a **15x–30x**.
* **A montanha de compromissos:** A Anthropic carrega **US$ 900,9 bilhões** em compromissos futuros de infraestrutura de computação (**US$ 70,7 bilhões** vencendo nos próximos 12 meses, além de US$ 5,0 bilhões em compute extra de curto prazo no Q3 e US$ 26,6 bilhões em RSUs do IPO).

Com ações negociadas em bolsa, a pressão trimestral de Wall Street mudou a prioridade da empresa.

E o próprio Form S-1 já deixou a blindagem jurídica escrita preto no branco nos Fatores de Risco: a empresa declara que **"alterou, e pode alterar no futuro, limites de uso, limites de taxa ou capacidades de modelo e produto"**. Para 2027, o plano de US$ 20 dificilmente vai subir na etiqueta — a tendência é encolher até virar degustação paga, empurrando desenvolvedores intensivos para faixas de US$ 100 a US$ 500 ou cobrança pura por token.

---

## Playbook Prático: Como Estancar a Queima de Tokens no Claude Code Hoje

![Sete dicas para economizar tokens: limpar o contexto, desligar MCPs ociosos, preservar o prompt cache, travar os subagentes, cortar a verbosidade, auditar os logs e fugir do plano anual.](../static/img/serie-ia-xharbour/claude-dicas-tokens.svg)

Enquanto não existe uma "Portaria 392" para assinaturas de IA, reclamar no X ou no Reddit não salva sua sprint na quinta-feira. A única defesa imediata é tratar tokens como a gente trata memória RAM e query SQL. Aplicando os sete ajustes abaixo, dá para fazer a mesma cota render de **2x a 3x mais**:

1. **Limpe o contexto entre tarefas (`/clear` + `git worktree`):** Não carregue uma sessão maratona por 80 turnos. Três sessões curtas e focadas (ou separadas por *worktrees*) evitam o acúmulo quadrático onde 98,5% dos tokens são história repetida.
2. **Desligue servidores MCP ociosos (`/mcp`):** Cada MCP conectado sem uso injeta cerca de 18 mil tokens em todo santo turno. Desconecte o que não está usando agora e prefira ferramentas CLI locais diretas sempre que possível.
3. **Blinde o *prompt cache* contra quebras:** Evite trocar de modelo no meio da tarefa, não ligue `/fast` no meio de uma sessão longa e não altere plugins com contexto cheio. Em uso via API ou fora da trava padrão da assinatura, estenda o TTL:
   ```bash
   export CLAUDE_CODE_PROMPT_CACHE_TTL=1h
   ```
4. **Trave subagentes em Sonnet ou Haiku:** Impede que tarefas de leitura pesada ou busca no repositório herdem o Opus ou o Fable da sessão principal. Essa estratégia de isolar leituras volumosas é a mesma destacada pelo ByteByteGo no caso do **Spotify Portal** (dez/2026), que derrubou a injeção no contexto principal de **33.684 para 5.737 tokens (-83%)**:
   ```bash
   export CLAUDE_CODE_SUBAGENT_MODEL=sonnet
   ```
5. **Adote *skills* que cortam verbosidade:** Combine *skills* focadas em concisão como `caveman` (saídas comprimidas sem rodeios) e `ponytail` (soluções mínimas no espírito YAGNI) para reduzir drasticamente os tokens de saída, que pesam muito mais na bilhetagem.
6. **Audite seus logs locais e evite cobrança cruzada:** Acompanhe `/usage`, monitore os arquivos `~/.claude/projects/**/*.jsonl` (usando utilitários como `quotatrace`) e refaça a autenticação caso haja risco de credenciais da Console API estarem drenando créditos extras sem você perceber:
   ```bash
   claude auth logout && claude auth login
   ```
7. **Fuja do plano anual e mantenha um fluxo *multi-harness*:** Nunca amarre 12 meses adiantados em um serviço cujo limite pode mudar unilateralmente amanhã. Mantenha um Plano B já validado na sua máquina — seja Codex CLI, Gemini, modelos via OpenRouter/DeepSeek ou inferência local com Ollama.

---

## Conclusão: o que realmente revolta é pagar o mesmo e levar menos

Pra ser bem sincero, ninguém que vive de desenvolver software espera almoço grátis. A gente sabe que rodar modelo de fronteira custa caro, que servidor não cai do céu e que toda empresa precisa fechar a conta no azul. Quando uma ferramenta entrega produtividade de verdade no dia a dia, o desenvolvedor paga — e paga sem reclamar, mesmo com o dólar pesando forte no nosso bolso aqui no Brasil.

O que tira do sério não é o preço. **É a sensação clara de estar sendo passado para trás.**

É revoltante pagar todo santo mês os mesmos US$ 20, US$ 100 ou US$ 200 — que fácil passam de R$ 550 a R$ 1.500 na fatura — e perceber que o que você comprou simplesmente encolheu dentro da caixa sem ninguém ter a coragem de assumir. Você mantém o mesmo ritmo de trabalho, no mesmo projeto, e de repente a barra semanal trava na terça-feira à tarde. Vai olhar o motivo e descobre um combo feito sob medida para drenar seu limite sem mexer um centavo na vitrine: um *tokenizer* novo fatiando o mesmo texto em até 46% mais tokens, um corte real de 17% na cota semanal embalado com discurso de "aumento permanente" e um plano vendido como "20x" virando "10x" do dia para a noite.

E o pior detalhe nem é o corte em si — é a falta de transparência. No Claude Code, não existe peso líquido. Existe só uma barra opaca de `0%` a `100%` que a empresa calibra do lado do servidor quando bem entende, amparada por uma cláusula de contrato que permite reduzir sua entrega sem aviso. E se um bug do próprio agente torrar metade da sua semana em retrabalho ou *cache miss*, você ainda dá de cara com um bot de suporte dizendo que não há nada a fazer — enquanto o botão de comprar créditos extras continua funcionando perfeitamente na tela.

> *Chamar isso de "ajuste operacional" enquanto o prospecto do IPO mostra 85% de margem bruta é insultar a inteligência de quem paga a assinatura em dia. Se a conta do plano fixo não fecha, tenham hombridade: aumentem o preço na etiqueta ou escrevam quantos tokens cabem no pacote. O que não dá é cobrar por um litro e entregar 600 ml achando que o cliente não vai notar.*

No fim das contas, a reduflação oculta destrói o ativo mais caro que uma ferramenta de desenvolvimento pode ter: **a confiança**. Você para de programar focado no problema do sistema e passa a codar com o olho grudado no medidor, economizando prompt como quem anda de carro na reserva sem saber quantos quilômetros ainda restam no tanque.

A IA virou parte real do meu fluxo de trabalho e não vou deixar de usar por birra. Mas também não vou fingir que é normal pagar o mesmo valor e receber cada vez menos. Enquanto as empresas de IA continuarem tratando assinante fiel como linha de corte de margem, a única postura sensata de quem paga essa conta é parar de depender de uma única caixa-preta, auditar os próprios logs e manter sempre a porta aberta para migrar no dia em que o custo deixar de compensar.

---

## Referências Oficiais e Fontes Primárias Citadas

### Documentação e Comunicados Oficiais da Anthropic

* Documentação oficial do Claude Code: *Costs*, *Pricing*, *Prompt Caching* e *Limites de uso e comprimento* (PT-BR).
* Planos Claude Pro, Max e Ultra (atualização de 30 de outubro de 2026) e documentação do pool compartilhado da linha Fable.
* Postmortem oficial de infraestrutura (17 de setembro de 2025) e Postmortem de bugs de *harness*/cache no Claude Code (23 de abril de 2026).
* Anúncios oficiais: acordo de computação com a SpaceX (6 de maio de 2026), lançamento do Opus 5.5 (22 de setembro de 2026), Fable 5.2 (9 de novembro de 2026), comunicação `@ClaudeDevs` sobre correção de consumo de limites (10 de novembro de 2026) e Opus/Sonnet 5.6 + promoção Holiday 2x (21 de dezembro de 2026).

### SEC, Mercado Financeiro e Concorrentes

* **SEC Form S-1 / S-1A** — Anthropic, PBC (Nasdaq: `ANT`, out–nov 2026, CIK `000162828026067168`).
* Análises de mercado e cobertura do IPO: **Forrester** (novembro de 2026), **SemiAnalysis**, **Forbes**, **CNBC** e **Zed**.
* **OpenAI:** comunicado técnico de `@thsottiaux` (26 de novembro de 2026) sobre ajustes nos modelos Astra e Sol no GPT-6.2; repositório `openai/codex`, issue `#54677`.
* **Google Gemini:** Central de Ajuda oficial em português (`answer/16275805`) sobre variabilidade de limites sem aviso prévio.

### Auditorias no GitHub e Comunidade Técnica

* Repositório `anthropics/claude-code`: issues `#103376`, `#105477`, `#108978`, `#109277`, `#112987`, `#105240`, `#103309`, `#110418`, `#97074` e `#111890`.
* Auditorias independentes: **OpenRouter** (estudo de tokenização pós-Opus 4.7), **Simon Willison** (benchmarks do novo *tokenizer*), **ArkNill** (análise de 35K+ requisições e bugs de cache), **Stella Laurenzo / AMD** (6.852 sessões / 234K tool calls), **AY Automate** (simulação de acúmulo quadrático) e **ByteByteGo** (estudo de caso Spotify Portal, dez/2026).

### Ações Judiciais (EUA — Em Tramitação)

* *Kahn v. Anthropic, PBC*, Tribunal Distrital do Norte da Califórnia (`3:26-cv-05763-AGT`, decisão do juiz Alex G. Tse em 6 de novembro de 2026).
* *In re Claude Service Degradation Litigation*, Tribunal Distrital do Norte da Califórnia (`3:26-cv-07699-RFL`, juíza Rita F. Lin, consolidado em 14 de setembro de 2026).

### Estudos Acadêmicos, Legislação e Vídeo de Referência

* Bai et al. (2026), *"How Do AI Agents Spend Your Money?"* (`arXiv:2604.22750`).
* Hoque et al. (NeurIPS 2026), auditoria de tokens ocultos de raciocínio (`arXiv:2605.30040`).
* USTC — PTIA Audit (2026), verificação de inflação de tokens em APIs comerciais (`arXiv:2609.20370`).
* Artola Velasco et al. (ICML 2026) e Câmara (2026, `arXiv:2611.13441`), sobre penalidade de tokenização em idiomas não ingleses (incluindo PT-BR).
* **Brasil — Portaria MJSP nº 392/2021** (DOU 30/09/2021), sobre obrigatoriedade de informação clara em redução quantitativa de produtos.
* Vídeo base da discussão: [Mano Deyvin — YouTube (`EA2FNqWaDHM`)](https://www.youtube.com/watch?v=EA2FNqWaDHM).