---
title: Eğim Hesaplama – Dereceyi Yüzdeye Çevirme | CalcuDay
description: Eğimi derece, yüzde, binde, 1:x oranı ve yükseklik/uzunluk arasında çevirin; yatay mesafe için yükseklik farkını ve eğimli uzunluğu çizimle birlikte hesaplayın.
h1: Eğim Hesaplama: Derece, Yüzde ve Oran
lead: Rampa yüzdeyle, çatı dereceyle, gider borusu santim/metre ile verilir. Eğimi bildiğiniz biçimde girin, diğer bütün birimlerde okuyun.
---
## how | Nasıl kullanılır?
1. Bildiğiniz eğim türünü seçin: yüzde, derece, 1 : x oranı, binde, ABD çatı eğimi x / 12 ya da yükseklik ve uzunluk.
2. Değeri girin. Yükseklik ve uzunlukta iki mesafeyi aynı birimle yazın.
3. Yatay mesafeyi girerseniz yükseklik farkını ve eğimli uzunluğu görürsünüz; rampa kaplaması, korkuluk ya da çatı makası için gereken ölçü budur.

## formula | Çevirme formülleri
```
eğim %        = yükseklik ÷ uzunluk × 100
açı θ         = arctan(yükseklik ÷ uzunluk)
oran 1:x      → x = 1 ÷ tan θ
binde         = yüzde × 10
eğimli uzunluk = uzunluk ÷ cos θ
```
%100 eğim 45° eder, 90° değil: yükseklik ve uzunluk eşittir.

## example | Örnek: 33 derece kaç yüzde?
**33°** eğim **%64,9** eder; oran olarak yaklaşık **1 : 1,54**. Yani her 1 m yatayda 65 cm yükselir.

Bu eğimde 5 m'lik yatay açıklıkta mahya **3,25 m** yükselir ve çatı makası **5,96 m** uzunluğunda olur.

### Eğim Çevirme Tablosu (Yüzde, Derece, Oran ve 1 m'de Yükselme)
Rampa, drenaj ve çatı hesaplarında en sık kullanılan eğim değerleri:

| Eğim (%) | Derece (°) | Oran (1 : x) | 1 m Yatayda Yükselme | Tipik Kullanım |
| --- | --- | --- | --- | --- |
| %2 | 1,15° | 1 : 50 | 2,0 cm | Pis su gideri, teras eğimi |
| %5 | 2,86° | 1 : 20 | 5,0 cm | Uzun yaya rampası |
| %8 | 4,57° | 1 : 12,5 | 8,0 cm | Engelli rampası üst sınırı |
| %15 | 8,53° | 1 : 6,67 | 15,0 cm | Otopark rampası |
| %30 | 16,70° | 1 : 3,33 | 30,0 cm | Düşük eğimli sac çatı |
| %50 | 26,57° | 1 : 2,00 | 50,0 cm | Kiremit çatı (alt sınır) |
| %100 | 45,00° | 1 : 1,00 | 100,0 cm | Dik çatı, yokuş sınırı |

## tips | İpuçları
- Engelli rampalarında eğim genellikle %8'i (yaklaşık 1 : 12) geçmemeli, uzun rampalarda %5 – 6 tercih edilir.
- Pis su borularında %1 – 2, teras ve balkonlarda %1,5 – 2 eğim verilir.
- Yüzde ile derece yalnızca hafif eğimlerde birbirine yakındır: %10 = 5,7°, ama %50 = 26,6°.
- Arazi ve yol eğiminde binde (‰) kullanılır; demiryollarında %1,5 bile dik sayılır. Binde modunda bu küçük eğimleri daha rahat girersiniz.
- Çatı alanı ve kiremit hesabı için [çatı eğimi ve alan hesaplama](/tr/cati-egimi-alan-hesaplama/), basamak ölçüleri için [merdiven basamak hesaplama](/tr/merdiven-basamak-hesaplama/) veya diğer [inşaat ve mühendislik hesaplayıcılarına](/tr/insaat-muhendislik-hesaplama/) göz atabilirsiniz.

## faq | Sık sorulan sorular
### Yüzde eğimi dereceye nasıl çeviririm?
Yüzdeyi 100'e bölüp arktanjantını alın. %8 = arctan(0,08) = 4,57°.

### %100 eğim kaç derece?
45°. Yükseklik ile yatay mesafe eşittir.

### Yükseklik ve uzunluğu bildiğimde ne yapmalıyım?
“Yükseklik ve uzunluk” seçeneğini seçip iki ölçüyü aynı birimle girin. Örneğin 30 cm yükselen 3,6 m'lik bir rampa %8,3 eğimlidir.

### Kiremit çatı kaç derece olmalı?
Kiremit türüne ve bölgeye göre genellikle 25° – 35° arası; üreticinin önerdiği en düşük eğimin altına inmeyin.

### Merdiven eğimi kaç derece olmalı?
Rahat bir konut merdiveni 30° – 35° arasındadır. Daha dik merdivenler için merdiven hesaplama aracına bakın.

### 10 metre yatayda 20 cm eğim yüzde kaç eder?
Aynı birime çevirip bölün: `0,20 ÷ 10 × 100` = **%2** (binde 20‰). Düz teras ve bahçe gideri için ideal değerdir.

### Otopark rampası eğimi en fazla kaç olmalı?
Binek araçların altını sürtmemesi için kapalı otopark rampalarında genellikle en fazla **%15–20** (`8,5°–11,3°`) tercih edilir; giriş ve çıkışlarda geçiş kırığı bırakılması sürtünmeyi önler.
