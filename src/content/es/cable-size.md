---
title: Calculadora de sección de cable y caída de tensión | CalcuDay
description: Calcula la sección de cable en mm² según la corriente, la longitud y la caída de tensión admisible, en cobre o aluminio, monofásico, trifásico o corriente continua, con su equivalente AWG.
h1: Sección de cable y caída de tensión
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

## tips | Consejos
- Mide el recorrido real del cable, con subidas y bajadas, no la distancia en línea recta.
- Varios cables agrupados o una temperatura ambiente alta reducen mucho la intensidad admisible.
- La sección debe corresponder siempre al magnetotérmico. Ante la duda, consulta a un instalador autorizado.

## faq | Preguntas frecuentes
### ¿Qué caída de tensión permite el REBT?
La ITC-BT-19 admite un 3 % en alumbrado y un 5 % en los demás usos para viviendas, contado desde la acometida.

### ¿Por qué solo la longitud de ida?
El factor k ya incluye el conductor de vuelta.

### ¿Sirve para fotovoltaica?
Sí. Elige corriente continua; en los strings de placas se suele buscar un 1,5 % de pérdidas como máximo.
