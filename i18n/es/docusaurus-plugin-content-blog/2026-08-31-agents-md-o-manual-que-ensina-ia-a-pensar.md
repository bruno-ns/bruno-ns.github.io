---
slug: agents-md-o-manual-que-ensina-ia-a-pensar
title: "AGENTS.md: El manual que enseña a la IA cómo pensar en tu proyecto"
authors: bruno-silva
tags: [ia, agents-md, kilo-ai, opencode, python, fastapi]
---

Construí un proyecto de tamaño mediano en Python, un lenguaje que nunca programé profesionalmente, sin escribir una sola línea de código. Sólo utilicé modelos de IA gratuitos. ¿Y el secreto? (como parece) Un archivo de 773 líneas llamado `AGENTS.md`.

{/*truncate*/}

**Si quieres saltarte la historia e ir directamente a practicar, ve a la sección: [Qué es AGENTS.md](#o-que-é-o-agentsmd).**

## El contexto: un desarrollador de Java que intenta programar en Python {/* #o-contexto-um-desenvolvedor-java-tentando-programar-em-python */}

Aunque actualmente no me dedico directamente a lo profesional, mi base de aprendizaje es Java. ¿Pitón? Lo sé desde arriba. Nunca he programado profesionalmente en él, no lo tengo como hobby, no conozco los atajos, no me conozco las bibliotecas de memoria. Pero en abril de 2026 decidí probar algo que me había estado molestando desde 2025: **¿estaba finalmente la IA lista para desarrollar proyectos reales?**

Ya lo había probado antes. A principios de 2025, utilicé IA para crear un proyecto en Java, mi propio lenguaje. ¿El resultado? La IA empezó a cometer errores, entró en un bucle infinito, eliminó una regla de negocio completa sólo para que la compilación dejara de fallar. Perdí un fin de semana entero para tener algo inconsistente. Me sentí decepcionado.

Pero en 2026, las herramientas han evolucionado. Leí un artículo de Akita sobre cómo utilizar la IA en proyectos reales y decidí darle otra oportunidad. ¿La diferencia ahora? No iba a programar. La IA programaría. Iba a ser el **Navegante Senior**: estableciendo la dirección, cuestionando las decisiones, corrigiendo la ruta. La IA sería el **piloto**: escribir el código, probar y encontrar soluciones.

> *Nota: Nunca antes había programado en Python. No sé si esto es valentía o locura. Quizás un poco de ambos.*

## La herramienta: de Kilo AI a la IA de código abierto {/* #a-ferramenta-de-kilo-ai-para-opencode-ai */}

Comencé a usar **Kilo AI**, VS Code y una terminal Linux con IA integrada que te permite interactuar directamente con el código. Kilo me ayudó a empezar: pude configurar el proyecto, el famoso comando `/init`, crear la estructura básica y los primeros puntos finales. Funcionó, pero tenía una limitación: los modelos de IA gratuitos disponibles no ofrecían la calidad que necesitaba para un proyecto de tamaño mediano. Y también tenía muchas ganas de probar nuevas herramientas diferentes a Claude Code y preferiblemente con modelos gratuitos con muchos tokens diarios para usar.

> Busqué modelos gratuitos no solo por curiosidad sino también para ver la calidad y los famosos costos que actualmente, al momento de escribir este artículo, están consumiendo a niveles altos.

Fue entonces cuando descubrí **AI de código abierto**: una herramienta de terminal que se ejecuta en Linux y te permite hablar directamente con la IA, que tiene acceso completo a la carpeta del proyecto. ¿El gran balcón? Funciona con **plantillas 100% gratuitas**. Sin suscripción, sin tarjeta de crédito, (casi) sin límite de tokens. Estaba usando código abierto con plantillas como *Ling 3.0 Flash Fin Free*, *Nemotron 3 Ultra Free*, *MiMo V2.5 Free* y *Big Pickle*, para construir todo el proyecto.

> *Para aquellos que quieran saber más, el código abierto está disponible en [opencode.ai](https://opencode.ai). Es una herramienta de código abierto que se ejecuta en el terminal y se conecta a varios proveedores de modelos.*

La transición fue natural. Opencode me dio acceso a la terminal, lectura de archivos, ejecución de comandos: todo lo que necesitaba para controlar el flujo de desarrollo. Y lo mejor: no pagué nada.

## ¿Qué es AGENTES.md? {/* #o-que-é-o-agentsmd */}

Volviendo a la pregunta del título: ¿qué es este archivo que “enseña a pensar a la IA”?

`AGENTS.md` es un archivo Markdown ubicado en la raíz del proyecto. Funciona como un **manual de instrucciones y reglas** para la IA. Cada vez que se inicia una nueva sesión, la IA lee este archivo y comienza a comprender el contexto del proyecto: arquitectura, convenciones, comandos, decisiones de diseño, lo que puede y no puede hacer.

En mi proyecto, `AGENTS.md` tiene **773 líneas**. No es un LÉAME. No es documentación para humanos. Es un documento escrito **para que la IA lo interprete y lo siga**. Contiene:

- Arquitectura completa del sistema.
- Estándares del código que deben seguirse
- Comandos disponibles (pruebas, pelusa, compilación)
- Normas de seguridad obligatorias.
- Convenciones de nomenclatura
- Lo que nunca se debe hacer (como cometer sin autorización)
- Estructura de carpetas y responsabilidades para cada módulo.

```text
Estrutura simplificada do que o AGENTS.md cobre:
├── 🚀 Comandos Essenciais (setup, testes, lint)
├── 🏗️ Arquitetura e Convenções (padrão async-first)
├── ⚙️ Características Técnicas (banco, auth, carrinho)
├── 📝 Arquivos que NÃO devem ser commitados
├── 🔧 Dicas de Desenvolvimento (10 regras práticas)
├── 📋 Mudanças Implementadas e Pendências
├── 🔒 Requisitos de Desenvolvimento Seguro
└── 📚 Referências Internas
```

### ¿Por qué 773 líneas? {/* #por-que-773-linhas */}

Porque la IA necesita **contexto explícito**. No hace conjeturas inteligentes... o mejor dicho, las hace, pero a menudo se equivoca. Cuando pedí "crear un punto final de autenticación", la IA podría crearlo con SQLAlchemy sincrónico, o usar `session.query()` en lugar de `select()`, u olvidarse de usar `async def`. Todo mal para el patrón del proyecto.

Cada vez que solucionaba un error como ese, agregaba la regla a `AGENTS.md`. **El archivo creció orgánicamente, error tras error, corrección tras corrección.** Era una especie de "diario de errores" que se convirtió en un manual.

## Cómo funciona AGENTS.md en la práctica {/* #como-o-agentsmd-funciona-na-prática */}

Daré un ejemplo concreto. Al principio, cuando le pedí a la IA que creara un punto final, hizo algo como esto:

```python
# Errado - a IA gerava isso no início
from sqlalchemy.orm import Session

def get_users(db: Session):
    return db.query(User).all()
```

Después de varias correcciones, agregué la sección "Async-First Standard" a `AGENTS.md`:

```python
# Correto - agora a IA sempre gera isso
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

async def get_users(session: AsyncSession):
    result = await session.execute(select(User))
    return result.scalars().all()
```

El cambio no fue sólo sintáctico. Implicaba una **filosofía arquitectónica**: asíncrono primero, SQLAlchemy 2.0, sesiones asíncronas, carga de relaciones explícitas. Todo documentado en `AGENTS.md` con ejemplos de qué hacer y qué **no** hacer.

Otro ejemplo: la IA utilizada para crear migraciones sin `COMMENT ON COLUMN`. La documentación de la columna es importante para el mantenimiento. Agregué la regla:

```markdown
**Comentários em colunas**: Toda coluna nova criada em migrations deve ter 
`COMMENT ON COLUMN` explicando o objetivo, o motivo da criação e o que é 
armazenado.
```

A partir de ese momento, la IA empezó a generar automáticamente migraciones con comentarios.

## Lo que la IA entregó (y lo que hice) {/* #o-que-a-ia-entregou-e-o-que-eu-fiz */}

Seré directo: **No escribí ni una línea de código Python**. Toda la lógica empresarial, puntos finales, modelos, esquemas, pruebas, migraciones: todo fue generado por IA. Mi participación fue:

- Definir la arquitectura en el `AGENTS.md`.
- Crear indicaciones detalladas para cada función
- Revisar el código generado (cada línea)
- Corregir errores y agregar reglas a `AGENTS.md`
- Pruebe manualmente las funciones.
- Tomar decisiones de diseño cuando la IA dudaba
- Revisiones periódicas de seguridad

El proyecto resultó en:

| Métrica | Valor |
| --- | --- |
| Se compromete | 230 |
| Archivos de Python | 119 |
| Líneas de Python | 66.158 |
| Archivos HTML | 55 |
| Líneas HTML | 19.908 |
| Migraciones SQL | 5 |
| Líneas en AGENTES.md | 773 |
| Duración | ~4 meses (abril-agosto de 2026) |

### ¿Qué es el proyecto? {/* #o-que-o-projeto-é */}

Es una completa aplicación web para análisis estadístico. Incluye:

- **API FastAPI** con autenticación JWT RSA
- **Base de datos PostgreSQL** con dominios personalizados y activadores de auditoría
- **Sistema de carrito** con pago vía InfinitePay (Pix y Tarjeta)
- **Trabajador asincrónico** para procesamiento de análisis
- **Panel de administración** con panel, métricas y gestión de usuarios
- **Frontend** con Alpine.js y Jinja2 (cyberpunk minimalista)
- **Pruebas unitarias y E2E** con Dramaturgo
- **Sistema de migración** versionado

Todo esto construido por una IA que controlaba a través de la terminal.

## El secreto: AGENTS.md como memoria a largo plazo {/* #o-segredo-o-agentsmd-como-memória-de-longo-prazo */}

Lo mejor de `AGENTS.md` no es sólo documentar las reglas. Está creando una **memoria persistente** para la IA. Sin él, cada nueva sesión empezaba desde cero. La IA no recordaba decisiones anteriores, patrones establecidos ni errores que ya había cometido.

Con el `AGENTS.md` la IA llega al proyecto y ya sabe:

- "Este proyecto utiliza asíncrono primero, nunca síncrono"
- "Utilice `select()` en lugar de `session.query()`"
- "Los valores monetarios son `Integer` en centavos, nunca `Float`"
- "Utilice `with_for_update()` en cualquier flujo financiero"
- "Nunca confirmes sin la autorización explícita del usuario"
- "El lienzo con Chart.js debe tener `animation: false` para evitar un bucle infinito"

Esta última regla, por cierto, surgió de un error que me costó horas. La IA generó un gráfico Chart.js dentro de un Alpine.js `<template x-if>`. El lienzo se eliminó y se volvió a agregar al DOM, y Chart.js entró en un bucle infinito al intentar llamar a `ctx.save()` en un contexto nulo. Error clásico. Después de resolverlo, agregué la regla a `AGENTS.md` y la IA nunca volvió a cometer ese error.

## Consejos para quienes quieran replicar el modelo. {/* #dicas-para-quem-quiser-replicar-o-modelo */}

Si quieres utilizar la IA para desarrollar proyectos reales, aquí tienes algunos consejos basados en mi experiencia:

1. **Comience con AGENTS.md antes de cualquier código**. Definir arquitectura, estándares y reglas. Cuanto más detallado, mejor.

2. **Trate a la IA como un aprendiz, no como un senior**. Necesita instrucción explícita. No asuma que ella "sabe" qué hacer.

3. **Lea cada línea del código generado**. No importa si hay 100 o 10.000 líneas. Lee todo. Es la única manera de garantizar la calidad.

4. **Errores de documento**. Cuando la IA cometa un error, no lo solucione simplemente: agregue la regla en AGENTS.md. Esto crea una memoria acumulativa.

5. **Utilice una metodología clara**. Utilicé Extreme Programming (XP) con Pair Programming. Yo era el Navegante, la IA era el Piloto. Sin una metodología, se pierde el control.

6. **No tengas prisa**. El proyecto duró 4 meses. No es instantáneo. Pero el resultado es consistente y funcional.

## Conclusión {/* #conclusão */}

El `AGENTS.md` no es mágico. Es un archivo de texto. Pero representa algo poderoso: la capacidad de **transferir conocimiento humano a una IA** de forma estructurada y persistente. Cada línea de este archivo es una decisión que tomé, un error que corregí, un estándar que establecí.

Lo más interesante es que el expediente sigue creciendo. Cada nueva característica trae nuevas reglas, nuevo aprendizaje. Es un documento vivo, que evoluciona junto con el proyecto.

Y lo más importante: **No soy programador de Python**. Nunca fui. Pero con la IA como Piloto y yo como Navegante, logré construir un proyecto de tamaño mediano que funciona, tiene pruebas, tiene seguridad, tiene documentación y tiene una arquitectura que tiene sentido.

La IA no reemplaza al desarrollador. Amplifica lo que ya sabes. Y si no sabes nada sobre el lenguaje, `AGENTS.md` es el puente que conecta tu conocimiento del dominio con el código que genera la IA.

---

## Referencias {/* #referências */}

- Silva, BN (2026). *Utilicé IA para crear un componente en un lenguaje de programación "desconocido"*. BlogBruno. Disponible en: [Usé IA para crear un componente en un lenguaje de programación "desconocido" ](http://localhost:3000/blog/utilizei-ia-para-criar-um-componente-em-uma-linguagem-de-programa%C3%A7%C3%A3o-desconhecida)

- Akita, K. (2026). *De cero a la posproducción en 1 semana: cómo utilizar la IA en proyectos reales*. Crónicas de Akita. Disponible en: [https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/](https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/)

- IA de código abierto. *Herramienta de IA para desarrollo vía terminal*. Disponible en: [https://opencode.ai](https://opencode.ai)

- Kilo IA. *IDE con IA integrada para el desarrollo*. Disponible en: [https://kilo.ai](https://kilo.ai)
