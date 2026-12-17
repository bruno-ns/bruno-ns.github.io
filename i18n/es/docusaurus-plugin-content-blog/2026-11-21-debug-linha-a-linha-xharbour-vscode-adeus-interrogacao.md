---
slug: debug-linha-a-linha-xharbour-vscode-adeus-interrogacao
title: "Depuración línea por línea de xHarbour en VS Code: ¿adiós a?"
authors: bruno-silva
tags: [ia, claude-code, harbour, vscode, debug]
---

Desde 2020, cuando comencé con xHarbour, el código de depuración era así: poner un `?` en medio del código, compilar, ejecutar, ver el valor, eliminar el `?`, compilar nuevamente. Repita hasta que encuentre el problema. Hoy puse un punto de interrupción en VS Code, presioné F5 y voy línea por línea mirando las variables. No parece mucho para quienes programan en Java o Python, pero para quienes viven con un ERP heredado, esto les cambia el día. 🐞

{/* truncate */}

**Si quieres ir directamente a cómo configurar, ve al apartado: [Cómo estuvo el día a día](#como-ficou-o-dia-a-dia).**

Hay otros artículos donde escribo sobre lo que construí con IA en 2026. En los anteriores hablé sobre los componentes [](./2026-10-17-ia-aprendeu-xharbour-lendo-codigo-componentes.md) y la [economía de código en una pantalla ](./2026-10-24-quanto-codigo-deixei-de-escrever-mesma-tela-antes-e-depois.md) real.

## Como era antes {/* #como-era-antes */}

Cualquiera que trabaje con xHarbour y FiveWin en un proyecto grande probablemente conozca este ritual:

```xbase
FUNCTION CalculaTaxa( nValor, nDias )

   LOCAL nTaxa := BuscaTaxa( nDias )

   ? "nTaxa:", nTaxa              // pra ver o valor...
   MsgInfo( cValToChar( nValor ) ) // ...ou assim, numa janelinha

   nValor := nValor * ( 1 + nTaxa / 100 )

RETURN nValor
```

Y el flujo era siempre el mismo:

1. Coloque el `?` (o un `MsgInfo`, o un `Alert`) donde pensaba que estaba el problema.
2. Compile el código fuente y vincule el ejecutable completo.
3. Abra el sistema, inicie sesión, navegue hasta la pantalla, repita el paso que da el error.
4. Vea el valor. La mayoría de las veces resulta que el problema estaba en otra parte.
5. Regrese al paso 1.
6. Al final, **recuerda eliminar todos los `?`** antes de entrar en producción (y no, no siempre nos acordamos jajaja).

> Aquí hay una observación importante porque ya existían otros métodos para realizar la depuración línea por línea en VS Code, pero cuando los configuramos en el proyecto ERP real, creado hace mucho tiempo (mucho antes de que existiera VS Code), no funcionaron como se esperaba. Siempre había una dificultad y no navegaba línea por línea, ni inspeccionaba, al final no funcionó como me gustaría, como otros lenguajes modernos.

En un ERP con miles de fuentes, cada turno como este cuesta minutos, por no decir mucho más. Una investigación un poco más difícil le costaría el día.

## ¿Por qué no utilicé el depurador? {/* #por-que-não-usava-o-debugger */}

La extensión de Harbor para VS Code incluso tenía un depurador. El problema es que **no funcionó correctamente en nuestro entorno**: xHarbour 1.2.3 (una compilación de 2020), compilador Borland, FiveWin 20.02. Los puntos de interrupción parecían no válidos, el programa no se detuvo donde debía o se detuvo en cada línea. El autor original tampoco mantuvo la extensión, por lo que no había nadie a quien recurrir.

## Lo que descubrió la IA {/* #o-que-a-ia-descobriu */}

Aquí nuevamente la IA brilló al leer el código. El depurador funciona así: dentro de su programa hay un módulo Harbour, `dbg_lib.prg`, que se comunica con VS Code a través de un socket local (puerto 6110). VS Code dice "detente en la línea 42", "siguiente línea", "dame las variables" y el módulo responde.

![Diagrama: VS Code con la extensión Harbour habla a través del socket 127.0.0.1:6110 con el ejecutable de depuración, que tiene dbg_lib.prg dentro y usa la API hb_dbg_* de xHarbour. La compilación de depuración genera este ejecutable por separado y la compilación de producción continúa generando el mismo ejecutable que antes.](/img/serie-ia-xharbour/debug-linha-a-linha.svg)

Al leer las fuentes originales de `dbg_lib.prg` y xHarbour, la IA encontró las razones por las que no funcionó:

- **El módulo dependía de una función interna que en nuestra compilación no devolvió lo que esperaba.** Para saber si una línea podía tener un punto de interrupción, solicitó la lista de módulos para la VM usando una ruta que, en xHarbour 1.2.3, devuelve vacía. Resultado: cada punto de interrupción era "no válido". La solución fue reescribir esta parte usando la API de depuración nativa de xHarbour (`hb_dbg_GetSourceFiles`, `hb_dbg_IsValidStopLine`).
- **El módulo en sí no se puede compilar con información de depuración** (`/b`); de lo contrario, intenta depurarse y el enlace se rompe. Consiguió un `#pragma -b-` en la cima.
- **El compilador no define `__XHARBOUR__` en el preprocesador `.prg`** en esta compilación, solo en el nivel C. Sin pasar `/D__XHARBOUR__` en la compilación, el código tomó la ruta Harbour y no se vinculó.
- **Una llamada "inofensiva" provocó una parada en cada línea.** La VM interpretó que forzar la activación del depurador desde el principio era "el usuario presionó detener", en todas las líneas. La regla permaneció: dejar que la VM active el depurador cuando haya un motivo.

> *Estos cuatro ítems parecen simples escritos así, pero cada uno fue una investigación. Hubo una sesión completa de "compilar, ejecutar, no detenerse en el punto de interrupción, leer la fuente de la VM, intentarlo de nuevo". La diferencia con mi ritual `?` es que la IA estaba dando estas vueltas y yo estaba comprobando y probando.*

## Sin interrumpir la producción {/* #sem-quebrar-a-produção */}

Una exigencia mía desde el principio: **la producción no pudo cambiar nada**. Todo el equipo compila el sistema con el mismo `.bat` de siempre, y cualquiera que no utilice VS Code no se verá afectado.

Entonces había dos variantes una al lado de la otra:

| | Producción | Depurar |
| :-- | :-- | :-- |
| Comando | `Build_ALL.bat` / `LinkerEXE.bat` | `Build_ALL.bat DEBUG` / `LinkerEXE.bat DEBUG` |
| Objetos | `obj\` | `obj_dbg\` |
| Ejecutable | `ERP.EXE` (igual que antes, bit por bit) | `ERP_DBG.EXE` (con `dbg_lib.prg` y `/b`) |

Y una trampa más que se convirtió en regla en el `AGENTS.md`: el `.bat` **debe** tener un final de línea CRLF. Con LF (el valor predeterminado en Linux, donde se ejecuta la IA) el CMD de Windows no encuentra las etiquetas `CALL :LABEL` y el script simplemente no funciona, sin un mensaje claro.

## Cómo fue el día a día {/* #como-ficou-o-dia-a-dia */}

1. Abra el `.prg` y haga clic en el borde de la línea para establecer el punto de interrupción (el punto rojo).
2. Presiono **F5** y elijo "ERP DEBUG línea por línea".
3. Antes de abrir, la tarea previa al lanzamiento compila **solo lo que cambió** y vincula el ejecutable de depuración.
4. El sistema se abre; Voy a la pantalla; se detiene en mi línea.

```json
{
  "type": "harbour-dbg",
  "request": "launch",
  "name": "ERP DEBUG linha a linha",
  "program": "${workspaceFolder}\\ERP_DBG.EXE",
  "stopOnEntry": false,
  "terminalType": "none",
  "preLaunchTask": "Compile DEBUG",
  "workingDir": "${workspaceFolder}\\",
  "sourcePaths": [
    "${workspaceFolder}\\"
  ]
}
```

Con el programa detenido:

| Clave | Hacer |
| :---- | :-- |
| **F10** | Siguiente línea |
| **F11** | Ingrese la función de línea |
| **Mayús+F11** | Sale del rol actual |
| **F5** | Continúa hasta el próximo punto de interrupción |
| **Mayús+F5** | A la depuración |

Y el panel **Variables** muestra solo los `LOCAL`, `STATIC`, `PRIVATE` y `PUBLIC`, la **Inspección** evalúa cualquier expresión (`aLista[1,2]`, `oCliente:cCPF`), al pasar el cursor sobre una variable se muestra el valor y la **Pila de llamadas** muestra quién llamó a quién. Sin ningún `?`.

## Lo que aún no es perfecto {/* #o-que-ainda-não-é-perfeito */}

- El ejecutable de depuración es más lento que el de producción (tiene dentro el agente de depuración y la información de línea). No debe usarse en su lugar.
- ¿Cambiaste una `.ch`? La compilación incremental no se da cuenta; Tienes que ejecutar la versión de depuración completa.
- Existe un punto de interrupción condicional, pero se ha probado poco en nuestro entorno.
- No hay "editar y continuar": el código cambió, deténgase, presione F5 nuevamente.

## Los números {/* #os-números */}

| Qué | Cantidad |
| :---- | :------------ |
| Archivos modificados | 8 |
| Cambiar al ejecutable de producción | ninguno |

Las líneas, separadas:

| Líneas | Código | Comentarios y documentación | En blanco | Totales |
| :----- | -----: | -----: | -----: | -----: |
| Insertado en total (8 archivos) | 1.833 | 1.074 | 399 | 3.306 |
| `dbg_lib.prg` adaptado | 1.437 | 138 | 78 | 1.653 |
| Guía de uso (`DEBUG.md`) | 0 | 210 | 73 | 283 |

## Mi impresión {/* #minha-impressão */}

Este fue el trabajo que me dio la sensación más "wow". No porque el código sea grande, sino porque es el tipo de problema que nunca tendría tiempo de investigar: leer el código fuente de la VM xHarbour, comprender un protocolo de depuración y descubrir por qué una función interna vuelve vacía en una compilación específica de 2020. Además, esta fue la tercera vez que intenté configurar una depuración decente para el proyecto ERP. La IA hizo la excavación; Hice las preguntas correctas y probé cada hipótesis del sistema de forma real.

Aquí hay un consejo para aquellos que todavía están en el equipo `?`: pueden realizar una depuración real en xHarbour. Simplemente no espere que funcione por sí solo en el primer F5. 😅
