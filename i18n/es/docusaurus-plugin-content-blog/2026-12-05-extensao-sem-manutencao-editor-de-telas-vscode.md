---
slug: extensao-sem-manutencao-editor-de-telas-vscode
title: La extensión que nadie más mantuvo y el editor de pantalla que siempre quise
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin, vscode]
---

El autor ha dejado de mantener la extensión Harbour para VS Code que todo el mundo utiliza. En lugar de quejarme, decidí mejorarlo. El resultado fueron 8 solicitudes de extracción, 489 pruebas automatizadas, un sitio de documentación en cuatro idiomas y la funcionalidad que quería desde 2021: **diseñar pantallas FiveWin arrastrando componentes, dentro de VS Code**, como un IDE real. 🎨

{/* truncate */}

**Si quieres ir directamente al editor de pantalla, ve a la sección: [El editor de pantalla](#o-editor-de-telas).**

## El problema de depender de algo sin dueño {/* #o-problema-de-depender-de-algo-sem-dono */}

La extensión [harbourCodeExtension](https://github.com/APerricone/harbourCodeExtension) de Antonino Perricone es la base para programar Harbour en VS Code: colores, depurador, símbolos, validación con el compilador. Pero el autor dejó de mantenerlo. Usar una extensión que el desarrollador ya no mantendrá tiene un costo silencioso:

- el error que aparece no está solucionado (las rutas relativas del validador no funcionaron en nuestro proyecto, por ejemplo);
- las cosas que se necesitan en la vida cotidiana nunca llegan: autocompletar que comprende las clases, advertencia sobre variables no utilizadas al escribir, formateador que respeta el estándar del equipo;
- y cada actualización de VS Code es una esperanza de no romper nada.

Al buscar, encontré una bifurcación mantenida por [ankerdata](https://github.com/ankerdata/harbourCodeExtension), con pruebas, CI y lanzamientos regulares. Mi primera pregunta fue: ¿vale la pena contribuir con ellos o hacer todo en mi propio fork, sólo para mi proyecto? Elegí contribuir. Los bifurqué y cada mejora se convirtió en **una solicitud de extracción genérica e independiente**, sin nada específico para mi ERP. Lo que pertenece a mi proyecto permanece en la configuración de mi proyecto.

> *Esta decisión requirió más trabajo (todo en inglés, todo con pruebas, todo con documentación), pero tiene sentido: si la mejora es buena para mí, también lo es para otros desarrolladores de Harbor. Y si algún día lo aceptan, dejaré de tenerlo solo.*

## ¿Qué se hizo? {/* #o-que-foi-feito */}

| relaciones públicas | Qué |
| :- | :---- |
| 1 | Rutas relativas y `${workspaceFolder}` en el validador |
| 2 | Advertencias falsas de parámetros no utilizados en el código generado por el preprocesador |
| 3 | Ocultar un tipo de advertencia del compilador (`W0001`, por ejemplo) |
| 4 | Variables no utilizadas marcadas **a medida que escribe**, sin compilar |
| 5 | Explicación de cada advertencia del compilador, en inglés y portugués, con solución rápida |
| 6 | Formateador: mayúsculas, espacios y formato **solo se cambian las líneas** al guardar |
| 7 | Autocompletar que comprende la clase de objeto **y el editor de pantalla** |
| 8 | `STATIC FUNCTION` que nadie llama, marcado mientras escribes |

![Gráfico de barras apiladas con líneas agregadas mediante solicitud de extracción, separadas en código, comentarios y documentación, y en blanco: autocompletar + editor de pantalla 12,682 de código y 16,344 en total; documentación del sitio 496 código y 7.308 en total; 1.678 formateadores de códigos y 1.976 en total; explicación de 857 advertencias de código y 1.528 en total; variables no utilizadas 494 códigos y 679 en total; rutinas estáticas no utilizadas 221 códigos y 356 en total; parámetros del preprocesador 251 códigos y 346 en total; 204 códigos y 297 rutas de validación en total; Ocultar advertencias 172 códigos y 266 en total.](/img/serie-ia-xharbour/extensao-linhas-por-pr.svg)

## El editor de pantalla {/* #o-editor-de-telas */}

Hasta ahora, para crear una pantalla en FiveWin, editaba el archivo `.res` usando Visual Studio, haciendo clic y arrastrando pero sin interacción ni comando para generar el `.prg`.

Al final están la posición y el tamaño en "unidades de diálogo". Para saber si fue bueno, simplemente compila el recurso, vincula el sistema y abre la pantalla. Y luego todavía tuve que escribir un `REDEFINE` para cada control en el `.prg`, con el mismo ID, sin equivocarme.

Ahora se ve así:

![Captura de pantalla del editor de pantalla en VS Code: a la izquierda, la pantalla de registro con pestañas y el campo Nombre seleccionado, con líneas de medición que muestran la distancia a los vecinos; a la derecha, la paleta de componentes y el panel de propiedades del campo seleccionado; a continuación, la bandeja con el conjunto de datos de pantalla.](/img/serie-ia-xharbour/editor-visao-geral.png)

Haga clic derecho en `.rc` o cree uno nuevo, **Harbour: Abrir en el diseñador de pantalla**, y la pantalla aparecerá tal como aparecerá en el programa. Arrastre el componente desde la paleta, muévalo, cambie su tamaño y alinee. El archivo sigue siendo un `.rc` normal, compilado con `brc32` para generar el archivo `.res`.

### La barra de herramientas {/* #a-barra-de-ferramentas */}

![Barra de herramientas del editor de pantalla: lista de cuadros de diálogo de archivos, Ir al campo, botones de alinear y del mismo tamaño, cuadrícula, orden de tabulación, modo de medición, unidad, zoom, variable de diálogo, copiar e insertar REDEFINIR, generar el .prg y lista de pantalla .prg.](/img/serie-ia-xharbour/editor-barra-ferramentas.png)

De izquierda a derecha: el cuadro de diálogo del archivo, **Ir a** (busca cualquier control en una pantalla grande por ID, nombre o texto), alinear y hacer coincidir el tamaño, la cuadrícula, **orden de tabulación**, **medidas** y su unidad, zoom, la variable del diálogo, copiar/insertar el `REDEFINE`, **generar el `.prg`** y la lista de `.prg` vinculados a la pantalla.

### La paleta con mis componentes. {/* #a-paleta-com-os-meus-componentes */}

![Paleta de componentes filtrada XS, que muestra los componentes de la biblioteca: botón con imagen, botón, cuadrícula, casilla de verificación, lista desplegable, conjunto de datos, pestañas, campo, texto de varias líneas, punto, opciones y búsqueda F2.](/img/serie-ia-xharbour/editor-paleta-componentes.png)

Esta es la parte que más me gusta. La paleta no solo tiene controles de Windows y FiveWin: tiene **los componentes de mi proyecto**. Y no registré ninguno de ellos a mano. El editor lee las reglas `#xcommand REDEFINE` de mis archivos `.ch` y ensambla cada componente, con todas las cláusulas. ¿Creaste una nueva cláusula en `.ch`? Guardado, aparece en el panel. Esto funciona para cualquier biblioteca, no sólo la mía.

### Las propiedades {/* #as-propriedades */}

![Panel de propiedades de un campo XSGET: componente, texto, ID, clase, alineación, estilo, posición, tamaño, variable y la línea REDEFINE generada; a continuación, las cláusulas de comando como VAR, DATASET, FIELD, LABEL, TYPE, VALID, REQUIRED y otras, cada una con el tipo de valor que acepta.](/img/serie-ia-xharbour/editor-propriedades.png)

Cada cláusula del comando se convierte en un campo, y bajo el nombre dice lo que acepta: texto, número, `.T./.F.`, objeto, código. El `DATASET` sugiere los conjuntos de datos de la pantalla y el `FIELD` sugiere las columnas de ese conjunto de datos. Y observe la línea **REDEFINE** en la parte superior: es exactamente el código que va al `.prg`.

### Medidas, como en un IDE de alto rendimiento {/* #medidas-como-numa-ide-de-alto-rendimento */}

![Editor de pantalla con un campo seleccionado y líneas de medición naranjas: la distancia al campo superior, al campo siguiente y al borde inferior de la página, con los números en píxeles; las distancias iguales aparecen en rosa con el signo igual.](/img/serie-ia-xharbour/editor-medidas.png)

Esto lo solicité después de usar herramientas de diseño: al mover un control, las líneas muestran la distancia al vecino más cercano en cada lado (o al borde). Cuando dos distancias son iguales, se vuelven rosadas con `=`, por lo que puedes dejar el espacio entre los campos igual sin contar el punto de la cuadrícula. Y la etiqueta del campo cuenta como parte de él, para no tocar un campo con la etiqueta de otro.

### Orden de tabulación {/* #ordem-de-tabulação */}

![Editor en modo de orden de tabulación: cada control de pestaña muestra un número rojo con su posición, y el panel lateral enumera los controles en orden de tabulación, con flechas para cambiar el orden.](/img/serie-ia-xharbour/editor-ordem-tabulacao.png)

Presione **T**, haga clic en los campos en el orden que debe seguir la pestaña (o arrástrelos en el panel). El `.prg` escribe el `REDEFINE` en ese mismo orden.

> *Tenga en cuenta que en la imagen la segunda opción de radio aparece como "Botón". Es una limitación conocida: el editor todavía trata cada opción de radio como un control separado. Está anotado para una versión futura.*

## El código de pantalla sale solo {/* #o-código-da-tela-sai-sozinho */}

Dibuje la pantalla que desee, luego simplemente haga clic en **Generar/actualizar el .prg** (Shift+F7) y `Voilà`:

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

El editor sólo reescribe lo que está entre `designer:begin` y `designer:end`. Y funciona en ambos sentidos: ¿cambié una cláusula en el código y la guardé? La pantalla recibe el cambio. ¿Cambié la pantalla? El código se recibe en la próxima actualización. ¿Ha cambiado para ambos? Pregunta cuál quedarse.

Y advierte de problemas **antes** de ejecutar el programa: ID repetido, dos campos vinculados en la misma columna de la base de datos, cláusula obligatoria vacía, pestaña sin página en el `.rc`. Errores que antes solo veía al crear el exe para abrir la pantalla o fallar frente al usuario.

### ¿Cómo fue la creación de una nueva pantalla? {/* #como-ficou-criar-uma-tela-nova */}

1. Haga clic derecho en la carpeta → **Harbour: Nueva pantalla (.rc)**, escriba el nombre y el título.
2. Arrastre los campos, complete `DATASET` y `FIELD`, ajuste con las medidas.
3. Shift+F7 genera `.prg`.
4. Compilo el `.rc` y el `.prg` como de costumbre.

En el vídeo, la ruta completa: el conjunto de datos con la tabla y esquema, los campos, el botón Guardar y el `.prg` generado. Comienza sin sonido; Para escuchar la narración desde el principio, haga clic en **Escuchar con narración**.

<div dangerouslySetInnerHTML={{__html: '<div style="position:relative"><video id="video-editor-de-telas" src="/img/serie-ia-xharbour/editor-de-telas.mp4" poster="/img/serie-ia-xharbour/editor-de-telas-capa.jpg" autoplay muted loop playsinline controls preload="metadata" style="width:100%;border-radius:8px;display:block" onvolumechange="if(!this.muted){var b=this.parentNode.querySelector(\'button\');if(b){b.style.display=\'none\'}}" aria-label="Vídeo do editor de telas no VS Code: o dataset é adicionado com tabela, schema e chave, os campos Nome e CPF e o botão Salvar são arrastados e configurados, e o Shift+F7 gera o código .prg da tela."></video><button type="button" onclick="var v=document.getElementById(\'video-editor-de-telas\');v.muted=false;v.volume=1;v.currentTime=0;v.play();this.style.display=\'none\'" style="position:absolute;top:12px;right:12px;padding:8px 14px;border:0;border-radius:999px;background:rgba(0,0,0,.75);color:#fff;font-size:15px;font-weight:600;cursor:pointer">🔊 Escuchar con narración</button></div>'}} />

Una simple pantalla de registro, que antes tomaba una tarde entre dibujar y escribir `REDEFINE`, ahora toma solo unos minutos. La pantalla de prueba en las imágenes de arriba (cuatro pestañas y 17 controles, cargando y grabando en el banco) está en el formato del editor y se abre en él para cualquier ajuste.

## Organizando todo: una rama de preproducción y un sitio web {/* #organizando-tudo-uma-branch-de-pré-produção-e-um-site */}

Con 8 RP abiertos al mismo tiempo, probarlos todos juntos se convirtió en un problema. La solución fue una rama `staging` (preproducción) que reúne todos los PR: cada cambio se realiza en su rama PR y luego pasa a `staging`, donde el CI ejecuta las pruebas y genera el instalador (`.vsix`) para que yo lo apruebe.

![Diagrama: el maestro de ankerdata se copia al maestro de bifurcación; De él sale una rama por RP (8 RP y ramas de documentación); todos se reúnen en la etapa de preparación, donde el CI ejecuta las pruebas, genera el VSIX y publica el sitio.](/img/serie-ia-xharbour/branches-extensao.svg)

Y toda la documentación se convirtió en un sitio web generado automáticamente (VitePress, publicado en GitHub Pages), en inglés, portugués, español e italiano, diseñado para quienes recién comienzan: qué es cada recurso, por qué existe y cómo usarlo paso a paso. La tabla de configuración del sitio se genera directamente a partir del código de extensión, por lo que nunca queda obsoleta.

## Los números {/* #os-números */}

![Tres tarjetas: 8 PR abiertos en la bifurcación más 2 ramas de documentación; 489 pruebas automatizadas; Aprobación de tipo 41 VSIX con 302 pasos de prueba manuales.](/img/serie-ia-xharbour/numeros-da-extensao.svg)

| Qué | Cantidad |
| :---- | :------------ |
| Solicitudes de extracción | 8 (+ 2 sucursales de documentación) |
| Pruebas automatizadas | 489 |
| Versiones homologadas (`.vsix`) | 41 |
| Pasos de prueba manuales anotados | 302 |

Las líneas, separadas:

| Líneas | Código | Comentarios y documentación | En blanco | Totales |
| :----- | -----: | -----: | -----: | -----: |
| Agregado (todas las ramas juntas) | 17.013 | 7.993 | 2.861 | 27.867 |
| Editor de pantalla (código del editor) | 7.774 | 1.279 | 459 | 9.512 |

Este último número es el que más me gusta mostrar. Cada nueva versión se convirtió en un `.vsix`, lo instalé en mi VS Code y seguí un script de prueba manual, escrito en un archivo. Hubo 41 versiones y 302 pasos. La IA escribió las pruebas automatizadas; Los manuales eran míos. Si había un error o no me gustaba una característica o cómo resultó, le pedía a AI que hiciera los cambios o correcciones. Por supuesto, esto fue posible porque no es el primer IDE con el que me encuentro, y mucho menos el primer idioma, por lo que gracias a la experiencia pude pedirle a AI la funcionalidad que realmente existe en los IDE.

## Mi impresión {/* #minha-impressão */}

Cuando escribí la solicitud a la IA, literalmente envié: *"todo lo que haría un IDE/GUI visual, lo quiero, lo puedo hacer sin dejar vs code con la extensión"* (con un error tipográfico y todo jajaja). Por supuesto, estoy resumiendo el mensaje que hice para la IA porque la mayoría de mis mensajes comienzan escribiendo en un archivo la idea que tengo en la cabeza, las características, lo que quiero visualmente, etc. Pensé que era demasiado pedir. No lo fue. Lo que lo hizo posible no fue un mensaje mágico, sino que fue dividirlo en partes (un RP por tema), lo que requirió probar cada parte y probar cada versión yo mismo.

Y fue una buena sensación: la extensión que se detuvo comenzó a moverse nuevamente y lo que hice podría ayudar a otros desarrolladores de Harbour, no solo a mi proyecto.
