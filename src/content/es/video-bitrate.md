---
title: Calculadora Bitrate y Tamaño de Vídeo (4K) | CalcuDay
description: Convierte el bitrate de un vídeo (4K, 1080p, ProRes) o pódcast en tamaño por minuto/hora, tiempo de subida y almacenamiento necesario. Gratis.
h1: Bitrate de vídeo y pódcast: almacenamiento
lead: El bitrate lo decide todo: cuánto pesa cada archivo, cuánto tarda en subir, a qué ritmo se llena tu disco o tu almacenamiento en la nube y cuánto tráfico genera tu audiencia.
---
## how | Cómo se usa
1. Elige una plantilla, como la subida a YouTube en 1080p o un pódcast en MP3, o escribe el bitrate de vídeo y audio de tu codificador o cámara.
2. Añade la duración de cada archivo, cuántos publicas al mes y cuántas veces se reproduce cada uno.
3. Indica tu velocidad de subida y cuánto tiempo guardas los archivos. Las tarjetas muestran tamaño, tiempo de subida, biblioteca final y tráfico mensual.

## formula | La fórmula del bitrate
El bitrate es cantidad de datos por segundo. Las conexiones se miden en bits y el almacenamiento en bytes; un byte tiene ocho bits:

```
bitrate total (Mbps)  = vídeo Mbps + audio kbps ÷ 1000
tamaño (GB)           = bitrate total × segundos ÷ 8 ÷ 1000 × 1,01
tiempo de subida (s)  = tamaño (GB) × 8000 ÷ subida en Mbps
biblioteca (GB)       = tamaño × archivos al mes × meses
tráfico (GB/mes)      = tamaño × archivos × reproducciones por archivo
```

El 1 % cubre la sobrecarga del contenedor (cabeceras e índices de MP4, MOV o MP3). Las unidades son decimales, como las usan fabricantes de discos y proveedores de nube: 1 GB = 1.000 MB.

## example | Ejemplo: un canal con ocho vídeos al mes
Una creadora sube **8 vídeos de 20 minutos** al mes en 1080p, con **12 Mbps de vídeo y 384 kbps de audio**. Cada archivo pesa **1,88 GB**, es decir, 5,63 GB por hora de grabación.

Con **20 Mbps de subida**, cada archivo tarda unos **13 minutos**. Si guarda los originales un año, suma 15 GB al mes y termina con **180 GB**. Si sirviera ella misma cada vídeo con 2.000 reproducciones, el tráfico sería de **30 TB al mes**; por eso las plataformas recodifican a bitrates más bajos para el público.

En 4K a 45 Mbps cada archivo pasa a 6,9 GB y el archivo anual a 660 GB. En cambio, una hora de pódcast de audio a 128 kbps ocupa solo 58 MB.

## tips | Consejos de bitrate y almacenamiento
- Sube al bitrate recomendado por la plataforma o un poco por encima: vuelve a codificar de todas formas y un máster enorme solo alarga la subida.
- Archiva en H.265 o AV1: con la misma calidad necesitan entre un 30 y un 50 % menos de bitrate que H.264.
- Para pódcasts hablados bastan 96–128 kbps en MP3 o 64 kbps en AAC mono; la música pide más.

## faq | Preguntas frecuentes
### ¿Por qué mi archivo no pesa lo calculado?
Casi todos los codificadores usan bitrate variable: las escenas con movimiento reciben más datos y las tranquilas menos. La calculadora usa el promedio que introduces.

### ¿Qué diferencia hay entre Mbps y MB/s?
Mbps son megabits por segundo y MB/s megabytes por segundo. Divide entre ocho: una conexión de 100 Mbps mueve unos 12,5 MB por segundo.

### ¿Cómo sé el bitrate de un vídeo?
Divide el tamaño del archivo entre su duración o mira los ajustes del codificador. Reproductores como VLC lo muestran en la información del medio.

### ¿El tiempo de subida contempla cortes o bajadas de velocidad?
No. Supone la velocidad completa de tu línea. El wifi, otros dispositivos y los límites del servidor suelen añadir un 10–30 %.

### ¿Cuánto ocupa 1 minuto o 1 hora de vídeo en 4K?
A un bitrate típico de YouTube de 45 Mbps en 4K, 1 minuto ocupa unos 340 MB y 1 hora alrededor de 20,5 GB (con audio y contenedor incluidos). En H.265 o AV1 el tamaño baja casi a la mitad.
