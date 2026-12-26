---
title: Calculadora de escaleras y peldaños | CalcuDay
description: Calcula peldaños, tabica y huella según la regla de Blondel. Incluye el ángulo de inclinación, longitud en planta y zanca para tu escalera.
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

### Referencia rápida por altura entre plantas (tabica máx. 18 cm · Blondel 63 cm)
| Altura total | Contrahuellas (n) | Tabica (C) | Huella (H) | Huellas pisables | Longitud en planta | Ángulo | Zanca |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2,40 m | 14 | 17,1 cm | 28,7 cm | 13 | 3,73 m | 30,8° | 4,44 m |
| 2,60 m | 15 | 17,3 cm | 28,3 cm | 14 | 3,97 m | 31,5° | 4,74 m |
| 2,80 m | 16 | 17,5 cm | 28,0 cm | 15 | 4,20 m | 32,0° | 5,05 m |
| 3,00 m | 17 | 17,6 cm | 27,7 cm | 16 | 4,43 m | 32,5° | 5,35 m |
| 3,20 m | 18 | 17,8 cm | 27,4 cm | 17 | 4,67 m | 32,9° | 5,66 m |

## tips | Consejos
- Suma los espesores de pavimento a la altura total; si no, el primer o el último peldaño quedará distinto.
- Deja al menos 2,20 m de altura libre de paso sobre toda la escalera, como pide el CTE para uso general.
- Si la escalera tiene giro, calcula primero el tramo recto y reparte después los peldaños compensados.
- Para otros ángulos y materiales de obra, consulta la [calculadora de pendiente en grados y porcentaje](/es/calculadora-pendiente-grados-porcentaje/), la [calculadora de pendiente de tejado](/es/calculadora-pendiente-tejado/) y la [calculadora de hormigón en sacos](/es/calculadora-hormigon-sacos/).

## faq | Preguntas frecuentes
### ¿Qué medidas pide el Código Técnico?
El CTE DB-SUA exige en uso general tabicas de 13 a 17,5 cm y huellas de al menos 28 cm. En viviendas unifamiliares los límites son más amplios.

### ¿Por qué hay una huella menos que tabicas?
La planta superior hace de último peldaño.

### ¿A partir de qué ángulo es demasiado empinada?
Por encima de unos 40° se parece más a una escalera de mano.

### ¿Qué es la regla de Blondel y para qué sirve?
La regla de Blondel establece que dos tabicas más una huella deben sumar entre 60 y 64 cm (normalmente 63 cm) para adaptarse al paso humano natural. Respetarla evita escaleras cansadas o propensas a tropiezos al subir y bajar.

### ¿Qué altura libre de paso debe quedar sobre los peldaños?
En uso general conviene mantener al menos 2,20 m de altura libre vertical medida desde el borde de cada peldaño hasta el techo o viga superior, evitando golpes y sensación de encierro en el tramo.
