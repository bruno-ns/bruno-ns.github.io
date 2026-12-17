---
slug: ia-aprendeu-xharbour-lendo-codigo-componentes
title: "La IA aprendió xHarbour leyendo código: de un componente a una biblioteca completa"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

En marzo me sorprendió que la IA lograra crear **un** componente en xHarbour. Ahora, unos meses después, me ayudó a crear una biblioteca completa de componentes visuales, con registro de bases de datos, búsqueda, pestañas, cuadrícula paginada y documentación. Y lo más impresionante: aprendió todo esto leyendo código de ejemplo. 🤯

{/*truncate*/}

**Si quieres saltarte la historia e ir directamente a la parte técnica, ve a la sección: [Los componentes que nacieron](#os-componentes-que-nasceram).**

## ¿Dónde me detuve? {/* #onde-eu-tinha-parado */}

En el artículo de marzo dije que hice el "estudio" de IA xHarbour leyendo una biblioteca gráfica con código orientado a objetos, creé el `AGENTS.md` y salió un componente de entrada de datos con validación CPF/CNPJ. Funcionó, estaba feliz y terminé diciendo que continuaría evolucionando el componente.

Lo que se suponía que era "un componente en evolución" se convirtió en otra cosa. Mirando el proyecto en el que trabajo, un **ERP para el sector financiero** con miles de fuentes en xHarbour y FiveWin, noté que en cada pantalla se repetía lo mismo: declarar un array de datos, un `REDEFINE` para cada campo, cargar el registro bancario a mano, validar un campo obligatorio a mano, ensamblar el `UPDATE` a mano... Pantalla tras pantalla, el mismo código copiado y pegado con pequeñas diferencias.

> *Nota: por razones obvias cambié los nombres del proyecto, pantallas y componentes en este artículo. El prefijo del componente aquí aparecerá como `XS` y las pantallas como `cad_0001`, pero la estructura y los números son reales.*

Entonces la pregunta que me hacía cambió: **¿puede la IA ayudarme a crear una biblioteca de componentes que elimine esta repetición?**

## La herramienta: Claude Code con plantillas Opus {/* #a-ferramenta-claude-code-com-os-modelos-opus */}

En artículos anteriores oculté el nombre de la herramienta y luego usé herramientas con plantillas gratuitas. Esta vez seré directo: todo el trabajo de esta serie se realizó en **Claude Code**, ejecutándose en la terminal (WSL, dentro de Windows), con los modelos **Claude Opus**. Utilicé Claude por una razón muy simple, primero para probar si era más eficiente que las herramientas gratuitas y mira, produjo un resultado mucho mejor, y continuaré con esto hasta que decida probar otra herramienta de IA paga.

Empecé a pagar el plan básico solo por un mes para poder probarlo y terminaron gustándome los resultados. El escenario real del proyecto es un ERP grande y detallado de un entorno antiguo: compilador 2020, biblioteca de gráficos FiveWin, archivos Windows-1252, scripts `.bat` que solo funcionan con CRLF, recursos `.rc` compilados con `brc32`. Y confieso que esta parte me sorprendió mucho.

> *Esto no es publicidad, nadie me pagó nada (ojalá jajaja). Es simplemente la herramienta que utilicé y creo que es justo decir cuál fue.*

## Aprendizaje de IA a partir de código de ejemplo {/* #a-ia-aprendendo-com-código-de-exemplo */}

Esto es lo que más me emocionó durante todo el año. xHarbour tiene poco material en Internet y FiveWin aún menos. La IA no "conoce" FiveWin como conoce React o Java. Entonces, ¿cómo lo hizo?

**Leyendo el código.** Mostré dónde estaban las fuentes de FiveWin (la carpeta `source` de la biblioteca, con las clases `TGet`, `TXBrowse`, `TFolderEx`, `TDialog`...) y algunas fuentes del propio ERP que sabía que estaban bien escritas. A partir de entonces ella:

- leer la clase padre antes de heredar (`CLASS TXSGet FROM TGet`), para saber qué `DATA` y `METHOD` existían;
- verificó los parámetros que FiveWin pasa a cada bloque de eventos antes de usarlo (y esto evitó muchos errores, les contaré más adelante);
- Copié el **patrón** de las pantallas que indiqué como buenos ejemplos, y no el de las malas;
- y cuando descubría algo nuevo, lo registraba en un archivo de notas para no volver a cometer errores en la siguiente sesión.

Este último punto es lo que marcó la diferencia. En marzo, la IA aprendió y olvidó. Ahora aprendió y **lo anotó**. Cada trampa encontrada se convirtió en una sección del archivo `.agents/notas-componentes.md`, y la próxima vez la leyó antes de moverse. Es el mismo principio del que hablé en el artículo [AGENTS.md](./2026-08-31-agents-md-o-manual-que-ensina-ia-a-pensar.md)], pero aplicado en un lenguaje donde la IA comienza prácticamente desde cero.

## Los componentes que nacieron. {/* #os-componentes-que-nasceram */}

Había 13 componentes, todos heredados de los controles FiveWin, además de clases de soporte. Un solo `#include "xs.ch"` lo lleva todo a la pantalla.

| Comando | ¿Para qué sirve?
| :------ | :------------- |
| `XSGET` | Campo con tipo: CPF, CNPJ, CEP, fecha, hora, moneda, decimal, teléfono, email, cuenta... con máscara, validación, obligatorio y búsqueda F2 |
| `XSMULTIGET` | Texto multilínea con límite de caracteres y contador |
| `XSPERIODO` | Fecha de inicio y fin en un solo comando, con atajos (hoy, este mes, últimos 30 días) |
| `XSCOMBOBOX` | Lista desplegable con el importe que va al banco y destacando obligatorio |
| `XSCHECKBOX` | Marque la casilla que registra `1/0`, `S/N` o lo que desee |
| `XSRADIO` | Opciones exclusivas, con el valor registrado de cada una |
| `XSBROWSE` | Matriz o cuadrícula SQL, paginada bajo demanda, con filtros de base de datos, edición y exportación en celdas |
| `XSBUTTON` / `XSBTNBMP` | Botones con tipo: guardar, salir, borrar |
| `XSDATASET` | Grabación de pantalla: carga por clave, valida obligatoriamente y graba (sin ventana) |
| `XSDIALOG` | El diálogo con el modo (Agregar, Cambiar, Ver) y centrarse en el primer campo |
| `XSFOLDER` | Pestañas que buscan páginas solo por su nombre |
| `XSPESQUISA` | La pantalla de búsqueda genérica (F2), que también abre el registro |

En la práctica, un campo que antes necesitaba una máscara, validación y color obligatorio escrito a mano, ahora se ve así:

```xbase
#include "xs.ch"

REDEFINE XSGET cCpf     TYPE GET_TYPE_CPF      ID 103 OF oDlg
REDEFINE XSGET dNasc    TYPE GET_TYPE_DATA     ID 104 OF oDlg
REDEFINE XSGET nRenda   TYPE GET_TYPE_MOEDA    ID 105 OF oDlg   // alinhado à direita sozinho
REDEFINE XSGET cFone    TYPE GET_TYPE_TELEFONE ID 106 OF oDlg   // fixo, celular ou 0800
REDEFINE XSGET cNome    LABEL 'Nome:' REQUIRED .T. MAX_LENGTH 40 ID 102 OF oDlg
```

En medio del desarrollo tuve una idea que ya había usado cuando programaba en Delphi y es hacer que el componente `Data Set` se comunicara con la base de datos y almacenara información en ella como tabla, esquema y otras cosas necesarias para interactuar con la base de datos. Entonces nació `XSDATASET` donde la idea era crear un objeto y almacenar los datos de la base de datos y en el componente `XSGET` un atributo con el nombre de la columna de la base de datos a la que está vinculado ese campo.

Ejemplo de carga y registro en el banco, un `XSDATASET` conectado a los campos:

```xbase
DEFINE XSDATASET oDsCliente TABLE 'cad_cliente' KEY 'cli_id' AUTOINCREMENT

REDEFINE XSGET DATASET oDsCliente FIELD 'cli_nome' LABEL 'Nome:' REQUIRED .T. ID 102 OF oDlg
REDEFINE XSGET DATASET oDsCliente FIELD 'cli_cpf'  TYPE GET_TYPE_CPF          ID 103 OF oDlg

// O botão salvar confere os obrigatórios, monta o INSERT ou o UPDATE e grava
REDEFINE XSBTNBMP TYPE BTN_TYPE_SAVE DATASET oDsCliente ID 501 OF oDlg
```

Observe que en el segundo bloque el campo ni siquiera tiene una variable. El valor está dentro del conjunto de datos y quien lo necesita pregunta al conjunto de datos (`oDsCliente:Value( 'cli_nome' )`). Quizás en otro artículo mostraré una pantalla completa real antes y después de esto, y cuánto código desapareció.

## Las dificultades (y fueron muchas) {/* #as-dificuldades-e-foram-muitas */}

Sería deshonesto decir que era sólo cuestión de enviar un mensaje rápido y saldría un código hermoso. Había muchas cosas que sólo aparecían cuando abría la pantalla. Algunos que se destacaron:

### El sistema se cerró sin dejar error {/* #o-sistema-fechava-sem-deixar-erro */}

Eso fue lo peor. Abrí la pantalla, la cerré y todo el sistema desapareció. Sin `log`, sin mensaje, nada. Después de mucha investigación (la IA leyó la fuente del botón FiveWin línea por línea), descubrimos que GDI+ publicó la imagen del botón dos veces. Windows finalizó el proceso sin darle tiempo para grabar nada. En esta parte hubo un momento en el que le pedí a la IA que agregara registros `log` al archivo hasta el clic del botón, solo entonces la IA entendió dónde estaba el problema. Aquí hay un consejo para aquellos que entienden.

### La pantalla se congelaría al 100% de la CPU. {/* #a-tela-travava-com-100-de-cpu */}

En una pantalla con pestañas, al hacer clic en un botón, el sistema dejaba "No responde" para siempre. La causa fue un estilo (`DS_CONTROL`) en las páginas de pestañas: el administrador de diálogo de Windows entró en las páginas ocultas buscando el siguiente control y nunca salió del bucle. Le quitó el estilo, resolvió. Pero para llegar a eso... jajaja.

### "No se puede crear el cuadro de diálogo" {/* #cannot-create-dialog-box */}

A veces la pantalla se abría, a veces no. ¡Dependía de qué pantalla se había abierto antes! FiveWin registra la clase de ventana con el nombre de clase Harbour, por lo que mi clase `FROM TFolderEx` registró `TXSFOLDER`, pero `.rc` solicitó `TFolderEx`. Si antes no se había abierto ninguna pantalla con la carpeta original, Windows rechazaba todo el diálogo.

### Acentos rotos y guiones que no se ejecutaron {/* #acentos-quebrados-e-scripts-que-não-rodavam */}

Las fuentes son Windows-1252 y la IA, al principio, se guardó en UTF-8 y los acentos pasaron a ser `�`. Y el `.bat` necesita CRLF: con LF el CMD simplemente no encuentra las etiquetas del `CALL :LABEL`. Se convirtió en una regla en `AGENTS.md` en la primera semana.

### El preprocesador y la herencia múltiple {/* #o-pré-processador-e-a-herança-múltipla */}

Los comandos (`#xcommand`) son un idioma independiente. Hubo cláusulas que no funcionaron porque estaban en el orden incorrecto de la regla, y hubo casos en los que escribir `VAR` seguido de `DATASET` hizo que el preprocesador entendiera otra forma del comando, la variable recibió el objeto de campo y **se compiló sin ninguna advertencia**. Este tipo de error sólo aparece al realizar pruebas.

> *Aquí viene una parte importante que defiendo en el uso de la IA, donde yo soy el mentor y la IA es quien lo hace, donde es necesario probar cada parte y después de encontrar un error guiar a la IA con el detalle de dónde lo encontró, después de qué evento, antes de qué evento, para estos casos de errores y fallas la IA puede encontrar, **pero fui yo quien se dio cuenta de que algo andaba mal, probando la pantalla**.*

## Los principales comandos que utilicé {/* #os-principais-comandos-que-usei */}

No se trata sólo de hablar con la IA. Con el tiempo creé algunos atajos que aceleraron mucho las cosas:

- **`AGENTS.md` como índice**: se quedó pequeño y sólo apunta a las guías por tema dentro de la carpeta `.agents/` (sintaxis, convenciones de equipo, FiveWin, compilación, componentes...). La IA lee sólo lo que necesita para la tarea.
- **`/newcomponent`**: un flujo guiado para crear un nuevo componente, con reglas obligatorias (cada parámetro tiene una cláusula en el comando **y** un método en el objeto, guía de uso, pantalla de prueba).
- **`/commit`**: el flujo de compromiso en el patrón de compromisos convencionales, que ya había mostrado en marzo.
- **Compilar antes de decir terminado**: la IA compila lo que cambió con `harbour.exe -w3`, compara las advertencias con la versión anterior y me dice lo que se ha probado y lo que no.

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

## Los números {/* #os-números */}

| Qué | Cantidad |
| :---- | :------------ |
| Se compromete con los componentes | 70 (30 hazañas, 17 documentos, 10 correcciones, 6 pruebas, 5 refactorizaciones, 2 compilaciones) |
| Componentes | 13, más clases de apoyo |
| Pantallas de prueba manuales | 21 |
| Guías de uso (una por componente) | 12 |

Separando lo que se insertó en estas confirmaciones:

| Líneas | Código | Comentarios y documentación | En blanco | Totales |
| :----- | -----: | -----: | -----: | -----: |
| Insertado en confirmaciones de componentes | 14.266 | 17.267 | 9.053 | 40.586 |

![Gráfico de barras apiladas con líneas de componentes por carpeta, separadas en código, comentarios y documentación, y en blanco: 6.410 clases de código, 4.899 clases de comentarios y 3.888 clases en blanco (15.197 en total); contexto de IA 6.252 y guías 5.495, sólo documentación y líneas en blanco; 3.665 pantallas de prueba; .ch ordena 2.677; funciones comunes 1.756.](/img/serie-ia-xharbour/componentes-linhas-por-parte.svg)

> No te alarmes cuando veas más comentarios que código, en el desarrollo real y con buenas prácticas reales sucede así, dejas comentarios a veces más grandes que la función misma para demostrar cómo usarla, el objetivo y cualquier nivel de desarrollador sabe qué hacer con esa función.

Observe una cosa en el gráfico: el contexto AI (la carpeta `.agents`) tiene más líneas que las guías de uso. Esto no es una exageración, es una inversión. En cada línea hay un error que no se puede repetir.

### ¿Cuánto falta para que se estabilice? {/* #quanto-tempo-até-ficar-estável */}

Sumando las sesiones, muchas de las cuales tuvieron lugar por la noche después del trabajo, me llevó poco más de **tres semanas de trabajo efectivo** hasta que consideré la biblioteca estable: con los componentes utilizados en pantallas reales, las pantallas de prueba pasaron y no aparecieron nuevos errores. La mayor parte de este tiempo no fue la IA la que escribió el código, sino yo probando, encontrando problemas, explicando el problema y comprobando la solución.

## Mi impresión {/* #minha-impressão */}

En marzo terminé el artículo sorprendida. Ahora termino emocionado. La IA de 2026 ya no es la que eliminó mi regla comercial para que se aprobara la compilación. Lee código de un lenguaje que casi nadie usa, comprende el patrón, sigue las reglas que escribo y, lo más importante, **te avisa cuando no has probado algo**.

Pero lo que dije antes sigue siendo válido: si no conociera xHarbour y FiveWin en profundidad, no sabría qué preguntar ni me daría cuenta de cuándo la respuesta es incorrecta. La IA se ensucia las manos; Sigo siendo yo quien sabe dónde tiene que ir la masa.

## Próximos artículos de la serie. {/* #próximos-artigos-da-série */}

1. **La IA aprendió xHarbour leyendo el código** (este artículo)
2. [Cuánto código no escribí: la misma pantalla antes y después](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md)
3. [Depuración línea por línea en VS Code: adiós a `?`](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md)
4. [La extensión que nadie más mantuvo y el editor de pantalla que siempre quise](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md)
5. [2026: Soy mentor, el práctico AI](./2026-12-14-retrospectiva-2026-mentor-ia-mao-na-massa.md)
