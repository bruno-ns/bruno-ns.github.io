---
slug: prompt-engineering-para-codigo-como-escrever-instrucoes-que-a-ia-entende
title: "Ingeniería rápida para código: cómo escribir instrucciones que la IA entienda"
authors: bruno-silva
tags: [ia, opencode, prompt-engineering, segurança, python, fastapi]
---

En el primer artículo de esta serie conté cómo el `AGENTS.md` de 773 líneas fue el manual que enseñó a la IA a pensar. Ahora voy a abrir la caja negra de indicaciones: cómo estructuré las instrucciones, qué funcionó, qué no funcionó y por qué "ser específico, dar ejemplos y definir lo que NO hacer" no es un eslogan: es la diferencia entre una IA que cumple y una IA que alucina.

{/* truncate */}

**Si quieres saltarte la historia e ir directamente a la parte útil, ve a la sección: [Qué funcionó y qué no](#o-que-funcionava-e-o-que-não-funcionava).**

## El comienzo: indicaciones vagas generan código vago {/* #o-começo-prompts-vagos-geram-código-vago */}

Cuando inicié ProbLab en código abierto, mi primer impulso fue pedir cosas de forma genérica. Venía de una mala experiencia en 2025, donde la IA había eliminado una regla comercial completa solo para que la compilación dejara de fallar. Esta vez quería hacerlo bien.

El problema es saber qué pedir en el mensaje. Veo una gran cantidad de contenido producido en las redes sociales de manera genérica, incluso en anuncios patrocinados de IA, que mostraban que todo lo que necesitabas era una simple instrucción y eso era todo: "La IA pensaría en todo lo que tú no hubieras pensado". Pero la realidad de la codificación de vibraciones no es así.

Aparecieron varias noticias sobre fallas de aplicaciones, fugas de datos y vulnerabilidades explotadas, todo en aplicaciones creadas por IA en la tendencia _vibe coding_, que entraron en producción sin el cuidado necesario.

Aquí viene un punto importante para cualquier persona con experiencia en desarrollo de software: saber lo que debe tener una aplicación para no sólo funcionar como se espera, sino también para no permitir que otros desarrolladores rompan su funcionamiento -con la aplicación adecuada de pruebas- y, lo más importante, no abrir agujeros de seguridad, algo esencial hoy en día.

## Especificidad en el mensaje (desde el primero) {/* #especificidade-no-prompt-desde-o-primeiro */}

El mejor camino que tomé fue pasar mucho tiempo en un archivo llamado `IDEA.md`, donde comencé a concentrar allí todo lo relacionado con el proyecto: objetivo, tecnologías, lenguaje, estructura, base de datos y mucho más. Realmente escribí muchos detalles dentro de este archivo, ya que sería el primer mensaje que enviaría a la IA para crear el proyecto.

Cuando tengas experiencia con aplicaciones (especialmente backend), insertarás en el aviso la mayor cantidad de detalles posibles que no pueden faltar en el proyecto, incluso el estándar de base de datos que te gusta utilizar, la forma de comunicarte con el banco, colas en lugares estratégicos, etc.

Un ejemplo práctico es la cantidad de detalles que debe tener un punto final para funcionar con las mejores prácticas de desarrollo posibles. Para un punto final, debe especificar en el mensaje:

- Implementar el punto final de autenticación según el estándar AGENTS.md async-first.
- Utilice AsyncSession y select() de SQLAlchemy 2.0 (nunca session.query())
- JWT RSA (RS256) con token de actualización rotativo y lista negra revocada
- Contraseña con bcrypt
- Limitación de velocidad por IP (SlowAPI) según límite de velocidad
- Pruebas de seguridad equivalentes
- Validación Pydantic en todas las entradas.
- No te comprometas sin mi autorización

La IA entregó un punto final mucho mejor. ¿Por qué? Debido a que no solo di la instrucción, **di el "mapa"**: el patrón (asincrónico primero), la regla (select() en lugar de session.query()), el mecanismo (JWT RSA, bcrypt), la protección (limitación de velocidad), la prueba (test_security.py) y el límite (no confirmar sin autorización).

## Las reglas en la carpeta .agents: aprendizaje que persiste {/* #as-regras-na-pasta-agents-aprendizado-que-persiste */}

Rápidamente me di cuenta de que repetir todo lo indicado en cada sesión era inviable. Era agotador, propenso al olvido y, lo más importante, **no acumulaba conocimientos**. Fue entonces cuando organicé las reglas y los agentes dentro de la carpeta `.agents`, el "cerebro" del proyecto.

```text
Estrutura real do .agents do projeto:
.agents/
├── agent/
│   ├── security-auditor.md      # Auditor de cibersegurança (eu usava sempre)
│   └── doc-write.md             # Escritor de documentação técnica
├── skills/
│   ├── plan/SKILL.md            # Habilidade de planejamento de projetos
│   └── senior-dev/SKILL.md      # Habilidade de desenvolvimento sênior
├── rules/
│   ├── modelagem-dados-postgresql.md   # Padrões obrigatórios de domínios/auditoria
│   ├── plan-structure.md               # Estrutura de arquivos de plano
│   └── plan-quality.md                 # Qualidade de planejamento
└── workflow/
    └── atomic-commit/WORKFLOW.md       # Protocolo de commit atômico
```

Cada archivo allí era, en efecto, un **mensaje cuidadosamente construido** que no necesitaba reescribir. El sistema de habilidades, reglas y agentes me permitió invocar comportamientos especializados con órdenes breves.

### El agente security-auditor.md: el guardián recurrente {/* #o-agente-security-auditormd-o-guardião-recorrente */}

Uno de los agentes que utilicé periódicamente fue **`security-auditor.md`**. No era un mensaje suelto: era un subagente completo, con `temperature: 0.0` (creatividad cero, precisión máxima), `mode: subagent` y permisos explícitos:

```yaml
---
description: Auditor de Cyber Segurança especializado em análise estática...
mode: subagent
temperature: 0.0
color: red
permission:
    read: allow
    write: allow
    grep: allow
    glob: allow
    question: allow
    task: allow
---
```

Lo que hizo especial a este agente fue su **pensamiento amenazador**. No audita pasivamente; piensa como un delantero. El propio archivo definió los vectores que debería buscar en cada revisión:

- **IDOR** (Referencia directa a objetos inseguros)
- **Condición de carrera** (en transacciones financieras, por ejemplo: ganancia infinita mediante reembolso)
- **Inyección SQL**, **XSS**, **SSRF**, **CSRF**
- **Enumeración de usuarios**
- **Fuga de token/segmento**
- **Sin límite de tarifa**
- **Exposición de datos sensibles** en registros o errores

Invoqué al auditor con comandos directos en código abierto. Cuando quise una verificación completa del módulo recién creado utilicé:

```
> @security-auditor Auditar o módulo de checkout e cart_service.py.
> Foco em: race condition, validação de propriedade de itens e exposição de segredos.
```

Y cuando quise forzar un análisis detallado de todo el proyecto, todo lo que necesitó fue un comando:

```
> @security-auditor analise todo o projeto para encontrar as falhas de segurança.
```

El agente actúa como analista o hacker (según las instrucciones del comando). Este análisis forzó desde una perspectiva que yo, como programador que no soy Python, no tenía naturalmente. Analizó el código, identificó la vulnerabilidad, **mostró en pantalla lo que se debía corregir**, presentó cómo se podía solucionar, explicó por qué la nueva versión era más segura, aplicó la solución y escribió una prueba que intentaba explotar la falla. Todo lo que tenía que hacer era autorizar la corrección.

> Prefiero ver primero las sugerencias de corrección de la IA antes de aplicarlas, esto lo hice para ver si realmente la solución era plausible para la vulnerabilidad en cuestión - donde algunas ya las conocía - porque en ocasiones la IA sugirió soluciones que no fueron efectivas, como el tema del control del token donde había un endpoint fuera de la cobertura de autenticación y la IA sugirió agregar que la ruta continuara sin validar el token.

El resultado de estas auditorías está en los compromisos del proyecto:

```text
fix(security): auditoria - blacklist persistente, rate limit, timeout, CSP
fix(security): corrigir 6 vulnerabilidades críticas para produção
feat(security): implementar 4 camadas de segurança no painel admin
test(security): adicionar 18 testes para as 4 camadas de segurança admin
```

> *Lo más impresionante para mí: estas vulnerabilidades críticas fueron encontradas y solucionadas por una IA dentro de mi proyecto, utilizando un agente que escribí yo mismo. No tendría idea de dónde buscar. El agente lo sabía, porque la indicación le enseñó a mirar.*

### Las reglas: modelado de datos PostgreSQL {/* #as-regras-modelagem-de-dados-postgresql */}

Además de los agentes, el `rules` aseguró que **cada** generación siguiera estándares obligatorios, sin que yo tuviera que recordárselo a la IA. La regla `modelagem-dados-postgresql.md` fue un ejemplo perfecto. Ella dijo sin rodeos:

```markdown
## Diretrizes Obrigatórias de Implementação

### 1. Uso de Domínios (Domains)
- **PROIBIDO**: Utilizar tipos primitivos diretamente para campos padronizados
- **OBRIGATÓRIO**: Utilizar sempre os domínios previamente definidos...
- Exemplo correto: `criado_em public.dm_criado_em NOT NULL`
- Exemplo proibido: `criado_em TIMESTAMPTZ NOT NULL`
```

Observe la estructura: es exactamente lo que aprendí a hacer en las indicaciones:

1. **Regla explícita** (la predeterminada)
2. **Qué está PROHIBIDO** (lo negativo, para que la IA no se equivoque)
3. **Qué es OBLIGATORIO** (positivo)
4. **Ejemplo correcto** (qué seguir)
5. **Ejemplo prohibido** (qué evitar)

Esta estructura de "ejemplo correcto + ejemplo incorrecto" fue el formato más eficaz que encontré. La IA comprende mejor una regla cuando ve ambas caras de la moneda.

## Ejemplos de comandos en código abierto {/* #exemplos-de-comandos-no-opencode */}

Como todo el desarrollo, al menos la mayor parte, ocurrió en la terminal de código abierto, los comandos eran mi vocabulario. Compartiré algunos que he usado a lo largo de los meses, organizados por tipo de intención.

### Implementación de una funcionalidad {/* #implementação-de-uma-funcionalidade */}

```
> Seguir o padrão do módulo simulador no AGENTS.md.
> - Geração assíncrona em lotes via worker (registro na tabela pl_processamento_controle)
> - Verificação de raridade e histórico
> - Combinações ordenadas e sem repetições
> - Use com for_update() onde houver leitura antes de escrita
> - Gerar testes de integração (pytest) para o novo serviço
```

### Revisar y corregir un error {/* #revisão-e-correção-de-um-bug */}

```
> Corrigir o erro "Cannot read properties of null (reading 'save')" no dashboard admin.
> Causa provável: Chart.js dentro de <template x-if> do Alpine.js.
> Aplicar a regra obrigatória do AGENTS.md: animation: false nos charts.
> Canvas deve ficar dentro de <template x-if="!loading && data">.
> Criar chart com try/catch e verificar canvas.isConnected antes de instanciar.
```

### Auditoría de seguridad utilizando el agente {/* #auditoria-de-segurança-usando-o-agente */}

```
> @security-auditor Auditoria completa do fluxo de carrinho e pagamento.
> Atenção a: race condition em pedidos (carrinho → pedido), IDOR em itens,
> vazamento de segredos em logs e validação de propriedade de análises.
```

Un detalle que vale la pena señalar: incluso cuando un comando incluye un error tipográfico o de jerga, sobrevive un mensaje bien contextualizado: el agente comprende la intención a través del contexto. La especificidad y el contexto son la base.

### Confirmación atómica a través del flujo de trabajo {/* #commit-atômico-via-workflow */}

```
> /commit
```

Este simple comando activó el flujo de trabajo `atomic-commit`, que preguntó sobre los tickets, analizó los cambios con `git status` y `git diff --cached`, determinó el tipo (`feat`, `fix`, `docs`, etc.), generó el mensaje después de las confirmaciones convencionales y solicitó confirmación con `[C]onfirmar [E]ditar [A]bortar`. Nunca usé `git add .` (PROHIBIDO en la regla): agregué archivos individualmente.

### Generación de documentación {/* #geração-de-documentação */}

```
> @doc-write type=development mode=create output=docs/DEVELOPMENT.md
```

El agente `doc-write` exploró el código real (nunca inventó caminos: regla crítica), recopiló datos y escribió el documento con la plantilla correcta y el marcador `<!-- generated-by: doc-write -->`.

## Qué funcionó y qué no funcionó {/* #o-que-funcionava-e-o-que-não-funcionava */}

Después de 4 meses y 230 confirmaciones, puedo separar claramente qué valió la pena y qué fue una pérdida de tiempo.

### Lo que no funcionó {/* #o-que-não-funcionava */}

1. **Mensajes vagos**: preguntar "crear un módulo" sin contexto generó código genérico e inseguro. Cuesta más tiempo de revisión que escribir un buen mensaje.
2. **Un mensaje gigante para todas las tareas**: Dar un mensaje enorme que cubra todo el proyecto diluyó el enfoque. La IA se perdió en el medio y aplicó las reglas de manera inconsistente.
3. **Confiar en suposiciones**: pedir un estándar y no citar la regla en AGENTS.md hizo que la IA "olvidara" las convenciones en la práctica. La IA necesita que la apuntes en el contexto correcto.
4. **Ignora los aspectos negativos**: cuando dije "usa x", la IA a menudo hacía "x" E "y" que yo no quería. Definir qué NO hacer redujo drásticamente estas desviaciones.

### Lo que funcionó {/* #o-que-funcionava */}

1. **Especificidad con referencia a AGENTS.md**: señalar exactamente qué sección/seguimiento del manual transformó una solicitud genérica en una tarea bien definida.

2. **Ejemplos correctos + ejemplos prohibidos**: el formato más eficaz. La IA comprende el patrón al ver ambos lados.

3. **Reglas persistentes en .agents**: `rules` y `agents` transformaron mi conocimiento en comportamiento automatizado. El `security-auditor.md` fue el mejor ejemplo: no tuve que decirle a la IA qué buscar en cada auditoría; el agente ya lo sabía.

4. **Disparadores breves con intención clara**: comandos como `/commit`, `Auto-Ataque` y `@security-auditor` desencadenaron comportamientos completos y probados. Menos mecanografía, más coherencia.

5. **Delegar la verificación a un agente especializado**: auditar la seguridad, escribir documentos o revisar el código con agentes especializados produjo mejores resultados que pedirle a la misma IA "general" que lo hiciera todo.

## El patrón que funciona: ejemplo + negativo + borde {/* #o-padrão-que-funciona-exemplo--negativa--fronteira */}

Si tuviera que resumir todo en un solo patrón de aviso, se vería así:

```
[Cenário: o que/quem — arquivo, módulo, agente]
[Regra: o padrão a seguir — cite a seção do AGENTS.md ou rule]
[Exemplo correto: o que esperar]
[PROIBIDO: o que NÃO fazer]
[Teste: como validar — qual teste rodar]
[Fronteira: onde parar — ex.: não commitar]
```

Cuando seguí esta estructura, la IA CASI siempre acertó a la primera o con ajustes mínimos. De vez en cuando aparecían sorpresas desagradables.

## Conclusión {/* #conclusão */}

La ingeniería rápida aquí no se trataba de "decir cosas agradables a la IA". Se trataba de **transferir intención y conocimiento con precisión**. Cuanto más pudiera empaquetar el conocimiento de mi dominio (arquitectura, seguridad, estándares) en instrucciones claras + reglas persistentes, más autonomía podría tener la IA con calidad.

El `security-auditor.md` es el caso que más me recuerda. Un agente que escribí, con `temperature: 0.0`, me ayudó a encontrar y corregir vulnerabilidades críticas en un proyecto Python, un lenguaje que no domino. No fue magia. Fue un mensaje bien construido que le enseñó a la IA a pensar como un auditor de seguridad.

Y ese es exactamente el objetivo de la serie: **no se trata de que la IA reemplace al programador, se trata de que el programador aprenda a instruir a la IA con la claridad que exige.**

---
