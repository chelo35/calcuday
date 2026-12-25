---
title: Kablo Kesiti ve Gerilim Düşümü Hesaplama | CalcuDay
description: Akım, mesafe ve voltaj değerlerini girerek mm² veya AWG cinsinden uygun kablo kesitini hesaplayın. Bakır ve alüminyum seçenekleri mevcuttur.
h1: Kablo Kesiti Hesaplama Programı
lead: Kablo akımı ısınmadan taşımalı ve hattın ucuna yeterli gerilim ulaştırmalı. Uzun hatlarda kesiti genellikle ısınma değil, gerilim düşümü belirler.
---
## how | Nasıl kullanılır
1. Devre tipini seçin: monofaze, trifaze ya da akü ve güneş paneli için doğru akım.
2. Gerilimi, yükü amper veya watt olarak ve kablonun yalnızca gidiş uzunluğunu yazın. Bakır ya da alüminyum seçin.
3. İzin verilen gerilim düşümünü belirleyin; konut iç tesisatında %1,5. Sonuç, iki koşulu birden sağlayan en küçük standart kesittir.

## formula | Gerilim düşümü hesaplama formülleri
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

### Kablo kesiti hesaplama tablosu (230 V, 30 m, 16 A, bakır)
Monofaze **230 V** hatta, **30 m** gidiş mesafesinde ve **16 A** yükte standart bakır kablo kesitlerinin gerilim düşümü ve hat kaybı (cos φ = 1, işletme sıcaklığı ρ = 0,0209 Ω·mm²/m):

| Kesit (mm²) | Yaklaşık AWG | Gerilim düşümü (V) | Düşüm (%) | Hat kaybı (W) | İç tesisat (%1,5) |
| --- | --- | --- | --- | --- | --- |
| 1,5 mm² | 16 AWG | 13,38 V | %5,82 | 214,0 W | Uygun değil |
| 2,5 mm² | 14 AWG | 8,03 V | %3,49 | 128,4 W | Uygun değil |
| 4 mm² | 12 AWG | 5,02 V | %2,18 | 80,3 W | Uygun değil |
| 6 mm² | 10 AWG | 3,34 V | %1,45 | 53,5 W | Uygun |
| 10 mm² | 8 AWG | 2,01 V | %0,87 | 32,1 W | Uygun |
| 16 mm² | 6 AWG | 1,25 V | %0,55 | 20,1 W | Uygun |

## tips | İpuçları
- Kablonun gerçek güzergâhını, iniş ve çıkışlarıyla birlikte ölçün; kuş uçuşu mesafe yanıltır.
- Aynı boruda çok sayıda devre ya da sıcak ortam akım kapasitesini ciddi oranda düşürür.
- Kesit her zaman sigortayla uyumlu olmalı. Emin değilseniz yetkili elektrik tesisatçısına danışın.
- Cihazın volt, amper, direnç ve watt değerlerini hızlıca doğrulamak için [Ohm Kanunu ve Güç Hesaplama](/tr/ohm-kanunu-guc-hesaplama/) aracını kullanabilirsiniz.
- Sürekli çalışan bir hattın aylık kWh tüketimini ve fatura etkisini görmek için [Elektrik Tüketimi ve Fatura Hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Yönetmelik ne kadar gerilim düşümüne izin veriyor?
Elektrik İç Tesisleri Yönetmeliği, sayaçtan sonra aydınlatma ve priz linyelerinde %1,5, motor devrelerinde %3 düşüme izin verir.

### Neden yalnızca gidiş uzunluğu giriliyor?
k katsayısı dönüş iletkenini zaten hesaba katar.

### Güneş enerjisi sistemine uygun mu?
Evet. Doğru akımı seçin; panel stringlerinde kaybı en fazla %1–1,5 tutmak yaygındır.

### Alüminyum kablo kullanıldığında kesit nasıl değişir?
Alüminyumun özgül direnci bakırdan daha yüksektir (0,0339 vs 0,0209 Ω·mm²/m). Bu yüzden aynı akım, mesafe ve gerilim düşümü sınırını yakalamak için bakıra göre genellikle bir üst standart kesit seçilir.

### Tek faz (monofaze) ve üç faz (trifaze) gerilim düşümü hesabı nasıl farklılaşır?
Monofaze ve doğru akım hatlarında gidiş-dönüş iki iletken olduğu için katsayı k = 2 alınır. Dengeli üç faz (trifaze) sistemde ise formülde k = √3 (yaklaşık 1,732) kullanılır; bu nedenle aynı güçte trifaze hat daha düşük gerilim düşümüyle çalışır.

### 12 V doğru akım hattında kablo kesiti neden kalın çıkar?
Yüzde gerilim düşümü aynı volt kaybının kaynak gerilimine oranıdır. 230 V hatta 3,45 V düşüm yalnızca %1,5 ederken, 12 V akü veya karavan hattında aynı 3,45 V düşüm %28,8 kayıp anlamına gelir; üstelik aynı gücü sağlamak için 12 V'ta çok daha yüksek akım gerekir.
