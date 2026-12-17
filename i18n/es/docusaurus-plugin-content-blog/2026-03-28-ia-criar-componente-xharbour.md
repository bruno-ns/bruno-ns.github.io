---
slug: utilizei-ia-para-criar-um-componente-em-uma-linguagem-de-programação-desconhecida
title: "Usé IA para crear un componente en un lenguaje de programación \"desconocido\""
authors: bruno-silva
tags: [ia, harbour]
---

¿Puede realmente la IA programar de forma autónoma en un lenguaje "desconocido" con poca documentación? 🤔

{/* truncate */}

**Si quieres saltarte la historia e ir directamente a la práctica, ve a la sección: [Insights antes de hablar con IA](#insights-antes-de-falar-com-a-ia).**

Aunque mi base de programación es Java —tanto en la universidad como en lo profesional— en 2020 recibí el desafío de desarrollar en xHarbour (o Harbor).

Nunca había oído hablar de este idioma hasta entonces. Por supuesto, busqué en Internet y me di cuenta de que no se desviaba de la realidad de un lenguaje de programación estándar. Está orientado a objetos y tiene una estructura y sintaxis común, con su tradicional "IF y ELSE". Hablé con mi contratista, acepté el compromiso y comencé mi viaje de programación en xHarbour.

## El idioma desconocido (xHarbour) {/* #a-linguagem-desconhecida-xharbour */}

Es un lenguaje con poco contenido disponible en internet, pero lo que existe es bueno y ayuda mucho. Hice lo que todo desarrollador hace (o debería hacer) cuando aprende un nuevo idioma: leo la documentación oficial. Empecé a mirar funciones nativas, sintaxis, cómo construir una clase y comencé a entender todo. Paralelamente, comencé a programar en la empresa, preguntando a muchos de mis compañeros de trabajo que ya conocían la tecnología, ¡e hice muchas preguntas!

> *Observo que lo llamé lenguaje "desconocido" en el título porque no suele aparecer en los resultados principales de encuestas como [Stack Overflow Developer Survey](https://survey.stackoverflow.co).*

A pesar del poco contenido en línea, aprendí fácilmente. Confieso que me sorprendió lo que puede hacer el lenguaje. No se queda atrás de muchos idiomas modernos. Analicé el código fuente nativo y los ejemplos adjuntos, profundizando en cada nueva demanda.

Una de las cosas que teníamos era una biblioteca de gráficos (GUI) con varios componentes, de los cuales también tenía acceso al código fuente. Me di cuenta de que podía crear componentes específicos para el proyecto que asumí, con el objetivo de reducir la necesidad de codificación repetitiva u optimizar las pantallas existentes. Terminé no haciendo esto en ese momento debido al volumen de demandas urgentes y la falta de tiempo.

## La era de la inteligencia artificial {/* #a-era-da-inteligência-artificial */}

Actualmente (escribo esto en 2026), estamos en una carrera de Inteligencia Artificial. Todo empezó a cobrar fuerza entre 2022 y 2023, con novedades importantes. He estado probando diferentes IA, modelos y contextos. Me di cuenta que me ayudaron mucho, pero cuando llegó el momento de **desarrollar proyectos reales**, el resultado no fue el que esperaba.

Me refiero a desarrollar un proyecto de tamaño mediano: rutas, reglas comerciales complejas, validación de datos, autenticación de dos factores, arquitectura, pruebas unitarias, CI/CD, etc. A principios del semestre de 2025, intenté crear un proyecto en Java con la ayuda de IA. Hice un boceto en Markdown sobre el objetivo, arquitectura y capas. Envié *indicaciones* y generó una lista de tareas ("Tareas pendientes"). Refiné esta lista y le pedí a la IA que la hiciera parte por parte.

La premisa era: antes de realizar el *compromiso*, la IA necesitaba realizar pruebas realizando la *compilación*. Luego, lo probé manualmente para evitar falsos positivos y leí **cada línea** de código generado. Nada, absolutamente nada, de lo que escribiera la IA dejé de leer, miré cada código que generaba.

En las primeras tareas todo fue fluido. Pero llegó un momento en el que la IA empezó a cometer errores. Hubo momentos en los que deshacía todo, señalaba el error, daba nuevas instrucciones y pedía rehacerlo. Hasta que todo salió mal: entró en un bucle que parecía interminable. Se equivocaba con la codificación, la *compilación* se rompía, ella misma leía el error e intentaba solucionarlo, pero solo empeoraba. Comenzó a "alucinar" y se salió completamente del alcance.

### Mi decepción {/* #minha-decepção */}

Llegó al punto en que la IA eliminó una regla comercial completa solo para que el error desapareciera en la *compilación*. Eso, para mí, fue el final. Ya había pasado casi todo mi fin de semana, por no hablar de todo mi fin de semana, para no tener algo consistente.

> *Debo resaltar que los conceptos básicos de un proyecto la IA los entregó a la perfección: inicio de sesión, rutas, repositorios, configuraciones de Git y bibliotecas. Entre otras cosas que tiene todo inicio de un proyecto.*

Me sentí decepcionado y cansado con lo que se generó. La lección fue: la IA era útil para muchas cosas, pero no para desarrollar un proyecto de tamaño mediano de principio a fin. Y lo que quería hacer no era tan complejo.

## Aparición de una nueva oportunidad {/* #surgimento-de-uma-nova-chance */}

Hemos llegado al 2026. Ha pasado mucha agua bajo el puente: desarrollos de herramientas, mejoras de contexto, etc. Un día, leyendo el blog de un desarrollador y emprendedor que tenía exactamente el mismo problema que yo, me encontré con el artículo: [De Cero a la Postproducción en 1 Semana - Cómo utilizar la IA en Proyectos Reales](https://akitaonrails.com/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/).

Según los informes, la IA finalmente había alcanzado un nivel mucho más alto. Dada esta nueva perspectiva, decidí ponerlo a prueba: haré que la IA cree un componente visual complejo en xHarbour, heredando clases GUI de una biblioteca existente. Veamos si ella puede manejarlo.

## Insights antes de hablar con la IA {/* #insights-antes-de-falar-com-a-ia */}

Al leer la publicación antes mencionada, identifiqué algo que ya hacía de manera instintiva, pero que no le dejé claro a la IA: el uso de la metodología **Programación Extrema (XP) y Programación por Parejas**. Como dice el artículo: *"Un generador de código recibe una especificación y devuelve un resultado. Un par de conversaciones de programación en pareja".*

Le dejé claro a la IA que usaríamos XP. Yo sería el **Navegante Senior** (estableciendo la dirección, cuestionando las decisiones, corrigiendo la ruta) y la IA sería el **Piloto** (escribiendo el código, probando y presentando soluciones).

*(Confesión: no he aplicado pruebas ni CI cubiertas en XP en este momento. Lo hice deliberadamente por una buena razón, ¡no me juzguen!)*

La *idea* de oro fue la siguiente: utilizar una metodología clara, tratar a la IA como a un aprendiz y tomar el control direccional.

## Haciendo un estudio de IA {/* #fazendo-a-ia-estudar */}

Comencé creando un archivo llamado `IDEA.md`. Allí escribí que usaríamos Extreme Programming, nuestros roles, el objetivo del proyecto, el lenguaje y la estructura de carpetas.

Dado que xHarbour tiene poca base de conocimiento público, hice que la IA "estudiara" el idioma. Dirigí la lectura a una carpeta específica que contiene una biblioteca con código orientado a objetos bien estructurado en xHarbour, además de su documentación. En el mensaje, pedí analizar en profundidad cada archivo y herencia de clases.

La IA lo leyó a tiempo, no demasiado rápido pero tampoco tardó una hora en leer toda la carpeta.

Después de leer, ejecuté un comando de la herramienta AI (`/init`). Básicamente, esto crea un archivo llamado `AGENTS.md`, que funciona como manual de instrucciones y reglas para que la IA no se pierda durante las sesiones. (Muchas IA utilizan esta mecánica de instrucción a nivel de proyecto, operando directamente desde la terminal de Linux en la carpeta raíz).

> Nota: Estaba usando AI en una terminal Linux. Muchas IA para desarrollo tienen este tipo de interacción en la que usas el terminal para hablar directamente con la IA y esta tiene acceso a la carpeta en la que te encuentras en el terminal (siempre que autorices la lectura de la carpeta).

La IA procesó la biblioteca y creó pautas de codificación, sintaxis, sugerencias de mejora y estándares de comentarios. Esto generó archivos Markdown de 6 reglas, a las que se hace referencia en `AGENTS.md`.

```text
Estrutura gerada pela IA para entender o contexto do projeto:
.iacode/
├── .gitignore
├── commit-flow.md
├── component-flow.md
├── estudo.md
└── rules/
    ├── comentarios.md
    ├── library.md
    ├── melhorias.md
    └── sintaxe.md
```

| Nota: El nombre de la carpeta `.iacode` es ficticio. Decidí asegurarme de que quienes leen este material no se queden estancados ni migren a una IA específica, sino que busquen averiguar si su IA tiene las mismas características que se informan aquí. El archivo `.gitignore` fue creado por la propia IA.

## Componente {/* #componente */}

Finalmente comencé a desarrollar el primer componente en xHarbour: una entrada personalizada para entrada de datos, como cualquier `<input>` de la vida. Describí la clase principal de la que heredar, el nombre del archivo, la necesidad de un archivo `.ch` para constantes (DEFINE en Harbor) y la creación de pseudofunciones. También pedí una implementación nativa de validación CPF/CNPJ (con mensajes y cambio de color de fondo en caso de error), validación que considero básica para este tipo de componentes.


Por supuesto, aquí estoy resumiendo en gran medida el mensaje enviado a IA, ya que constaba de varias líneas. Pasé unos buenos 30 minutos elaborando este mensaje detallado y unos minutos más preparando café.

Envié las instrucciones y comenzó la "magia". La IA creó una lista de tareas pendientes en la terminal y la ejecutó. En la primera revisión del código generado, noté la falta de inicialización de algunas variables de la clase heredada, atributos duplicados y el uso de constantes no declaradas en el archivo `.ch`.

Informé los detalles a la IA. Indiqué que la función de validación CPF/CNPJ podría simplificarse y extraerse a un archivo `.prg` dedicado.

> Pido disculpas por no publicar las indicaciones utilizadas aquí, ya que no esperaba que la IA hiciera lo que quería tan bien, ya que después de todo ya tuve un problema porque no hacía correctamente lo que pedí, por lo que no tenía buenas expectativas.
>Pero cómo la IA cumplió lo que yo quería me hizo muy feliz y decidí escribir y reportar un poco sobre ello.

### Probando el componente {/* #testando-o-componente */}

Después de mucho tiempo y algunas interacciones más con la IA, finalmente probé el componente creando una instancia a través de `REDEFINE` en un _Dialog_. ¿Y adivina qué? No funcionó, generó un error, jajaja. 

Ya esperaba un error. Pero para mi deleite fue algo muy simple, fue la falta de declaración de una constante que provenía de la clase padre. Todo lo que tuve que hacer fue crear la constante en el archivo `.ch` y listo, curiosamente **funcionó perfectamente**, validó el CPF y CNPJ que ingresé, mostró mensajes y cambió el color de fondo según lo solicitado. 

Me quedé muy sorprendido y feliz al mismo tiempo de poder hacer que la IA escribiera todo el código mientras yo era el copiloto instruyéndolo. **Sí, no escribí ningún código, solo indicaciones y revisiones.**

> Hubo algunos detalles muy superficiales que no mencioné aquí y que pensé que no eran necesarios para intentar ser más directo en lo que hice. Pero traté de informar cada detalle aquí.

## Mi impresión {/* #minha-impressão */}

Tratando de analizarlo desde un ángulo fuera de lo común puedo decir: si no hubiera profundizado en el idioma de forma nativa, no sabría cómo dirigir la IA. Hacer un componente requiere estructura, comportamiento y métodos. Aunque programar un componente no es tan sencillo. Por tanto, comprender el idioma en profundidad sigue siendo fundamental.

También es fundamental conocer la herramienta de IA y leer su documentación. Sin él, no sabría la ruta, los comandos de terminal disponibles y el mejor modelo para elegir.

Sigo el lema de que soy un **eterno aprendiz**: *"Enseña al justo, y aumentará en conocimiento"* (Proverbios 9:9b). Continuaré explorando la IA para que genere más valor con menos fricción.

--- 

## Fluye para hacer la vida más fácil {/* #fluxo-para-facilitar-a-vida */}

De toda la interacción, tuve la idea de crear un flujo para crear nuevos componentes para que la IA no cometiera los mismos errores. Después de todo, el flujo y los comandos son una de las herramientas integradas en la IA que estaba usando. (Observo que esto no es exclusivo, pero muchas otras IA para desarrolladores utilizan esta misma función) 
Y terminé creando un archivo llamado `.iacode/component-flow.md`.

En la misma línea, creé un flujo y un comando para confirmar, para acelerar mi proceso de confirmación, especialmente la parte de describir lo que se hizo, la parte más "aburrida" y que consume más tiempo. Generé el archivo `.iacode/commit-flow.md`

Ahora solo necesito enviar el comando `/component` o `/commit` y la IA iniciará su propio flujo para cada una de las solicitudes.

## Próximos pasos {/* #próximos-passos */}

Continuaré evolucionando este componente agregando búsqueda y validación de códigos postales, validación de teléfonos, activación de eventos y otras necesidades diarias en xHarbour. El objetivo es facilitar el trabajo no sólo a mí, sino a todo el equipo.

## Datos del proyecto {/* #dados-do-projeto */}

Me tomó alrededor de 11 horas (dos noches de trabajo) terminar todo. El esfuerzo resultó en 7 confirmaciones distintas (3 funciones, 1 tarea, 1 corrección y 2 documentos).

### Componente generado {/* #componente-gerado */}

| Archivo | Líneas | Tipo |
| ----------------------- | --------- | --------------- |
| `componente.prg` | 595 | xHarbour (.prg) |
| `componente.ch` | 158 | Incluir (.ch) |
| `valida.prg` | 442 | Funciones (.prg) |
| **Subtotal del componente** | **1,195** | **Código** |

### Archivos de contexto de IA {/* #arquivos-de-contexto-da-ia */}
| Archivo | Líneas | Tipo |
| -------------------- | --------- | --------------------- |
| `commit-flow.md` | 287 | Documentación de flujo |
| `component-flow.md` | 221 | Documentación de flujo |
| `estudo.md` | 79 | Estudio |
| `AGENTS.md` | 601 | Manual del agente |
| `rules/*.md` | 934 | Reglas |
| **Subtotal .aicode** | **2,122** | **Documentación** |

### Flujo utilizado {/* #fluxo-utilizado */}

Mira que es una imagen muy resumida pero para quienes lean la publicación podrán entender la imagen.

![Diagrama de flujo técnico detallado, con texto en portugués brasileño, que ilustra un proceso de desarrollo de software que combina la metodología de Programación Extrema (XP) con inteligencia artificial. El diagrama está organizado de arriba a abajo y de izquierda a derecha, con flechas que conectan las secciones.](/img/2026-03-28-ia-criar-componente-xharbour_fluxo_trabalho_pair_programming_com_ia.png)