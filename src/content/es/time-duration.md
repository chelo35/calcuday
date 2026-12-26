---
title: Calculadora de horas trabajadas | CalcuDay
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

### Desglose de la semana de ejemplo (1 h de comida · 12 €/h)
| Día | Horario | Descanso | Horas netas | Decimal | Importe |
| --- | --- | --- | --- | --- | --- |
| Lunes | 08:00 – 17:00 | 60 min | 8 h 00 min | 8,00 h | 96,00 € |
| Martes | 08:00 – 17:00 | 60 min | 8 h 00 min | 8,00 h | 96,00 € |
| Miércoles | 08:00 – 17:30 | 60 min | 8 h 30 min | 8,50 h | 102,00 € |
| Jueves | 08:00 – 17:00 | 60 min | 8 h 00 min | 8,00 h | 96,00 € |
| Viernes | 08:00 – 15:00 | 60 min | 6 h 00 min | 6,00 h | 72,00 € |
| **Total** | — | **5 h** | **38 h 30 min** | **38,50 h** | **462,00 €** |

## tips | Consejos
- La jornada máxima es de 40 horas semanales de promedio anual y nueve horas diarias de trabajo efectivo, salvo convenio.
- Con jornadas de más de seis horas seguidas corresponde un descanso de al menos 15 minutos.
- El registro diario de jornada es obligatorio desde 2019. Llevar tu propio control ayuda a revisar la nómina.
- Para completar tu control laboral, usa la [calculadora de horas extra](/es/calculadora-horas-extra/), la [calculadora de días hábiles](/es/calculadora-dias-habiles/) y la [calculadora de sueldo neto](/es/calculadora-sueldo-neto/).

## faq | Preguntas frecuentes
### ¿Cómo paso minutos a horas decimales?
Divide entre 60: 15 minutos son 0,25 h, 30 son 0,5 h y 45 son 0,75 h.

### ¿Sirve para turnos de noche?
Sí. Si la salida es antes que la entrada, la calculadora entiende que la jornada pasa de medianoche.

### ¿Puedo pegar las horas desde una hoja de cálculo?
Sí, siempre que cada fila tenga una hora de entrada y otra de salida.

### ¿Cómo se calcula el pago total si hay horas extra?
Multiplica las horas ordinarias hasta tu jornada semanal por el precio normal de la hora, y suma las horas extra multiplicadas por el precio y el coeficiente aplicable según tu convenio (por ejemplo, 1,25 o 1,5). Si la semana no supera la jornada pactada, todas las horas se pagan al tipo ordinario.

### ¿Cuándo se descuenta automáticamente la pausa de comida?
El descanso no pagado solo se resta en las jornadas que superan el umbral mínimo configurado, evitando descontar una hora completa en turnos cortos o medias jornadas.
