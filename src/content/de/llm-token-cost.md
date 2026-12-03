---
title: LLM-Token- & API-Kostenrechner – OpenAI, Claude, Gemini, Grok, DeepSeek | CalcuDay
description: Berechnen Sie die monatlichen KI-API-Kosten aus Token pro Anfrage und Anfragevolumen. GPT, Claude, Gemini und DeepSeek im direkten Preisvergleich, inklusive Cache- und Batch-Rabatt.
h1: KI-LLM Token- & API-Kostenrechner
lead: Beschreiben Sie eine typische Anfrage und wie oft sie läuft. Der Rechner bepreist genau diese Last für 32 aktuelle Modelle von OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon und Meta – bevor die erste Rechnung kommt.
---
## how | So funktioniert es
1. Wählen Sie Ihr Modell und tragen Sie ein, wie viele Token eine Anfrage hineinschickt (Systemprompt, Dokumente, Verlauf) und wie viele als Antwort zurückkommen.
2. Legen Sie Anfragen pro Tag und aktive Tage im Monat fest. Wiederholt sich ein Teil des Prompts, geben Sie den Cache-Anteil an; für Aufgaben ohne Eile wählen Sie die Batch-Abrechnung.
3. Lesen Sie die Kennzahlen und das Balkendiagramm: Alle Modelle rechnen mit identischer Last, der Vergleich ist also fair. Die Tabelle zeigt die zugrunde liegenden Preise je Million Token.

## formula | Berechnungsgrundlage
Anbieter rechnen Eingabe und Ausgabe getrennt ab, jeweils pro Million Token. Eingabe aus dem Prompt-Cache kostet nur einen Bruchteil:

```
Kosten je Anfrage = (Eingabe × (1 − Cache-Anteil) × Eingabepreis
                   + Eingabe × Cache-Anteil × Cache-Preis
                   + Ausgabe × Ausgabepreis) ÷ 1.000.000
Monatskosten      = Kosten je Anfrage × Anfragen pro Tag × Tage
Batch / Nebenzeit = Monatskosten × 0,5
```

Einige Modelle haben eine teurere Preisstufe für sehr lange Prompts: Gemini 3.1 Pro ab 200.000 Token, Claude Haiku 5.5 ab 100.000. Der Rechner wählt die passende Stufe anhand Ihrer Eingabelänge. Alle Preise stehen in einer einzigen, datierten Preisdatei; das Prüfdatum steht unter den Ergebnissen.

## example | Beispiel: Kundenservice-Bot mit Claude Sonnet 5.5
Jede Antwort liest **3.000 Eingabe-Token** und schreibt **800 Token**. Bei **2.000 Anfragen täglich** an 30 Tagen sind das 60.000 Aufrufe und **228 Mio. Token im Monat**.

Mit Claude Sonnet 5.5 (2 $ Eingabe / 10 $ Ausgabe je Million) kostet eine Anfrage 0,014 $, der Monat also **840 $** – **14 $ je 1.000 Anfragen**. Die Ausgabe macht nur ein Fünftel der Token aus, aber **57,1 % der Kosten**.

Liegt die Hälfte des Prompts im Cache, sinkt der Betrag auf **669 $**; per Batch-API halbiert er sich auf **420 $**. Dieselbe Last kostet mit Opus 5.5 rund 1.680 $ und mit den kleinsten Modellen nur 42 $ (GPT-6 Luna und Claude Haiku 5.5 gleichauf).

## tips | So sparen Sie Token-Kosten
- Kürzen Sie zuerst die Antworten. Ein eingespartes Ausgabe-Token wiegt drei bis sechs Eingabe-Token auf.
- Stellen Sie lange, gleichbleibende Prompt-Teile an den Anfang und halten Sie sie zeichengenau identisch – nur so greift der Cache.
- Leiten Sie einfache Fälle an ein kleines Modell und nur schwierige an das große. Oft sinken die Kosten damit um zwei Drittel.

## faq | Häufige Fragen
### Wie viele Token hat ein deutsches Wort?
Deutsche Texte brauchen wegen langer Komposita mehr Token als englische, grob 1,5 bis 2 Token pro Wort. Jeder Anbieter zählt anders; messen Sie einige echte Anfragen.

### Zählen „Denk“-Token mit?
Ja. Verborgene Reasoning-Token werden bei allen vier Anbietern als Ausgabe berechnet. Rechnen Sie sie bei Denkmodellen zur Ausgabe hinzu.

### Sind die Preise inklusive Mehrwertsteuer?
Nein. Es sind Netto-Listenpreise in US-Dollar. Für Firmen in der EU kommt je nach Vertrag Umsatzsteuer im Reverse-Charge-Verfahren hinzu.

### Wie aktuell sind die Preise?
Sie stammen von den offiziellen Preisseiten zum angezeigten Datum. Anbieter ändern Tarife häufig, prüfen Sie vor großen Projekten nach.
