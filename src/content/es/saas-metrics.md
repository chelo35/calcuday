---
title: Calculadora SaaS de churn, LTV y valoración – MRR y recuperación del CAC | CalcuDay
description: Calcula ARR, valor de vida del cliente (LTV), LTV:CAC, recuperación del CAC y retención neta de ingresos, proyecta el MRR y valora la empresa con un múltiplo de ARR.
h1: SaaS: churn, LTV y valoración
lead: El churn marca en silencio el techo de un negocio de suscripción. Introduce tus clientes y precios para ver la economía unitaria, hacia dónde va el MRR y cuánto podría valer la empresa.
---
## how | Cómo se usa
1. Introduce los clientes de pago, el ingreso mensual medio por cliente (ARPA), el churn mensual y los clientes nuevos que consigues cada mes.
2. Añade la expansión neta (ventas adicionales menos rebajas de plan), el margen bruto y lo que cuesta captar un cliente (CAC).
3. Elige un múltiplo de valoración y un horizonte. Compara la línea del MRR con la de «churn a la mitad» y abre la tabla mensual.

## formula | Las fórmulas SaaS
La proyección avanza mes a mes; la economía unitaria usa fórmulas de equilibrio:

```
MRR               = clientes × ARPA            ARR = MRR × 12
clientes siguientes = clientes × (1 − churn) + clientes nuevos
LTV               = ARPA × margen bruto ÷ churn mensual
LTV:CAC           = LTV ÷ CAC
recuperación CAC  = CAC ÷ (ARPA × margen bruto)   en meses
NRR (anual)       = ((1 − churn) × (1 + expansión))^12
valoración        = ARR al final × múltiplo
```

Como las bajas crecen con la base, el crecimiento se frena hasta que las altas solo compensan el churn. Ese techo es clientes nuevos ÷ churn: 40 al mes con un 3 % de churn se estabilizan cerca de 1.333 clientes.

## example | Ejemplo: un software B2B con 400 clientes
La empresa tiene **400 clientes que pagan 60 € al mes**: 24.000 € de MRR y **288.000 € de ARR**. Pierde un **3 %** de clientes cada mes, gana **40 nuevos**, sube el ingreso por cliente un 1 % mensual y mantiene un margen bruto del 80 %.

Cada cliente deja 48 € de margen al mes y permanece unos 33 meses, así que el **LTV es de 1.600 €**. Con un **CAC de 450 €**, el LTV:CAC es de **3,6** y la captación se recupera en unos **9 meses**. La retención neta de ingresos es del 78,2 % anual.

A los **24 meses** la base ronda los 884 clientes y el ARR alcanza 808.170 €. Con un múltiplo de **5 veces el ARR**, la empresa valdría unos **4,04 millones de euros**. Bajar el churn al 1,5 % duplica el LTV hasta 3.200 € y eleva la valoración a unos 4,98 millones con el mismo esfuerzo comercial.

## tips | Palancas de mejora
- Ataca el churn antes de comprar crecimiento: cada punto menos sube a la vez el LTV y el techo de clientes.
- Apunta a un LTV:CAC de 3 o más y a recuperar el CAC en menos de 12 meses; por debajo, crecer quema más caja de la que devuelve.
- Los planes anuales con descuento reducen el churn y adelantan el cobro.

## faq | Preguntas frecuentes
### ¿Qué churn mensual es normal?
En SaaS para pequeñas empresas es habitual un 3–5 % mensual; las herramientas para empresas medianas apuntan al 1–2 % y los contratos corporativos suelen quedar por debajo del 1 %.

### ¿Churn de clientes o churn de ingresos?
El primero cuenta clientes perdidos; el segundo, MRR perdido. Con expansión, el churn de ingresos puede ser negativo aunque se vayan clientes.

### ¿Qué múltiplo de valoración uso?
Depende del crecimiento, la retención, los márgenes y el mercado. Las operaciones privadas de SaaS suelen cerrarse entre 3 y 8 veces el ARR; las empresas que crecen rápido con un NRR superior al 110 % logran más.

### ¿Por qué el LTV no incluye la expansión?
La fórmula sencilla mantiene el LTV prudente. La expansión sí está en la proyección del MRR, el NRR y la valoración.
