---
slug: quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois
title: "Cuánto código no escribí: la misma pantalla antes y después de los componentes"
authors: bruno-silva
tags: [ia, claude-code, harbour, fivewin]
---

Tomé una pantalla de registro de ERP real, con cinco pestañas y 69 campos, y la rehice usando los componentes que la IA me ayudó a construir. La pantalla antigua tiene **700 líneas**. El nuevo es **135**. Y ambos tienen exactamente los mismos 69 campos. Entonces, ¿adónde fueron las otras 565 líneas? 🤔

{/* truncate */}

**Si quieres ir directamente al código, ve a la sección: [Antes y Después Lado a Lado](#antes-e-depois-lado-a-lado).**

En [first](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md), conté cómo la IA aprendió xHarbour leyendo código y construyó una biblioteca de componentes. Ahora quiero mostrar lo que esto significa en la práctica, con números, porque cualquiera puede decir “se volvió más fácil”.

> Una frase que aprendí en mi infancia: `Falar até papagaio fala` 😁

## La pantalla elegida {/* #a-tela-escolhida */}

Elegí el **registro de sucursal** (aquí lo llamaré `cad_0001`). Es una pantalla antigua, que ha funcionado bien durante años, y tiene todo lo que tiene un registro típico de ERP:

- una lista para elegir el registro (Nuevo, Editar, Eliminar, Ver);
- un diálogo con **cinco pestañas** (datos de la sucursal, administradores, configuración del portal y otra información);
- 69 controles entre campos de texto, CPF, CNPJ, código postal, teléfono, correo electrónico, fecha, hora, moneda y casillas de verificación;
- cargar el registro bancario, bloquearlo para que otro usuario no pueda editarlo al mismo tiempo, validar los obligatorios y guardar.

> *Nota: los nombres de tablas, campos y pantallas han sido cambiados para no exponer datos del proyecto real. La estructura del código y los números son los reales.*

Para comparar de manera justa, solo conté la parte del `cad_0001.prg` que es **la pantalla**: abrir, cargar, bloquear, validar y grabar. Dejé de lado las funciones auxiliares que también usan otras rutinas (buscar ramas por código, listar ramas) y una integración con otro sistema que ocurre después de la grabación.

## Antes y después, uno al lado del otro {/* #antes-e-depois-lado-a-lado */}

### Antes: todo en mano {/* #antes-tudo-na-mão */}

En la pantalla anterior, cada campo es una posición en una matriz `aDados`, creada con 66 posiciones. El `REDEFINE` vincula el control (campo de pantalla) a esa posición, y el `WHEN` de cada campo controla si se puede editar:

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

Hasta ahora parece normal. El problema empieza más tarde. Para **cargar** el registro, la pantalla monta el `SELECT` en la mano, abre un alias, verifica si otro usuario está editando y copia columna por columna a la matriz. Y para **escribir** en la base de datos, ensamblarla nuevamente columna por columna, ahora a la inversa:

```xbase
aSave := {{'fl_codigo',        aDados[01] }, ;
          {'fl_razao',         aDados[02] }, ;
          {'fl_sigla',         aDados[03] }, ;
          {'fl_logradouro',    aDados[04] }, ;
          {'fl_numero',        aDados[05] }, ;
          ...                                   // mais 60 linhas iguais a essas
          {'fl_campanha',      aDados[58] }}
```

Esta lista de guardado por sí sola tiene **67 líneas**. ¿Y sabes qué sucede cuando alguien crea una nueva columna en la tabla? Hay que recordar tocar el `array(66)`, el `REDEFINE`, al cargar, al grabar, y esperar no equivocarse en el número de posición. En total, el `aDados[n]` aparece **233 veces** en el código de pantalla.

### Después: cada campo sabe de dónde viene y adónde va {/* #depois-cada-campo-sabe-de-onde-vem-e-para-onde-vai */}

En la nueva pantalla, el campo dice a qué columna pertenece y el `XSDATASET` se encarga del resto:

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

Note algunas cosas:

- **No hay ninguna matriz.** El valor de cada campo está dentro del conjunto de datos.
- **No hay `SELECT` ni `UPDATE`.** El `XSDIALOG` con `MODE` y `RECORD` carga el registro elegido en la búsqueda; el botón guardar marca las obligatorias y solo guarda las columnas que han cambiado.
- **No existe máscara manuscrita.** El `TYPE GET_TYPE_CEP` ya cuenta con máscara, validación y alineación.
- **La etiqueta del campo viene junta** (`LABEL`), por lo que el `.rc` no necesita un `SAY` para cada campo.
- **Las pestañas encuentran las páginas solas** por el nombre del cuadro de diálogo (`cad_0001A`, `cad_0001B`...).
- **Vista previa** deja todo en modo de solo lectura sin ningún `WHEN` escrito por mí.

Si leíste el artículo [AI aprendió xHarbour leyendo code](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) incluso podrías estar pensando en `"a linha de código economizado aqui foi gastado tudo na criação de componentes, ficando elas por elas"`, pero recuerda que cuando desarrollamos componentes realmente hay mucho código escrito ya que tenemos que preocuparnos de eventos, tratamientos, excepciones, etc. ya ayuda mucho en el mantenimiento, tan recientemente como escribo aquí el CNPJ pasó de solo números a aceptar alfanuméricos, y adivinen, tuvimos que cambiar la forma de validar en varios lugares diferentes debido a las funciones dispersas, y si se hubieran usado componentes, bastaba con cambiarlo en un solo componente y se actualizaba todo el sistema.

## El resultado {/* #o-resultado */}

![Gráfico de barras apiladas que compara la pantalla de registro de sucursales: anteriormente 471 líneas de código, 112 comentarios y 117 en blanco, en total 700; luego 96 códigos, 22 comentarios y 17 en blanco, total 135.](/img/serie-ia-xharbour/cadastro-antes-depois.svg)

| | Antes (`cad_0001.prg`) | Después (`teste_cad_0001.prg`) |
| :-- | --: | --: |
| Campos `REDEFINE` | 69 | 69 |
| Usos de `aDados[n]` | 233 | 0 |
| Líneas SQL escritas a mano | 29 | 0 |
| Lista de oradores para grabar | 67 líneas | 0 |

Y las líneas para cada pantalla, por separado:

| Líneas | Código | Comentarios y documentación | En blanco | Totales |
| :----- | -----: | -----: | -----: | -----: |
| Antes (`cad_0001.prg`, solo la parte de la pantalla) | 471 | 112 | 117 | 700 |
| Después (`teste_cad_0001.prg`) | 96 | 22 | 17 | 135 |

Hay **565 líneas menos, alrededor del 80%**. Y lo más interesante es que los `REDEFINE` son los mismos 69. Es decir, el ahorro no vino de "escribir los campos de forma más corta", sino de **quitar de la pantalla todo lo que se repite en toda la pantalla**: cargar, guardar, validar, enmascarar.

### Siendo honesto con los números {/* #sendo-honesto-com-os-números */}

Para que no parezca que estoy vendiendo milagros (risas), algunas advertencias:

- La nueva pantalla es una **pantalla de prueba**. Algunas reglas comerciales específicas de la pantalla anterior (una validación de límites, una integración que se ejecuta después de la grabación) aún no se han migrado. Se ingresarán como eventos de conjunto de datos (`ON VALIDATE`, `ON AFTER SAVE`) y cada uno debe sumar unas pocas líneas.
- El bloqueo de edición (marcar el registro como "siendo editado por fulano de tal" para que otro usuario no lo cambie al mismo tiempo) la pantalla antigua lo hace y el conjunto de datos **aún no lo hace**. Está en la lista de cosas por venir.
- Las 135 líneas incluyen 18 líneas de comentario de documentación en la parte superior, que la pantalla anterior no tenía.
- El código que "desapareció" no dejó de existir: está dentro de los componentes, escrito **una vez** y probado en 21 pantallas de prueba. Esa es exactamente la idea.

## ¿Qué pasa con el `.rc`? {/* #e-o-rc */}

En la pantalla antigua, el archivo `.res` (el diseño de la pantalla) se editaba a mano en otra herramienta (IDE) independiente de donde se edita el código fuente del `.prg`. En el nuevo, se diseñó en un **editor visual dentro de VS Code**, que también escribe gran parte de este código `.prg`. Pero ese es un tema para [otro artículo](./2026-12-05-extensao-sem-manutencao-editor-de-telas-vscode.md), porque esta historia merece un artículo propio.

## Qué hizo la IA y qué hice yo {/* #o-que-a-ia-fez-e-o-que-eu-fiz */}

AI escribió los componentes y el editor de pantalla (otro artículo para hablar de esto). Elegí la pantalla anterior como referencia, la arrastré componente por componente, como lo haría alguien nuevo en el proyecto, definí cómo debería funcionar cada cosa (por ejemplo: el conjunto de datos solo registra lo que cambió, el botón de salir pregunta si desea descartar los cambios) y probé abriendo la pantalla, escribiendo, guardando, editando y eliminando hasta que no aparecieron más errores.

> *Confieso que la primera versión de la nueva pantalla se abrió con un error. Se vinculó un campo dos veces en la misma columna y, al borrar el texto con Retroceso, los parámetros daban error. La IA encontró la causa y, además de corregirla, hizo que el conjunto de datos informara de este error cuando se abre la pantalla. Un error que se convierte en regla no regresa.*

## Siguiente artículo {/* #próximo-artigo */}

En el siguiente artículo](./2026-11-21-debug-linha-a-linha-xharbour-vscode-adeus-interrogacao.md) les contaré algo que me ha molestado desde 2020, cuando comencé con xHarbour: depurar el código. Hasta hace poco, para conocer el valor de una variable, distribuía `?` por todo el código. Ahora hay puntos de interrupción, F10 y F11 en VS Code, como en cualquier lenguaje moderno.
