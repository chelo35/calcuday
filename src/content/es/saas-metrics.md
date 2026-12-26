---
title: Calculadora SaaS: churn, LTV y CAC | CalcuDay
description: Calcula rentabilidad SaaS, ARR, LTV, LTV:CAC, churn y retención neta de ingresos. Proyecta el MRR y valora tu empresa con un múltiplo de ARR.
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

### Sensibilidad al churn mensual (400 clientes · 60 €/mes · 40 altas/mes · 5× ARR)
| Churn mensual | LTV | LTV:CAC (450 €) | Techo de clientes | Clientes mes 24 | ARR mes 24 | Valoración (5× ARR) |
| --- | --- | --- | --- | --- | --- | --- |
| 1,5 % | 3.200 € | 7,1 | 2.667 | 1.090 | 996.098 € | 4,98 M€ |
| 2,0 % | 2.400 € | 5,3 | 2.000 | 1.015 | 927.695 € | 4,64 M€ |
| 3,0 % | 1.600 € | 3,6 | 1.333 | 884 | 808.170 € | 4,04 M€ |
| 5,0 % | 960 € | 2,1 | 800 | 683 | 624.592 € | 3,12 M€ |

## tips | Palancas de mejora
- Ataca el churn antes de comprar crecimiento: cada punto menos sube a la vez el LTV y el techo de clientes.
- Apunta a un LTV:CAC de 3 o más y a recuperar el CAC en menos de 12 meses; por debajo, crecer quema más caja de la que devuelve.
- Los planes anuales con descuento reducen el churn y adelantan el cobro.
- Si tu SaaS integra IA o vídeo, calcula los costes de infraestructura con la [calculadora de tokens LLM y API](/es/calculadora-coste-tokens-llm-api/), la [calculadora de VRAM de GPU para LLM](/es/calculadora-vram-gpu-llm/) y la [calculadora de bitrate de vídeo](/es/calculadora-bitrate-video-almacenamiento/).

## faq | Preguntas frecuentes
### ¿Qué churn mensual es normal?
En SaaS para pequeñas empresas es habitual un 3–5 % mensual; las herramientas para empresas medianas apuntan al 1–2 % y los contratos corporativos suelen quedar por debajo del 1 %.

### ¿Churn de clientes o churn de ingresos?
El primero cuenta clientes perdidos; el segundo, MRR perdido. Con expansión, el churn de ingresos puede ser negativo aunque se vayan clientes.

### ¿Qué múltiplo de valoración uso?
Depende del crecimiento, la retención, los márgenes y el mercado. Las operaciones privadas de SaaS suelen cerrarse entre 3 y 8 veces el ARR; las empresas que crecen rápido con un NRR superior al 110 % logran más.

### ¿Por qué el LTV no incluye la expansión?
La fórmula sencilla mantiene el LTV prudente. La expansión sí está en la proyección del MRR, el NRR y la valoración.

### ¿Cómo aumentar el LTV en una empresa SaaS?
Las tres palancas directas son reducir el churn mensual (onboarding sólido, soporte proactivo y planes anuales), mejorar el margen bruto (por ejemplo, optimizando costes de servidor o de API) y elevar el ingreso medio por cliente (ARPA) mediante ventas adicionales o planes por uso.

### ¿Cuál es el techo natural de crecimiento de clientes?
Cuando las bajas mensuales igualan las altas nuevas, la base de clientes se estanca. Se calcula dividiendo las altas mensuales entre el churn mensual: con 40 clientes nuevos al mes y un 3 % de churn, el techo ronda los 1.333 clientes; reducir el churn a la mitad duplica ese límite sin gastar más en adquisición.
