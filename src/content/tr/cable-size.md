---
title: Kablo Kesiti ve Gerilim Düşümü Hesaplama | CalcuDay
description: Akım, hat uzunluğu ve izin verilen gerilim düşümüne göre gereken kablo kesitini mm² ve AWG olarak hesaplayın; bakır ya da alüminyum, monofaze, trifaze veya doğru akım.
h1: Kablo Kesiti ve Voltaj Düşümü Hesaplayıcı
lead: Kablo akımı ısınmadan taşımalı ve hattın ucuna yeterli gerilim ulaştırmalı. Uzun hatlarda kesiti genellikle ısınma değil, gerilim düşümü belirler.
---
## how | Nasıl kullanılır
1. Devre tipini seçin: monofaze, trifaze ya da akü ve güneş paneli için doğru akım.
2. Gerilimi, yükü amper veya watt olarak ve kablonun yalnızca gidiş uzunluğunu yazın. Bakır ya da alüminyum seçin.
3. İzin verilen gerilim düşümünü belirleyin; konut iç tesisatında %1,5. Sonuç, iki koşulu birden sağlayan en küçük standart kesittir.

## formula | Formüller
Düşüm, işletme sıcaklığındaki iletken direnciyle hesaplanır:

```
akım          I = P ÷ (U × cos φ)          (trifaze: × √3)
düşüm        ΔU = k × L × I × ρ × cos φ ÷ S
              k = monofaze ve DC'de 2, trifazede √3
              ρ = bakır 0,0209 Ω·mm²/m, alüminyum 0,0339
kayıp          = I² × iletken direnci
seçim          = Iz ≥ I ve ΔU ≤ sınır olan en küçük S
```

Akım taşıma kapasiteleri IEC 60364-5-52 C yöntemine, iki veya üç yüklü iletkene göredir. AWG karşılığı NEC 75 °C tablosundan alınır.

## example | Örnek: 30 m uzaktaki müstakil garaj
Panodan **30 m** uzaktaki garajda **16 A**'lık priz hattı var, şebeke **230 V**. Isınma açısından 2,5 mm² yeterli görünür ama düşüm %3,49 olur; 4 mm² bile %2,18 ile sınırı aşar.

**6 mm²** kablo düşümü **%1,45**'e, yani yaklaşık 3,3 V'a indirir ve İç Tesisat Yönetmeliği'nin %1,5 sınırında kalır. Kabaca **10 AWG**'ye denk gelir, 46 A taşır ve hat yaklaşık 54 W ısı kaybeder.

Aynı garaja alüminyum kablo çekilirse bir üst kesite çıkmak gerekir. Karavandaki **12 V**, 20 A'lik bir buzdolabı hattı ise 5 m'de bile 16 mm² ister.

### Bakır Kablo Kesiti ve 230 V Maksimum Hat Uzunluğu Tablosu
Monofaze 230 V, `cos φ = 1` ve **%1,5** izin verilen gerilim düşümü için yaklaşık gidiş uzunluğu sınırları (`ρ = 0,0209 Ω·mm²/m`):

| Kesit (mm²) | Yaklaşık AWG | 10 A (2,3 kW) | 16 A (3,7 kW) | 25 A (5,8 kW) | 32 A (7,4 kW) |
| --- | --- | --- | --- | --- | --- |
| 1,5 mm² | ~16 AWG | 12 m | — | — | — |
| 2,5 mm² | ~14 AWG | 20 m | 13 m | — | — |
| 4 mm² | ~12 AWG | 33 m | 20 m | 13 m | — |
| 6 mm² | ~10 AWG | 49 m | 31 m | 20 m | 15 m |
| 10 mm² | ~8 AWG | 82 m | 51 m | 33 m | 26 m |

## tips | İpuçları
- Kablonun gerçek güzergâhını, iniş ve çıkışlarıyla birlikte ölçün; kuş uçuşu mesafe yanıltır.
- Aynı boruda çok sayıda devre ya da sıcak ortam akım kapasitesini ciddi oranda düşürür.
- Kesit her zaman sigortayla uyumlu olmalı. Emin değilseniz yetkili elektrik tesisatçısına danışın.
- Yükün çektiği akımı bilmiyorsanız önce [Ohm kanunu ve güç hesaplama](/tr/ohm-kanunu-guc-hesaplama/) aracını, çatı güneş hattı planlıyorsanız [güneş paneli geri dönüş süresi](/tr/gunes-paneli-geri-donus-hesaplama/) sayfasını inceleyin.

## faq | Sık sorulan sorular
### Yönetmelik ne kadar gerilim düşümüne izin veriyor?
Elektrik İç Tesisleri Yönetmeliği, sayaçtan sonra aydınlatma ve priz linyelerinde %1,5, motor devrelerinde %3 düşüme izin verir.

### Neden yalnızca gidiş uzunluğu giriliyor?
k katsayısı dönüş iletkenini zaten hesaba katar.

### Güneş enerjisi sistemine uygun mu?
Evet. Doğru akımı seçin; panel stringlerinde kaybı en fazla %1–1,5 tutmak yaygındır.

### 16 A sigorta için 1,5 mm² kablo kullanılır mı?
Hayır. Konut priz devrelerinde en az **2,5 mm²** bakır kablo ve 16 A sigorta kullanılır; 1,5 mm² kesit genellikle aydınlatma linyeleri ve 10 A sigorta içindir.

### 22 kW elektrikli araç şarj cihazı için kaç mm² kablo gerekir?
22 kW trifaze şarj yaklaşık **32 A** çeker; kısa mesafelerde genellikle en az **6 mm²** bakır kablo, uzun hatlarda ise gerilim düşümüne göre **10 mm²** seçilir. Kesin seçim için güzergâh uzunluğunu ve döşeme tipini hesaba katın.

### Bakır yerine alüminyum kablo seçersem ne değişir?
Alüminyumun özdirenci bakıra göre yaklaşık **1,6 kat** daha yüksek olduğundan aynı akım ve gerilim düşümünü sağlamak için genellikle bir veya iki standart kesit yukarı çıkmak gerekir.
