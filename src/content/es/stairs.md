---
title: Calculadora de escaleras – peldaños, tabica, huella y ángulo | CalcuDay
description: Calcula a partir de la altura entre plantas el número de peldaños, la tabica, la huella con la regla de Blondel, el ángulo, la longitud en planta y la zanca, con vista lateral.
h1: Calculadora de escaleras: peldaños y ángulo
lead: Una escalera cómoda tiene todas las tabicas iguales, una huella acorde al paso y un ángulo de entre 30 y 37 grados. Empieza por la altura entre plantas y deja el resto a la calculadora.
---
## how | Cómo se usa
1. Mide la altura de suelo terminado a suelo terminado e indica la tabica máxima que aceptas, normalmente 18 cm.
2. Deja la huella vacía para calcularla con la regla 2C + H = 63 cm, o escribe una huella fija.
3. Consulta el número de peldaños, el ángulo y la longitud en planta, revisa el dibujo y compara otras opciones en la tabla.

## formula | Cálculo
Todas las tabicas deben ser iguales, así que primero se redondea el número hacia arriba:

```
contrahuellas  n = ⌈altura ÷ tabica máxima⌉
tabica         C = altura ÷ n
huella         H = 63 cm − 2 × C        (si está vacía)
huellas        = n − 1
planta         = (n − 1) × H
ángulo         = arctan(C ÷ H)
zanca          ≈ √(altura² + planta²)
```

La regla de Blondel imita la longitud media del paso humano. Entre 60 y 64 cm, la escalera se sube con naturalidad.

## example | Ejemplo: 2,80 m entre plantas
Con **280 cm** y una tabica máxima de **18 cm** salen **16 contrahuellas** de **17,5 cm**. La regla de Blondel da una huella de **28 cm** y 15 peldaños pisables.

El ángulo es de **32°**, muy cómodo. La escalera ocupa **4,20 m** en planta y cada zanca mide unos **5,05 m**.

Si el hueco solo admite 3,90 m, fija una huella de **26 cm**: el ángulo sube a 33,9° y sigue siendo agradable.

## tips | Consejos
- Suma los espesores de pavimento a la altura total; si no, el primer o el último peldaño quedará distinto.
- Deja al menos 2,20 m de altura libre de paso sobre toda la escalera, como pide el CTE para uso general.
- Si la escalera tiene giro, calcula primero el tramo recto y reparte después los peldaños compensados.

## faq | Preguntas frecuentes
### ¿Qué medidas pide el Código Técnico?
El CTE DB-SUA exige en uso general tabicas de 13 a 17,5 cm y huellas de al menos 28 cm. En viviendas unifamiliares los límites son más amplios.

### ¿Por qué hay una huella menos que tabicas?
La planta superior hace de último peldaño.

### ¿A partir de qué ángulo es demasiado empinada?
Por encima de unos 40° se parece más a una escalera de mano.
