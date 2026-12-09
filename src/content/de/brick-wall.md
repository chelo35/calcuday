---
title: Mauerstein-Rechner – Steine, Mörtel und Zement für eine Wand | CalcuDay
description: Berechnen Sie die Anzahl Ziegel, Kalksandsteine oder Blöcke für eine Wand abzüglich Türen und Fenster, dazu Mörtelmenge, Zementsäcke, Sand und Materialkosten.
h1: Mauerstein- & Ziegelrechner mit Mörtel
lead: Wand ausmessen, Steinformat wählen, Einkaufsliste ablesen: Steine mit Verschnitt, Zementsäcke, Sand und Kosten.
---
## how | So nutzen Sie den Rechner
1. Geben Sie Länge und Höhe der Wand in Metern ein und ziehen Sie Türen und Fenster als Fläche ab.
2. Prüfen Sie das Steinformat. Voreingestellt ist das Normalformat (NF) 24 × 11,5 × 7,1 cm mit 10 mm Fuge. Für 2DF tragen Sie 24 × 11,5 × 11,3 ein, für Hochlochziegel die Maße des Herstellers.
3. Unter „Mörtelmischung“ wählen Sie das Mischungsverhältnis und die Sackgröße. Mit Preisen sehen Sie die Kosten pro Quadratmeter.

## formula | Das Rechenmodell
```
Steine pro m²   = 1 ÷ ((Länge + Fuge) × (Höhe + Fuge))
Steine          = Wandfläche × Steine pro m² × Schalen × (1 + Verschnitt)
Frischmörtel    = Wandvolumen − Steinvolumen
Trockenmischung = Frischmörtel × 1,27
Zement          = Trockenmischung ÷ (1 + Verhältnis) × 1.440 kg/m³
Sand            = Trockenmischung × Verhältnis ÷ (1 + Verhältnis)
```
Der Faktor 1,27 berücksichtigt die Hohlräume im Sand und das Schwinden der feuchten Mischung.

## example | Rechenbeispiel: 6 m Wand, 2,70 m hoch
Abzüglich einer Tür (2,5 m²) bleiben **13,7 m²**. Im Normalformat sind das **49,4 Steine pro m²**, mit 5 % Verschnitt kaufen Sie **711 Steine**.

Die Fugen brauchen rund **0,26 m³** Mörtel. Im Verhältnis 1 : 4 sind das **4 Säcke** Zement à 25 kg und 0,27 m³ Sand. Bei 0,90 € pro Stein kostet das Material etwa **684 €**.

## tips | Tipps
- Für gerade Wände reichen 5 % Verschnitt, bei vielen Ecken und Anschlüssen eher 10 %.
- Lochsteine und Steine mit Mulde nehmen mehr Mörtel auf. Rechnen Sie 10 bis 20 % mehr Mörtel.
- Plansteine werden mit Dünnbettmörtel verklebt. Setzen Sie die Fuge dann auf 0; der Rechner zählt keinen Zement-Sand-Mörtel.

## faq | Häufige Fragen
### Wie viele Ziegel braucht man pro Quadratmeter?
Im Normalformat rund 49, im Dünnformat (DF) etwa 64, jeweils bei 10 mm Fuge und einschaliger Wand.

### Was bedeutet zweischalig?
Zwei Steinreihen hintereinander. Der Rechner verdoppelt die Steine und rechnet die Fuge zwischen den Schalen mit.

### Ist das Fundament enthalten?
Nein. Für Fundament und Bodenplatte nutzen Sie den Betonrechner.

### Wie viel Mörtel braucht ein Quadratmeter Mauerwerk?
Bei einer 11,5 cm dicken Wand im Normalformat rund 20 bis 30 Liter, bei 24 cm Wanddicke etwa doppelt so viel. Lochsteine liegen am oberen Ende.
