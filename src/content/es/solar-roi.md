---
title: Calculadora de rentabilidad de placas solares – amortización | CalcuDay
description: ¿En cuántos años se amortizan las placas solares? Calcula el ahorro a 25 años y la TIR con autoconsumo, compensación de excedentes, pérdida de rendimiento y subida de la luz.
h1: Calculadora de rentabilidad de placas solares
lead: Instalar placas en el tejado es una inversión a largo plazo. Comprueba en qué año empiezas a ganar dinero y cuánto influye aprovechar la energía mientras la produces.
---
## how | Cómo funciona
1. Introduce la potencia en kWp, el precio del presupuesto con IVA e instalación y, si la tienes, la subvención o deducción como porcentaje.
2. Añade la producción anual por kWp de tu zona, tu precio de la luz, lo que te compensa la comercializadora por cada kWh vertido y qué porcentaje autoconsumes.
3. Mira el año de amortización. En la curva de flujo de caja es el punto donde la línea cruza el cero. La tabla muestra producción y ahorro de cada año.

## formula | La fórmula
Se simula cada año por separado para tener en cuenta el desgaste de los paneles y la evolución de precios:

```
producción(a) = kWp × producción por kWp × (1 − pérdida)^(a−1)
ahorro(a)     = (producción × autoconsumo × precio luz
               + producción × excedente × compensación
               − mantenimiento) × (1 + subida)^(a−1)
flujo         = −inversión neta + Σ ahorros
TIR           = tipo de interés que hace cero el valor actual
```

Cada kWh autoconsumido ahorra el precio completo de la luz; el excedente solo descuenta la compensación, unos céntimos. Por eso el autoconsumo marca la diferencia.

## example | Ejemplo: 5 kWp en Andalucía
Una instalación de **5 kWp** cuesta **7.800 €**. Con **1.550 kWh por kWp** produce **7.750 kWh** el primer año. La familia autoconsume la mitad a 0,25 €/kWh y vierte el resto a 0,06 €. Restando 100 € de mantenimiento, ahorra **1.101 €** el primer año.

Con una subida de la luz del 2 % anual y una pérdida del 0,5 % de rendimiento, la inversión se recupera en **6 años y 9 meses**. A los 25 años, la ganancia neta ronda los **25.065 €**: una rentabilidad total del 321 % y una **TIR del 14,9 %**.

Si sube el autoconsumo al 70 % poniendo lavadora y lavavajillas a mediodía, la amortización baja a unos 5 años y 5 meses.

## tips | Consejos
- Pide al menos tres presupuestos y compara el precio por vatio instalado.
- Pregunta en tu ayuntamiento por la bonificación del IBI y del ICIO para autoconsumo.
- Cuenta con cambiar el inversor una vez en la vida de la instalación.

## faq | Preguntas frecuentes
### ¿Qué producción por kWp uso?
Entre 1.200 kWh en el norte y 1.700 kWh en el sur. La herramienta PVGIS de la Comisión Europea da el dato exacto de tu tejado.

### ¿Cómo funciona la compensación de excedentes?
La comercializadora descuenta de tu factura cada kWh vertido a un precio pactado, normalmente entre 0,04 y 0,08 €.

### ¿Merece la pena una batería?
Sube el autoconsumo, pero su coste alarga la amortización. Pruébala sumando su precio y elevando el porcentaje de autoconsumo.
