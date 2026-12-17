---
slug: retrospectiva-2026-mentor-ia-mao-na-massa
title: "2026: soy mentor, práctica de IA"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, prompt-engineering]
---

En marzo escribí que la IA había logrado crear **un** componente en xHarbour y me sorprendió. En diciembre miro hacia atrás y veo una biblioteca de componentes, una depuración funcional, una extensión de VS Code con editor de pantalla y un sitio de documentación en cuatro idiomas. Casi no escribí ninguna de estas líneas de código. Pero tampoco podrías haber hecho nada de esto sin mí. Este artículo trata sobre esta división del trabajo. 🧭

{/* truncate */}

**Si desea ir directamente a las lecciones, vaya a la sección: [Lo que aprendí al ser mentor de un IA](#o-que-eu-aprendi-sendo-mentor-de-uma-ia).**

## El año en una línea de tiempo {/* #o-ano-em-uma-linha-do-tempo */}

- **2025**: decepción. La IA entró en un bucle y eliminó una regla comercial para que se aprobara la compilación. Me perdí un fin de semana.
- **Marzo 2026**: la nueva oportunidad. El primer componente de xHarbour, con la IA leyendo una biblioteca para aprender el idioma.
- **Abril a Agosto**: un proyecto completo en Python (que ni siquiera sabía programar) con modelos libres y un `AGENTS.md` de 773 líneas ([aquí conté](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md)).
- **Octubre a diciembre**: regreso a xHarbour, ahora en Claude Code con los modelos Opus, y todo lo que contó esta serie.

## ¿Cuánto costó en tokens? {/* #quanto-custou-em-tokens */}

Aquellos que utilizáis la IA para programar ya lo sabéis: los grandes proyectos requieren mucho tiempo. Hice un estudio aproximado de los registros locales de las sesiones de Claude Code, a partir de noviembre (los registros más antiguos no se guardaron en mi computadora):

![Tres tarjetas: 9,2 mil respuestas de IA entre el 10/11 y el 16/12/2026; 11,7 millones de tokens escritos por IA, incluidos códigos, textos y comandos; 2.800 millones de tokens de contexto releídos, la mayoría en caché.](/img/serie-ia-xharbour/numeros-da-ia.svg)

La aterradora cifra es de 2.800 millones, pero es necesario entenderla: con cada respuesta, la IA relee el contexto de la conversación (las reglas, los archivos que ya leyó, lo que ya se hizo). La mayor parte proviene del caché y cuesta mucho menos que un token nuevo. El número que muestra el trabajo real está en el medio: **11,7 millones de tokens escritos**, entre código, documentación, pruebas y explicaciones para mí.

> *¿Valió la pena? Por lo entregado, si. Pero soy consciente de que no es barato, y por eso insisto tanto en una regla bien hecha y registrada: cada giro innecesario es una ficha tirada.*

## La división del trabajo {/* #a-divisão-do-trabalho */}

![Diagrama: Yo, como mentor y navegante, decido qué hacer, escribo el mensaje con contexto, reviso cada línea y lo pruebo en la pantalla real; La IA, como piloto, lee el código de ejemplo, planifica, escribe el código, lo compila, ejecuta las pruebas y documenta lo que aprendió. Las dos partes están en pruebas y comprobaciones. Si la IA aprendió algo, se convierte en una regla en .agents; Si cometí un error, lo señalo, ella lo corrige y lo registra.](/img/serie-ia-xharbour/fluxo-mentor-ia.svg)

Desde marzo he estado usando la idea de *programación en pareja* de Extreme Programming: yo soy el **navegador** y la IA es el **piloto**. Con el tiempo esto quedó más claro:

**¿Qué es mío?**
- saber lo que necesita el sistema (nadie mejor que quienes experimentan el ERP a diario);
- escribir la solicitud con contexto: qué hacer, por qué, qué no se puede descifrar, qué archivos sirven de ejemplo;
- revisar lo que se hizo y **probarlo en la pantalla real**;
- decidir cuando algo esté listo.

**¿Qué pasa con la IA?**
- leer código (mucho código) y aprender el patrón;
- escribir, compilar, ejecutar pruebas automatizadas;
- investigar la causa cuando algo sale mal;
- documenta lo que aprendiste para no volver a cometer errores.

## Lo que aprendí al ser mentor de una IA {/* #o-que-eu-aprendi-sendo-mentor-de-uma-ia */}

### 1. La IA aprende del ejemplo, así que elija el ejemplo sabiamente {/* #1-a-ia-aprende-com-exemplo-então-escolha-bem-o-exemplo */}

Lo que más me emocionó este año fue ver a la IA aprender FiveWin leyendo la fuente de la biblioteca y las buenas pantallas del proyecto. Pero ella aprende el patrón que muestras, incluido el malo. Cuando le señalé como referencia una pantalla mal escrita, ella copió los defectos. Elegir el ejemplo se convirtió en parte del mensaje.

### 2. Un error que se convierte en regla no regresa {/* #2-erro-que-vira-regra-não-volta */}

Cada trampa descubierta se convirtió en una nota en `.agents/`. Acentos rotos por guardar en UTF-8, `.bat` que no corre sin CRLF, el estilo de ventana que bloqueaba la pantalla, la clase que no estaba registrada. Hoy hay más de 6 mil líneas de contexto y cada línea es un error que no se puede repetir.

### 3. El seguimiento y las pruebas son la parte más importante {/* #3-monitorar-e-testar-é-a-parte-mais-importante */}

Éste es el punto que más quiero destacar. La IA de 2026 es muy buena, pero **comete errores**, y algunos errores sólo aparecen cuando alguien usa el sistema. Algunos casos reales de este año:

- **El campo que se convirtió en objeto sin previo aviso.** Una forma de escribir el comando (`VAR` seguido de `DATASET`) hizo que el preprocesador entendiera algo más: la variable recibió el objeto de campo. Se compiló sin previo aviso. Apareció simplemente probando la pantalla.
- **El guardado que se rompió en una pestaña.** Una pantalla de prueba con el campo de opciones obligatorias vacío, dentro de una pestaña, daba error al guardar. La rutina que lleva foco al campo olvidó que un grupo de opciones no es una ventana. Lo encontré probando; la IA lo corrigió en el componente y el error ya no existía en **todas** las pantallas, no solo en esa.
- **Se sobrescribió el recurso de una pantalla real.** Se creó una pantalla de prueba con el mismo nombre de archivo que una pantalla real, y el script que compila los recursos escribió la prueba sobre el recurso de la pantalla de producción. Lo entendí mirando lo que había cambiado antes de la confirmación.
- **Los archivos eliminados de la carpeta temporal.** Para limpiar dos archivos de registro que había creado, la IA ejecutó un comando comodín (`*.txt`) en la carpeta temporal de Windows y eliminó archivos de otros programas junto con él. No fue nada importante, pero fue una buena lección: ella misma me avisó, anotó la regla ("borrar sólo por el nombre exacto") y no la repitió.

En todos estos casos, la IA fue quien encontró la causa y la corrigió. Pero fue la prueba la que se dio cuenta de que algo andaba mal. Por lo tanto, en mis reglas, cada tarea termina con la IA diciendo **qué se probó y qué no**, y leí esa parte con mucha atención. Una de las frases que más le escribí este año fue: *"deja de ser estúpido y de generar código con bugs: analiza bien lo que no has probado"*.

### 4. Pruebas automatizadas para IA, pruebas manuales para mí {/* #4-testes-automatizados-para-a-ia-testes-manuais-para-mim */}

En la extensión VS Code, la IA escribió 489 pruebas automatizadas. Aun así, aprobé 41 versiones siguiendo un guión de 302 pasos manuales. Uno no reemplaza al otro: las pruebas automatizadas garantizan que lo que solía funcionar siga funcionando; El manual garantiza que lo que se hizo es lo que yo quería, y aun así aparecieron problemas o no estuvo bien "diseñado".

### 5. El conocimiento profundo sigue siendo esencial {/* #5-conhecer-a-fundo-continua-sendo-essencial */}

Repito lo que dije en marzo, ahora con más seguridad: si no conociera xHarbour, FiveWin y el ERP al dedillo, no sabría qué preguntar y tal vez ni siquiera me daría cuenta cuando la respuesta fue incorrecta. La IA acelera enormemente quién sabe adónde ir. Para aquellos que no lo saben, puede acelerar en la dirección equivocada.

## Lo que queda de 2026 {/* #o-que-fica-de-2026 */}

Empecé el año decepcionado con la IA y lo terminé ilusionado, pero no deslumbrado. La IA actual puede aprender un lenguaje poco documentado leyendo código, escribiendo miles de líneas consistentes, investigando un error dentro de la "máquina virtual" de un compilador 2020 y documentándolo todo para principiantes en cuatro idiomas. Eso es impresionante. Pero lo que convirtió esto en algo **consistente** fue el método: pedidos con contexto, reglas registradas, por partes, pruebas de todo y un humano revisando cada entrega.

Sigo el mismo lema que en marzo: soy un eterno aprendiz. *“Enseña al justo, y aumentará en conocimiento”* (Proverbios 9:9b). En 2027 quiero adoptar este método y seguir evolucionando, para que no sea solo yo el mentor y que más pantallas de ERP abandonen el método antiguo.

## Los números de serie {/* #os-números-da-série */}

| Qué | Cantidad |
| :---- | :------------ |
| Se compromete con los componentes | 70 |
| Componentes creados | 13 |
| Solicitudes de extracción en la extensión | 8 (+ 2 documentación) |
| Pruebas automatizadas en la extensión | 489 |
| Versiones de homologación/pasos manuales | 41 / 302 |
| Respuestas de IA (noviembre-diciembre) | ~9,2 mil |
| Tokens escritos por IA | ~11,7 millones |
| Líneas de código escritas por mí | casi ninguno (sólo pequeños ajustes) |

Y las líneas, separadas en código, comentarios y en blanco:

| Líneas | Código | Comentarios y documentación | En blanco | Totales |
| :----- | -----: | -----: | -----: | -----: |
| Insertado en componentes | 14.266 | 17.267 | 9.053 | 40.586 |
| Pantalla real antes (`cad_0001`) | 471 | 112 | 117 | 700 |
| Pantalla real después (`teste_cad_0001`) | 96 | 22 | 17 | 135 |
| Depuración línea por línea | 1.833 | 1.074 | 399 | 3.306 |
| Ampliación (todas las sucursales) | 17.013 | 7.993 | 2.861 | 27.867 |

Y esa última línea no es motivo de orgullo en sí misma, sin mencionar que es incluso peligrosa si se malinterpreta. El orgullo es que, incluso sin escribir el código, cada línea pasó por mi ojo y mi prueba antes de ser considerada lista.
