---
title: Calculadora de Días Hábiles y Laborables 2026 | CalcuDay
description: Calcula días hábiles y laborables entre dos fechas en 2026 (España) o el vencimiento tras N días, descontando festivos nacionales y vacaciones.
h1: Contar días hábiles entre fechas
lead: Plazos de entrega, de un contrato o de un proyecto: un festivo en mitad del calendario cambia la cuenta. Introduce dos fechas y obtén los días laborables exactos.
---
## how | Cómo se usa
1. Elige entre contar días hábiles entre dos fechas o calcular la fecha de vencimiento tras un número de días hábiles.
2. Introduce las fechas, el calendario de festivos y qué días son fin de semana.
3. En las opciones, decide si cuenta la fecha final, resta días de vacaciones y fija las horas diarias.

## formula | Cómo se cuenta
El calendario se recorre día a día:

```
días naturales = fin − inicio + 1
días hábiles   = naturales − fines de semana − festivos entre semana − vacaciones
horas          = días hábiles × horas al día
vencimiento    = N-ésimo día hábil, contando el inicio como día 1
```

El Viernes Santo se calcula cada año a partir de la fecha de Pascua.

## example | Ejemplo: primer trimestre de 2027
Un proyecto arranca el lunes **4 de enero de 2027** y termina el miércoles **31 de marzo**: 87 días naturales, 24 de ellos en fin de semana.

Caen dos festivos nacionales: **Epifanía (6 de enero)** y **Viernes Santo (26 de marzo)**. Quedan **61 días hábiles**, es decir, **488 horas** a jornada de ocho.

En modo vencimiento, **30 días hábiles** desde el 4 de enero llevan al **lunes 15 de febrero**: el día de Reyes retrasa la entrega un día.

### Tabla de vencimientos: contar días hábiles desde el 4 de enero de 2027 (España, 8 h/día)
Se descuenta el **6 de enero (Epifanía)** y los fines de semana; el día de inicio cuenta como día 1:

| Días hábiles | Fecha de vencimiento | Horas totales (8 h/día) |
| --- | --- | --- |
| 5 días hábiles | lunes 11 de enero de 2027 | 40 h |
| 10 días hábiles | lunes 18 de enero de 2027 | 80 h |
| 15 días hábiles | lunes 25 de enero de 2027 | 120 h |
| 20 días hábiles | lunes 1 de febrero de 2027 | 160 h |
| 30 días hábiles | lunes 15 de febrero de 2027 | 240 h |
| 45 días hábiles | lunes 8 de marzo de 2027 | 360 h |

### Herramientas relacionadas de jornada y nómina
- Para sumar turnos diarios, pausas y jornada semanal, usa la [calculadora de horas trabajadas](/es/calculadora-horas-trabajadas/).
- Si trabajas fuera de horario o en festivos, estima el recargo en la [calculadora de horas extra](/es/calculadora-horas-extra/).
- Para ver cuánto te queda en cuenta tras IRPF y Seguridad Social, abre la [calculadora de sueldo neto](/es/calculadora-sueldo-neto/).

## tips | Consejos
- Los festivos autonómicos y locales (Jueves Santo en casi toda España, San José, el patrón de tu ciudad) no se incluyen: súmalos como días libres.
- En los plazos administrativos, la Ley 39/2015 excluye sábados, domingos y festivos: usa este modo para calcularlos.
- Si trabajas de lunes a sábado, cambia el fin de semana a «solo domingo».

## faq | Preguntas frecuentes
### ¿Qué festivos se descuentan?
Los nacionales comunes: 1 y 6 de enero, Viernes Santo, 1 de mayo, 15 de agosto, 12 de octubre, 1 de noviembre, 6, 8 y 25 de diciembre.

### ¿Qué pasa si un festivo cae en domingo?
Aquí no se traslada. Si tu comunidad lo pasa al lunes, añádelo como día libre.

### ¿Agosto es hábil a efectos judiciales?
No para la mayoría de actuaciones judiciales, aunque sí para los plazos administrativos y laborales. Resta los días si lo necesitas.

### ¿Qué diferencia hay entre días hábiles y laborables en España?
Para trámites administrativos (Ley 39/2015), los días hábiles excluyen sábados, domingos y festivos. En cambio, los días laborables sí incluyen los sábados salvo que tu convenio fije descanso de lunes a viernes.

### ¿Cómo se calcula el vencimiento tras N días hábiles?
En el modo vencimiento, el contador avanza día a día saltando fines de semana y festivos hasta alcanzar el **N-ésimo día hábil**, contando la fecha de inicio como día 1.

### ¿Cómo se determinan las horas de trabajo totales?
Multiplica los días hábiles resultantes por las horas de tu jornada diaria (por ejemplo, `61 días × 8 h = 488 horas` en el primer trimestre de 2027).

### ¿Qué diferencia hay entre días naturales y días hábiles?
Los **días naturales** cuentan todos los días del calendario sin excepción (`fin − inicio + 1`), incluidos sábados, domingos y festivos. Los **días hábiles** restan fines de semana, festivos entre semana y los días de vacaciones que añadas.

### ¿Cuántos días hábiles hay al año en España?
Un año normal tiene **365 días** (~104 de fin de semana), dejando unos **261 días de lunes a viernes**. Al descontar los **10–12 festivos** nacionales y autonómicos que caen entre semana, quedan aproximadamente **249 a 251 días hábiles** (antes de restar tus vacaciones).
