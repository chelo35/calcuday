---
title: Calcular pendiente y superficie de tejado | CalcuDay
description: Obtén la superficie real de tu tejado, la altura de la cumbrera y el presupuesto de materiales según la pendiente y el tipo de tejado que elijas.
h1: Calculadora de pendiente y superficie de tejado
lead: Un tejado inclinado siempre es más grande que la planta que cubre. Indica la planta del edificio y la pendiente y obtén la superficie real y la lista de materiales para tejados a una, dos o cuatro aguas.
---
## how | Cómo se usa
1. Elige el tipo de tejado e introduce el largo, el ancho y el vuelo del alero.
2. Escribe la pendiente en grados o en porcentaje; la primera tarjeta la convierte a la otra unidad.
3. En «Materiales y precios» ajusta las tejas por m², el tamaño del rollo de lámina, los caballetes y los precios.

## formula | Cálculo
Con una pendiente única, la superficie depende solo de la planta y del ángulo:

```
ángulo α        = grados o arctan(porcentaje ÷ 100)
planta          = (largo + 2 × vuelo) × (ancho + 2 × vuelo)
superficie      = planta ÷ cos α
altura cumbrera = medio ancho × tan α       (a un agua: ancho completo)
faldón          = medio ancho ÷ cos α
limatesa        = √(2 × medio ancho² + altura²)
tejas           = superficie × (1 + merma) × tejas por m²
```

Vale también para cuatro aguas: los faldones de los extremos tienen la misma pendiente y aumentan la superficie en la misma proporción.

## example | Ejemplo: vivienda de 10 × 8 m a dos aguas
Con un vuelo de **50 cm**, la planta pasa a 11 × 9 m, es decir, 99 m². Con una pendiente de **30°** el tejado mide **114,3 m²**.

A 12 tejas por m² y un 10 % de merma necesitas **1.509 tejas** y **dos rollos** de lámina de 75 m², unos **1.478 €** de material a 0,90 € la teja.

La cumbrera queda a **2,60 m** sobre el alero y cada faldón mide **5,20 m**. Hay 22 m de alero para los canalones.

### Referencia por inclinación (planta de 11 × 9 m = 99 m² · 12 tejas/m² · +10 % merma)
| Pendiente (°) | Pendiente (%) | Superficie real | Altura cumbrera | Longitud faldón | Tejas estimadas |
| --- | --- | --- | --- | --- | --- |
| 15° | 26,8 % | 102,5 m² | 1,21 m | 4,66 m | 1.353 uds |
| 20° | 36,4 % | 105,4 m² | 1,64 m | 4,79 m | 1.391 uds |
| 25° | 46,6 % | 109,2 m² | 2,10 m | 4,97 m | 1.442 uds |
| 30° | 57,7 % | 114,3 m² | 2,60 m | 5,20 m | 1.509 uds |
| 35° | 70,0 % | 120,9 m² | 3,15 m | 5,49 m | 1.596 uds |
| 40° | 83,9 % | 129,2 m² | 3,78 m | 5,87 m | 1.706 uds |

## tips | Consejos
- Respeta la pendiente mínima de la teja que elijas; la teja curva suele pedir más que la plana.
- Buhardillas, limahoyas y chimeneas aumentan los cortes: usa un 15 % de merma.
- El número de tejas por m² va de unas 10 a más de 20 según el modelo. Confírmalo en la ficha técnica.
- Si además estás planificando otras pendientes o instalaciones en cubierta, consulta la [calculadora de pendiente en grados y porcentaje](/es/calculadora-pendiente-grados-porcentaje/), la [calculadora de rentabilidad de placas solares](/es/calculadora-rentabilidad-placas-solares/) y la [calculadora de escaleras](/es/calculadora-escaleras/).

## faq | Preguntas frecuentes
### ¿Cómo paso de grados a porcentaje?
Porcentaje = tan(grados) × 100. 30° son un 57,7 %, 35° un 70 % y 45° un 100 %.

### ¿Se incluye el vuelo del alero?
Sí. El alero también se cubre, así que cuenta en las cantidades.

### ¿Un tejado a cuatro aguas tiene más superficie?
Con la misma pendiente y el mismo vuelo, no: la superficie es igual. Cambian las limatesas, la cumbrera y los cortes.

### ¿Qué porcentaje de merma conviene aplicar al pedir las tejas?
Para faldones rectos y sencillos suele bastar un 10 % extra. Si el tejado tiene buhardillas, limahoyas, chimeneas o ventanas de cubierta que multiplican los cortes, sube el margen al 15 %.

### ¿Cómo se calcula la altura de la cumbrera?
En una cubierta a dos aguas simétrica, multiplica la mitad del ancho total (incluido el vuelo de los aleros) por la tangente del ángulo de inclinación. En un tejado a un agua se utiliza el ancho completo.
