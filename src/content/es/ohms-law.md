---
title: Calculadora de ley de Ohm y potencia | CalcuDay
description: Calculadora de ley de Ohm para hallar V, I, R y P. Incluye esquema del circuito, conversiones a mA o kΩ y la rueda de las 12 fórmulas.
h1: Calculadora de la ley de Ohm
lead: Cuatro magnitudes y dos ecuaciones. Da dos valores y la calculadora obtiene el resto, además de la corriente que haría falta para la misma potencia a otras tensiones.
---
## how | Cómo se usa
1. Rellena exactamente dos campos, por ejemplo tensión y resistencia, y deja vacíos los otros dos.
2. Lee las cuatro tarjetas: tus datos aparecen como «tu dato» y los valores calculados muestran la fórmula aplicada.
3. Con el esquema, el gráfico de tensión y la rueda de fórmulas puedes repetir el cálculo a mano.

## formula | Las dos leyes
Todo sale de dos relaciones:

```
ley de Ohm    V = I × R
potencia      P = V × I
combinadas    P = I² × R = V² ÷ R
              I = √(P ÷ R)     V = √(P × R)
```

Unidades: voltio (V), amperio (A), ohmio (Ω) y vatio (W). Los valores muy pequeños o muy grandes se muestran con prefijo, como 20 mA o 4,7 kΩ.

## example | Ejemplo: resistencia calefactora a 12 V
Una resistencia de **6 Ω** se conecta a una batería de **12 V**. Circulan 12 ÷ 6 = **2 A** y la potencia es 12² ÷ 6 = **24 W**, que se convierten en calor.

Esos mismos 24 W requerirían 4,8 A a **5 V**, pero solo 104 mA a 230 V. Por eso una tensión mayor permite cables más finos.

Otro caso: un hervidor de **2.000 W** conectado a **230 V** consume **8,7 A**, y su resistencia en caliente es de unos **26,5 Ω**.

### Comparativa rápida de corriente y resistencia
| Caso práctico | Tensión (V) | Potencia (P) | Intensidad (I) | Resistencia (R) |
| --- | --- | --- | --- | --- |
| USB (5 V, 24 W) | 5 V | 24 W | 4,80 A | 1,0 Ω |
| Batería (12 V, 24 W) | 12 V | 24 W | 2,00 A | 6,0 Ω |
| Sistema 24 V (24 W) | 24 V | 24 W | 1,00 A | 24,0 Ω |
| Red doméstica (230 V, 24 W) | 230 V | 24 W | 104 mA | 2.204,2 Ω |
| Hervidor (230 V, 2.000 W) | 230 V | 2.000 W | 8,70 A | 26,5 Ω |

## tips | Consejos
- La resistencia cambia con la temperatura: un filamento frío mide mucho menos que encendido.
- Elige resistencias con una potencia nominal de al menos el doble de la calculada.
- Para un LED, resta primero su tensión directa y calcula la resistencia en serie con la tensión que queda.
- Completa tu instalación con la [calculadora de sección de cable y caída de tensión](/es/calculadora-seccion-cable-caida-tension/), la [calculadora de consumo eléctrico de electrodomésticos](/es/calculadora-consumo-electrico-electrodomesticos/) y la [calculadora de rentabilidad de placas solares](/es/calculadora-rentabilidad-placas-solares/).

## faq | Preguntas frecuentes
### ¿Vale la ley de Ohm en corriente alterna?
Para cargas puramente resistivas, como estufas, sí. En motores y electrónica entran la impedancia y el factor de potencia.

### ¿Por qué solo dos datos?
Dos magnitudes definen el circuito por completo; una tercera sería redundante o contradictoria.

### ¿Qué es la rueda de la ley de Ohm?
Un resumen de las doce formas de despejar V, I, R y P. La tienes en la tabla bajo los gráficos.

### ¿Cómo se calcula la intensidad en amperios con vatios y voltios?
Divide la potencia en vatios entre la tensión en voltios (I = P ÷ V). Por ejemplo, un aparato de 2.000 W a 230 V pide aproximadamente 8,7 A; si bajas la tensión a 12 V para la misma potencia, la corriente sube a más de 166 A.

### ¿Cómo se convierte entre mA, A, Ω, kΩ y W, kW?
Cada prefijo cambia la escala en un factor de mil: 1 A equivale a 1.000 mA, 1 kΩ equivale a 1.000 Ω y 1 kW equivale a 1.000 W. La calculadora aplica estas conversiones automáticamente para evitar errores de unidades.
