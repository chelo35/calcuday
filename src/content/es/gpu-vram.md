---
title: Calculadora de VRAM GPU para LLM | CalcuDay
description: ¿Cuánta memoria GPU necesita un LLM de 7B a 405B en FP16, FP8 o INT4? Estima tarjetas A100/H100/H200, coste mensual en la nube y velocidad.
h1: VRAM de GPU y servidor para IA
lead: Indica el tamaño del modelo, la precisión y el contexto y verás la memoria de vídeo que necesita un modelo de lenguaje, cuántas GPU harán falta y cuánto cuesta alquilarlas cada mes.
---
## how | Cómo se usa
1. Elige un tamaño de modelo entre 7B y 405B o escribe tu número de parámetros; después, la precisión de los pesos y el uso: inferencia, LoRA o ajuste fino completo.
2. Ajusta el contexto y los usuarios simultáneos. El grupo de arquitectura guarda capas y anchura KV, que las plantillas rellenan con valores típicos.
3. Elige la GPU: su memoria y un precio por hora habitual se rellenan solos. Cámbialo por la oferta de tu proveedor y lee el número de tarjetas y el coste mensual.

## formula | Cómo se estima la VRAM
La memoria total suma cuatro partidas (en GB, parámetros en miles de millones):

```
pesos        = parámetros × bytes por peso   (FP16 = 2, FP8 = 1, INT4 ≈ 0,56)
caché KV     = 2 × capas × anchura KV × bytes KV × contexto × usuarios ÷ 10⁹
entrenamiento = completo: parámetros × (16 − bytes)   LoRA: parámetros × 0,16
total        = (pesos + caché KV + entrenamiento) × (1 + margen)
GPU          = redondeo hacia arriba (total ÷ memoria por GPU)
velocidad    ≈ ancho de banda × GPU × 0,7 ÷ bytes leídos por token
```

El ajuste fino completo con Adam necesita unos 16 bytes por parámetro: pesos, gradientes, dos momentos del optimizador y una copia maestra en FP32. La velocidad es un techo para un único usuario, porque generar cada token obliga a leer todos los pesos de la memoria.

## example | Ejemplo: un modelo de 70B en H100
Un **modelo de 70B en FP16** ocupa **140 GB** solo en pesos. Un contexto de 8.192 tokens para un usuario añade 2,7 GB de caché KV y, con un 10 % de margen, el total llega a **157 GB**: dos **H100 de 80 GB** llenas al 98 %.

A 3,49 $ por hora de GPU, encendidas todo el mes (730 horas), la factura es de **5.095 $**. Cuantizando a **INT4**, la necesidad baja a 46 GB: basta una sola H100, el coste se queda en 2.548 $ y el techo de velocidad sube de unos 33 a 56 tokens por segundo.

Para atender a 32 usuarios a la vez, cada uno con su caché KV, harían falta 248 GB, es decir, cuatro tarjetas.

### Referencia rápida de VRAM solo con pesos (+10 % de margen)
Valores estimados por la fórmula anterior **sin caché KV** (añade la memoria KV según el contexto y los usuarios simultáneos):

| Modelo | FP16 (2 B/peso) | FP8 (1 B/peso) | INT4 (0,56 B/peso) | GPU de 80 GB (FP8 / INT4) |
| --- | --- | --- | --- | --- |
| 8B | 17,6 GB | 8,8 GB | 4,9 GB | 1 / 1 |
| 14B | 30,8 GB | 15,4 GB | 8,6 GB | 1 / 1 |
| 32B | 70,4 GB | 35,2 GB | 19,7 GB | 1 / 1 |
| 70B | 154,0 GB | 77,0 GB | 43,1 GB | 1 / 1 |
| 405B | 891,0 GB | 445,5 GB | 249,5 GB | 6 / 4 |

## tips | Consejos de dimensionamiento
- Deja margen: los servidores de inferencia reservan memoria para agrupar peticiones y una tarjeta al 98 % rechazará prompts largos.
- Prueba FP8 antes que INT4. Reduce la memoria a la mitad casi sin pérdida de calidad; INT4 puede empeorar el razonamiento de los modelos pequeños.
- Con muchos usuarios manda la caché KV: caché en FP8, contextos más cortos o paged attention liberan más memoria que comprar tarjetas mayores.
- Antes de alquilar GPU dedicada, compara el gasto por millón de tokens en la [calculadora de tokens LLM y API](/es/calculadora-coste-tokens-llm-api/) y revisa tu margen en la [calculadora SaaS de churn, LTV y valoración](/es/calculadora-saas-churn-ltv-valoracion/).

## faq | Preguntas frecuentes
### ¿Puedo ejecutar un modelo de 8B en una GPU doméstica?
Sí. En INT4 necesita unos 6 GB, así que una RTX 4090 de 24 GB tiene sitio para contextos largos. En FP16 ronda los 19 GB.

### ¿De dónde salen los precios por hora?
Son medianas de precios bajo demanda recogidas por comparadores de GPU en diciembre de 2026. Las tarifas spot, reservadas o de los grandes proveedores cambian mucho; introduce la tuya.

### ¿Cabe un ajuste fino LoRA en una sola tarjeta?
Normalmente sí. LoRA congela el modelo base y entrena adaptadores pequeños: un 7B necesita unos 18 GB. Con QLoRA caben modelos mayores.

### ¿Es exacta la velocidad en tokens?
No. Es un techo teórico que ignora cómputo, interconexión y software. En la práctica, un usuario obtiene entre el 50 y el 80 % de esa cifra.

### ¿Qué diferencia de memoria hay entre FP8 e INT4?
En FP8 cada peso ocupa 1 byte, dividiendo por dos el requisito de FP16 con una pérdida mínima de calidad. En INT4 baja a unos 0,56 bytes por peso (incluyendo escalas de cuantización), permitiendo alojar un modelo de 70B en una sola GPU de 80 GB, aunque puede penalizar el razonamiento en modelos pequeños.

### ¿Cómo afecta el número de usuarios simultáneos a la VRAM?
Cada usuario activo mantiene su propia caché KV en memoria mientras dura la conversación. Con contextos largos o decenas de sesiones concurrentes, esa caché KV puede superar fácilmente el peso de un modelo pequeño o cuantizado y obligar a añadir más tarjetas.
