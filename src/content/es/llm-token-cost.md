---
title: Calculadora de tokens LLM y API | CalcuDay
description: Calcula el coste por token de modelos LLM y API. Compara precios de GPT, Claude, Gemini y DeepSeek incluyendo descuentos por caché y modo batch.
h1: Coste de tokens LLM y API de IA
lead: Describe una petición típica y cuántas veces se repite. La calculadora pone precio a esa misma carga en 32 modelos actuales de OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon y Meta antes de que llegue la factura.
---
## how | Cómo se usa
1. Elige el modelo que piensas usar e indica cuántos tokens envía cada petición (instrucciones, documentos, historial) y cuántos recibe como respuesta.
2. Fija las peticiones diarias y los días activos del mes. Si parte del prompt se repite, indica qué porcentaje sale de la caché; para tareas sin prisa, activa la tarifa batch.
3. Revisa las tarjetas y el gráfico de barras: todos los modelos procesan la misma carga, así que la comparación es justa. La tabla muestra las tarifas por millón de tokens.

## formula | Cómo se calcula
Los proveedores cobran por separado la entrada y la salida, por millón de tokens. La entrada leída de la caché cuesta mucho menos:

```
coste por petición = (entrada × (1 − parte en caché) × precio de entrada
                    + entrada × parte en caché × precio de caché
                    + salida × precio de salida) ÷ 1.000.000
coste mensual      = coste por petición × peticiones al día × días
batch / horas valle = coste mensual × 0,5
```

Algunos modelos pasan a una tarifa más cara cuando un prompt supera cierto tamaño: Gemini 3.1 Pro desde 200.000 tokens y Claude Haiku 5.5 desde 100.000. La herramienta aplica la tarifa correcta según tu entrada. Todos los precios viven en un único archivo con fecha, visible bajo los resultados.

## example | Ejemplo: un chatbot de atención al cliente con Claude Sonnet 5.5
Cada respuesta lee **3.000 tokens de entrada** y escribe **800**. Con **2.000 peticiones diarias** durante 30 días salen 60.000 llamadas y **228 millones de tokens al mes**.

Con Claude Sonnet 5.5 (2 $ de entrada y 10 $ de salida por millón), cada petición cuesta 0,014 $: **840 $ al mes** o **14 $ por cada 1.000 peticiones**. La salida es solo una quinta parte de los tokens, pero supone el **57,1 % de la factura**.

Si la mitad del prompt se sirve desde caché, el mes baja a **669 $**; con la API batch queda en **420 $**. La misma carga costaría unos 1.680 $ con Opus 5.5 y solo 34,20 $ con el modelo más barato, Ministral 3 8B.

### Efecto de la caché y el modo batch (Claude Sonnet 5.5 · 60.000 llamadas/mes)
Con **3.000 tokens de entrada**, **800 de salida**, tarifa de caché de **0,10 $/M** y descuento batch del **50 %**:

| Escenario | Coste por 1.000 llamadas | Coste mensual | Ahorro frente a tarifa normal |
| --- | --- | --- | --- |
| Sin caché (tarifa normal) | 14,00 $ | 840,00 $ | — |
| 50 % en caché | 11,15 $ | 669,00 $ | −20,4 % |
| 80 % en caché | 9,44 $ | 566,40 $ | −32,6 % |
| Sin caché + batch (−50 %) | 7,00 $ | 420,00 $ | −50,0 % |
| 50 % en caché + batch (−50 %) | 5,58 $ | 334,50 $ | −60,2 % |

## tips | Consejos para ahorrar
- Recorta primero la salida: pide respuestas breves y estructuradas. Cada token de salida ahorrado equivale a entre tres y seis de entrada.
- Coloca al principio la parte larga y fija del prompt y mantenla idéntica entre llamadas para que la caché funcione.
- Envía las consultas sencillas a un modelo pequeño y solo las difíciles al grande; esa división suele reducir el gasto a un tercio.
- Si valoras desplegar un modelo propio, compara con la [calculadora de VRAM de GPU para LLM](/es/calculadora-vram-gpu-llm/) y revisa el margen por cliente en la [calculadora SaaS de churn, LTV y valoración](/es/calculadora-saas-churn-ltv-valoracion/).

## faq | Preguntas frecuentes
### ¿Cuántos tokens ocupa una palabra en español?
El español suele necesitar algo más de tokens que el inglés, en torno a 1,3–1,6 por palabra. Cada proveedor usa su propio tokenizador, así que mide algunas peticiones reales.

### ¿Se cobran los tokens de razonamiento?
Sí. Los cuatro proveedores facturan el razonamiento oculto como salida. Súmalo a los tokens de salida si usas modelos que piensan antes de responder.

### ¿Incluyen IVA los precios?
No. Son precios de lista en dólares sin impuestos. Una empresa en la UE suele aplicar la inversión del sujeto pasivo.

### ¿Por qué DeepSeek es más barato de noche?
DeepSeek cobra la mitad fuera de sus horas punta. La opción batch / horas valle simula ese caso.

### ¿Cómo reduce la factura el prompt caching?
Cuando envías un prefijo fijo idéntico en varias llamadas (instrucciones de sistema, documentación o ejemplos), los proveedores cobran solo una fracción de la tarifa normal por leerlo de caché. En flujos con prompts largos repetidos, el ahorro suele rondar entre el 20 % y más del 30 % del gasto mensual.

### ¿Cambia el precio por token si el prompt es muy largo?
Sí. Algunos modelos aplican un tramo superior al superar un umbral de contexto, como ocurre con Gemini 3.1 Pro desde 200.000 tokens y Claude Haiku 5.5 desde 100.000. La calculadora detecta automáticamente ese cambio según la entrada que introduzcas.
