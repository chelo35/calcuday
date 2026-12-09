---
title: Calculadora de horas trabajadas – horas entre dos horas y registro de jornada | CalcuDay
description: Calcula las horas y minutos entre dos horas, suma la jornada semanal con descansos y turnos de noche, pasa a horas decimales y calcula horas extra y pago.
h1: Calculadora de horas trabajadas
lead: ¿Cuántas horas hay de 8:00 a 17:30 quitando la comida? Escribe una jornada por línea y obtén el total en horas y minutos, en decimal, las horas extra y lo que cobras.
---
## how | Cómo usarla
1. Escribe cada jornada en una línea, con una etiqueta si quieres: “Lun 08:00 - 17:00”. También valen 8.00, 8h00 o 0800. Para una sola diferencia de horas basta una línea.
2. Indica el descanso no pagado y a partir de qué duración se aplica. El redondeo a 5, 6, 10 o 15 minutos imita las reglas de fichaje habituales.
3. En “Horas extra y pago” pon la jornada semanal, el precio de la hora y el coeficiente de la hora extra.

## formula | Fórmula
```
tramo       = salida − entrada          (+24 h si la salida es antes)
trabajado   = tramo − descanso           (solo en jornadas largas)
decimal     = minutos ÷ 60               7 h 45 min = 7,75 h
horas extra = total − jornada semanal
pago        = horas ordinarias × precio + extra × precio × coeficiente
```
Si la salida es anterior a la entrada, la jornada cruza la medianoche: de 22:00 a 06:00 son ocho horas.

## example | Ejemplo: una semana de oficina
De lunes a jueves de 8:00 a 17:00 (el miércoles hasta las 17:30) y el viernes de 8:00 a 15:00, con una hora de comida.

Total: **38 h 30 min**, o **38,5 horas decimales**, con 7,7 horas de media al día. No hay horas extra con jornada de 40 horas y, a **12 € la hora**, la semana suma **462 €**.

## tips | Consejos
- La jornada máxima es de 40 horas semanales de promedio anual y nueve horas diarias de trabajo efectivo, salvo convenio.
- Con jornadas de más de seis horas seguidas corresponde un descanso de al menos 15 minutos.
- El registro diario de jornada es obligatorio desde 2019. Llevar tu propio control ayuda a revisar la nómina.

## faq | Preguntas frecuentes
### ¿Cómo paso minutos a horas decimales?
Divide entre 60: 15 minutos son 0,25 h, 30 son 0,5 h y 45 son 0,75 h.

### ¿Sirve para turnos de noche?
Sí. Si la salida es antes que la entrada, la calculadora entiende que la jornada pasa de medianoche.

### ¿Puedo pegar las horas desde una hoja de cálculo?
Sí, siempre que cada fila tenga una hora de entrada y otra de salida.
