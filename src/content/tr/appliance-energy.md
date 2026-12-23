---
title: Elektrik Tüketimi ve Fatura Hesaplama 2026 kWh | CalcuDay
description: 2026 elektrik faturası ve kWh tüketimini hesaplayın. Klima, buzdolabı ve tüm ev aletlerinin watt değerinden günlük, aylık ve yıllık maliyeti görün.
h1: Ev Aletleri Elektrik Tüketimi ve Aylık Fatura Hesaplama
lead: Elektrik faturası yalnızca toplamı gösterir. Hangi cihazın ne kadar tükettiğini görün, tasarrufa nereden başlayacağınızı bilin.
---
## how | Nasıl kullanılır?
1. Her kart bir cihazdır. Adını, etiketindeki watt değerini, günde kaç saat çalıştığını ve kaç adet olduğunu girin.
2. Faturanızdaki kWh başına toplam birim fiyatı ve hesaplanacak gün sayısını, genelde 30, yazın.
3. Sonuç kartlarında aylık fatura, tüketim ve en çok tüketen cihaz payıyla birlikte görünür. Tablo her cihazın kWh ile aylık ve yıllık maliyetini listeler. Boş kartlar hesaba katılmaz.

## formula | Formül
Elektrik kilovatsaat üzerinden faturalanır. Her cihaz aynı şekilde hesaplanır:

```
aylık kWh   = watt × günlük saat × adet × gün ÷ 1.000
maliyet     = aylık kWh × kWh fiyatı
pay         = cihazın kWh'si ÷ toplam kWh
anlık güç   = Σ watt × adet
```

100 W'lık bir televizyon günde 4 saat açık kalırsa günde 0,4 kWh, ayda 12 kWh harcar. Anlık güç, jeneratör veya güneş inverteri seçerken işe yarar.

## example | Örnek: tipik bir ev
Varsayılan listede buzdolabı (ortalama 45 W, 24 saat), 100 W televizyon (4 saat), 500 W çamaşır makinesi (1 saat), 1.000 W klima (4 saat), 60 W dizüstü bilgisayar (6 saat) ve sekiz adet 9 W LED ampul (5 saat) var.

Hepsi birlikte ayda **201 kWh**, günde 6,7 kWh tüketiyor. kWh fiyatı **₺3,2** ise aylık fatura **₺643,20**, yıllık yaklaşık ₺7.718 oluyor.

Tek başına klima **120 kWh** ve **₺384** ile toplamın **%59,7**'sini oluşturuyor. Buzdolabı 32,4 kWh ile ikinci sırada. Sekiz LED ampulün toplam maliyeti ₺35'in altında. Her şey aynı anda açıkken ev **1.777 W** çekiyor.

### Ev aletleri aylık kWh ve elektrik faturası tablosu (₺3,20 / kWh)
30 günlük kullanım üzerinden örnek hesap (`kWh = watt × saat × 30 ÷ 1.000`):

| Cihaz | Güç (W) | Günlük süre | Aylık tüketim | Aylık maliyet |
| --- | --- | --- | --- | --- |
| Klima | 1.000 W | 4 saat | 120,0 kWh | ₺384,00 |
| Buzdolabı (ort.) | 45 W | 24 saat | 32,4 kWh | ₺103,68 |
| Çamaşır makinesi | 500 W | 1 saat | 15,0 kWh | ₺48,00 |
| Televizyon | 100 W | 4 saat | 12,0 kWh | ₺38,40 |
| Dizüstü bilgisayar | 60 W | 6 saat | 10,8 kWh | ₺34,56 |
| 8 × 9 W LED ampul | 72 W | 5 saat | 10,8 kWh | ₺34,56 |
| **Toplam** | **1.777 W** | — | **201,0 kWh** | **₺643,20** |

## tips | Tasarruf ipuçları
- Tablonun en üstündeki cihazdan başlayın; küçük bir ayar bile en çok orada fark eder.
- Bekleme modundaki modem, uydu alıcısı ve oyun konsolunu prizli ölçerle kontrol edin.
- Çok zamanlı tarifedeyseniz çamaşır ve bulaşık makinesini gece saatlerine kaydırın.
- Odanıza uygun doğru kapasiteyi seçmek için [klima BTU hesaplama](/tr/klima-btu-hesaplama/) aracını kullanabilirsiniz.
- Elektrik faturanızı çatı güneş enerjisiyle düşürmeyi düşünüyorsanız [güneş paneli geri dönüş hesaplama](/tr/gunes-paneli-geri-donus-hesaplama/) sayfasına göz atın.
- Evde elektrikli araç şarjının benzinli araca göre farkını görmek için [elektrikli araç maliyet karşılaştırma](/tr/elektrikli-arac-benzinli-maliyet-karsilastirma/) aracını deneyin.

## faq | Sık sorulan sorular
### Buzdolabı neden sadece 45 W görünüyor?
Kompresör sürekli çalışmaz. Enerji etiketindeki yıllık kWh değerini 8.760 saate bölerseniz ortalama gücü bulursunuz.

### Vergiler ve fonlar dahil mi?
Kademe ve vergilerle birlikte gerçek birim fiyatı bulmak için faturanın toplam tutarını tüketilen kWh'ye bölün ve onu kullanın.

### Sonuç ne kadar doğru?
Girdiğiniz saatler kadar doğrudur. Bir hafta prize takılı bir enerji ölçer gerçek değeri verir.

### Elektrikli şofben veya ısıtıcıyı nasıl eklerim?
Listedeki kartlardan birine adını, gücünü (örneğin 2.000 W) ve günlük çalışma süresini yazın. Termostatlı cihazlarda gerçek çalışma süresi açık kalma süresinden kısadır; yarısını girmek iyi bir başlangıçtır.

### Klima elektrik tüketimi nasıl hesaplanır?
Klimanın çektiği ortalama elektrik gücünü (etiketteki BTU değeri değil, watt cinsinden tüketim; örneğin 1.000 W) günlük çalışma saatiyle çarpıp 1.000'e bölün. İnverter klimalar oda soğuyunca düşük güçte çalıştığı için gerçek tüketim etiket değerinin %50–70'i civarında olabilir.

### Anlık güç tüketimi (W) ne işe yarar?
Listedeki tüm cihazların aynı anda çalıştığı andaki toplam gücü (örnekte **1.777 W**) gösterir. Bu değer sigorta, jeneratör veya güneş enerjisi inverteri seçerken güvenli kapasiteyi belirlemek için kullanılır.

### kWh hesaplama nasıl yapılır (pratik örnek)?
Cihazın watt değerini günlük çalışma saati ve gün sayısıyla çarpıp **1.000'e bölün**. Örneğin **1.000 W** bir cihaz günde **4 saat** çalışırsa ayda (30 günde) **120 kWh** elektrik tüketir.
