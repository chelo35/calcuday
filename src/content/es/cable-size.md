---
title: Calcular sección de cable y caída de tensión | CalcuDay
description: Calcula la sección de cable en mm² o AWG según la corriente, longitud y caída de tensión. Incluye opciones para cobre, aluminio, monofásico y trifásico.
h1: Calculadora de sección de cable
lead: Un cable tiene que soportar la corriente sin calentarse y entregar suficiente tensión al final de la línea. En tiradas largas, la caída de tensión es la que suele mandar.
---
## how | Cómo se usa
1. Elige el tipo de circuito: monofásico, trifásico o corriente continua para baterías o placas solares.
2. Indica la tensión, la carga en amperios o vatios y la longitud del cable (solo ida). Selecciona cobre o aluminio.
3. Fija la caída de tensión admisible, a menudo el 3 %. El resultado es la menor sección normalizada que cumple las dos condiciones.

## formula | Fórmulas
La caída se calcula con la resistencia del conductor a temperatura de servicio:

```
corriente      I = P ÷ (U × cos φ)          (trifásico: × √3)
caída         ΔU = k × L × I × ρ × cos φ ÷ S
               k = 2 en monofásico y continua, √3 en trifásico
               ρ = 0,0209 Ω·mm²/m cobre, 0,0339 aluminio
pérdidas       = I² × resistencia de los conductores
elección       = menor sección con Iz ≥ I y ΔU ≤ límite
```

Las intensidades admisibles siguen la norma UNE-HD 60364-5-52, método C, con dos o tres conductores cargados.

## example | Ejemplo: enchufes en un trastero a 30 m
Un trastero a **30 m** del cuadro consume **16 A** a **230 V**. Por calentamiento bastaría 2,5 mm², pero la caída sería del 3,49 %.

Con **4 mm²** baja al **2,18 %**, unos 5 V, y el cable pierde unos 80 W en calor. Equivale aproximadamente a un AWG 12.

Si el mismo circuito fuera de **aluminio**, haría falta **6 mm²** para quedarse en un 2,36 %.

### Comparativa de caída de tensión (230 V · 16 A · 30 m solo ida · cos φ = 1)
| Sección | Caída cobre (V / %) | Pérdidas cobre | Caída aluminio (V / %) | Cumple límite 3 % (Cu / Al) |
| --- | --- | --- | --- | --- |
| 1,5 mm² | 13,38 V (5,82 %) | 214 W | 21,70 V (9,43 %) | No / No |
| 2,5 mm² | 8,03 V (3,49 %) | 128 W | 13,02 V (5,66 %) | No / No |
| 4,0 mm² | 5,02 V (2,18 %) | 80 W | 8,14 V (3,54 %) | Sí / No |
| 6,0 mm² | 3,34 V (1,45 %) | 54 W | 5,42 V (2,36 %) | Sí / Sí |
| 10,0 mm² | 2,01 V (0,87 %) | 32 W | 3,25 V (1,41 %) | Sí / Sí |

## tips | Consejos
- Mide el recorrido real del cable, con subidas y bajadas, no la distancia en línea recta.
- Varios cables agrupados o una temperatura ambiente alta reducen mucho la intensidad admisible.
- La sección debe corresponder siempre al magnetotérmico. Ante la duda, consulta a un instalador autorizado.
- Para relacionar potencia, tensión y corriente usa la [calculadora de la ley de Ohm](/es/calculadora-ley-de-ohm/), revisa el consumo en la [calculadora de electrodomésticos](/es/calculadora-consumo-electrico-electrodomesticos/) y estima tu instalación en la [calculadora de placas solares](/es/calculadora-rentabilidad-placas-solares/).

## faq | Preguntas frecuentes
### ¿Qué caída de tensión permite el REBT?
La ITC-BT-19 admite un 3 % en alumbrado y un 5 % en los demás usos para viviendas, contado desde la acometida.

### ¿Por qué solo la longitud de ida?
El factor k ya incluye el conductor de vuelta.

### ¿Sirve para fotovoltaica?
Sí. Elige corriente continua; en los strings de placas se suele buscar un 1,5 % de pérdidas como máximo.

### ¿Cómo elegir la sección del cable entre cobre y aluminio?
El aluminio tiene mayor resistividad que el cobre (0,0339 frente a 0,0209 Ω·mm²/m a temperatura de servicio), por lo que para una misma longitud y caída máxima suele exigir un escalón superior de sección en mm².

### ¿Qué diferencia hay al calcular un circuito monofásico o trifásico?
En monofásico y corriente continua el factor de recorrido es k = 2 (ida y vuelta), mientras que en trifásico equilibrado es k = √3 y la corriente por fase se reduce dividiendo la potencia entre √3 × U × cos φ.
