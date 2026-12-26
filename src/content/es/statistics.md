---
title: Desviación estándar e intervalo de confianza | CalcuDay
description: Calcula la desviación estándar, media, mediana y el intervalo de confianza (90%, 95%, 99%) de tus datos. Obtén histogramas, varianza y error estándar.
h1: Desviación estándar e intervalo de confianza
lead: Dos grupos pueden tener la misma media y repartirse de forma muy distinta. Pega tus datos y descubre cuánto se dispersan y con qué precisión estiman la media real.
---
## how | Cómo se usa
1. Pega o escribe los datos en el cuadro. Valen como separadores los espacios, los saltos de línea y el punto y coma, así que puedes copiar una columna de una hoja de cálculo.
2. Indica si los datos son una muestra, lo habitual, o la población completa.
3. Elige el nivel de confianza. Las tarjetas muestran media, desviación, intervalo y mediana; debajo están el diagrama de puntos, el histograma y la tabla completa.

## formula | Fórmulas
El intervalo usa la distribución t de Student, más ancha que la normal cuando hay pocos datos:

```
media             x̄ = Σx ÷ n
desviación muestral s = √( Σ(x − x̄)² ÷ (n − 1) )
desviación poblac.  σ = √( Σ(x − x̄)² ÷ n )
error estándar    EE = s ÷ √n
intervalo         x̄ ± t(1 − α/2; n − 1) × EE
```

Los cuartiles se interpolan linealmente entre los datos ordenados, igual que CUARTIL.INC en Excel.

## example | Ejemplo: una prueba de selección
Una tienda online anota la puntuación de 12 candidatos a repartidor en una prueba: **72, 85, 90, 66, 78, 88, 95, 70, 81, 84, 77, 92**. La media es **81,5** y la mediana **82,5**.

La desviación estándar muestral es **9,15**: un repartidor típico queda a unos nueve puntos de la media. El error estándar es 2,64.

Con 11 grados de libertad, t = 2,201, así que el margen es **± 5,81** y el intervalo al 95 % va de **75,7 a 87,3**. Al 99 % se amplía a 73,3 – 89,7; al 90 % se estrecha a 76,8 – 86,2.

### Comparativa de intervalos de confianza (n = 12 · media 81,5 · EE 2,64)
| Nivel de confianza | Valor crítico t (gl = 11) | Margen de error | Intervalo estimado |
| --- | --- | --- | --- |
| 90 % | 1,796 | ± 4,74 | 76,8 – 86,2 |
| 95 % | 2,201 | ± 5,81 | 75,7 – 87,3 |
| 99 % | 3,106 | ± 8,20 | 73,3 – 89,7 |

## tips | Consejos
- Usa la opción de muestra salvo que tengas a todos los individuos. Dividir entre n − 1 corrige el sesgo de estimar la media con los mismos datos.
- Para reducir el margen a la mitad necesitas unas cuatro veces más datos.
- Si un valor extremo arrastra la media, informa mejor de la mediana y el rango intercuartílico.
- Si estás calculando calificaciones ponderadas o la nota necesaria para aprobar, prueba también la [calculadora de nota media y examen final](/es/calculadora-nota-media-examen-final/).

## faq | Preguntas frecuentes
### ¿Qué significa un intervalo de confianza del 95 %?
Que si repitieras el muestreo muchas veces, cerca del 95 % de los intervalos calculados así contendrían la media real.

### ¿Por qué se usa t y no 1,96?
Porque la dispersión real se desconoce y se estima. Con más de 30 datos, t se acerca a 1,96.

### ¿Puedo usar coma decimal?
Sí, «7,5» se lee como 7,5. Separa entonces los valores con espacios o punto y coma.

### ¿Cuál es la diferencia entre desviación estándar muestral y poblacional?
La desviación muestral (s) divide entre n − 1 para corregir el sesgo que aparece al estimar la media a partir de los mismos datos recogidos; es la opción correcta en encuestas y experimentos. La poblacional (σ) divide entre n y solo se usa cuando dispones de todos los individuos del grupo completo.

### ¿Cómo puedo reducir el margen de error del intervalo de confianza?
El error estándar disminuye según la raíz cuadrada del tamaño de la muestra (s ÷ √n). Por eso, para reducir el margen de error a la mitad hace falta multiplicar los datos por cuatro; otra opción es bajar el nivel de confianza (por ejemplo, del 99 % al 95 %), asumiendo algo menos de certeza.
