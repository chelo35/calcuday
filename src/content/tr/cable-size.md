---
title: Kablo Kesiti ve Gerilim Düşümü Hesaplama (mm² ve AWG) | CalcuDay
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

## tips | İpuçları
- Kablonun gerçek güzergâhını, iniş ve çıkışlarıyla birlikte ölçün; kuş uçuşu mesafe yanıltır.
- Aynı boruda çok sayıda devre ya da sıcak ortam akım kapasitesini ciddi oranda düşürür.
- Kesit her zaman sigortayla uyumlu olmalı. Emin değilseniz yetkili elektrik tesisatçısına danışın.

## faq | Sık sorulan sorular
### Yönetmelik ne kadar gerilim düşümüne izin veriyor?
Elektrik İç Tesisleri Yönetmeliği, sayaçtan sonra aydınlatma ve priz linyelerinde %1,5, motor devrelerinde %3 düşüme izin verir.

### Neden yalnızca gidiş uzunluğu giriliyor?
k katsayısı dönüş iletkenini zaten hesaba katar.

### Güneş enerjisi sistemine uygun mu?
Evet. Doğru akımı seçin; panel stringlerinde kaybı en fazla %1–1,5 tutmak yaygındır.
