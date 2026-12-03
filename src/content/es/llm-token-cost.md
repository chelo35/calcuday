---
title: Calculadora de coste de tokens LLM y API – OpenAI, Claude, Gemini, Grok, DeepSeek | CalcuDay
description: Calcula la factura mensual de una API de IA a partir de los tokens por petición y el tráfico. Compara precios de GPT, Claude, Gemini y DeepSeek con caché y descuento batch.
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

Si la mitad del prompt se sirve desde caché, el mes baja a **669 $**; con la API batch queda en **420 $**. La misma carga costaría unos 1.680 $ con Opus 5.5 y 42 $ con los modelos pequeños más baratos (GPT-6 Luna y Claude Haiku 5.5 empatan).

## tips | Consejos para ahorrar
- Recorta primero la salida: pide respuestas breves y estructuradas. Cada token de salida ahorrado equivale a entre tres y seis de entrada.
- Coloca al principio la parte larga y fija del prompt y mantenla idéntica entre llamadas para que la caché funcione.
- Envía las consultas sencillas a un modelo pequeño y solo las difíciles al grande; esa división suele reducir el gasto a un tercio.

## faq | Preguntas frecuentes
### ¿Cuántos tokens ocupa una palabra en español?
El español suele necesitar algo más de tokens que el inglés, en torno a 1,3–1,6 por palabra. Cada proveedor usa su propio tokenizador, así que mide algunas peticiones reales.

### ¿Se cobran los tokens de razonamiento?
Sí. Los cuatro proveedores facturan el razonamiento oculto como salida. Súmalo a los tokens de salida si usas modelos que piensan antes de responder.

### ¿Incluyen IVA los precios?
No. Son precios de lista en dólares sin impuestos. Una empresa en la UE suele aplicar la inversión del sujeto pasivo.

### ¿Por qué DeepSeek es más barato de noche?
DeepSeek cobra la mitad fuera de sus horas punta. La opción batch / horas valle simula ese caso.
