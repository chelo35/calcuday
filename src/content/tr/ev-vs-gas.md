---
title: Elektrikli Araç vs Benzinli Hesaplama | CalcuDay
description: Evde şarj, DC hızlı şarj ve benzinli aracın beş yıllık enerji maliyetini karşılaştırın. Fiyat farkı, bakım tasarrufu, şarj kayıpları ve başa baş noktası dahil.
h1: Elektrikli Araç mı, Benzinli mi? 5 Yıllık Maliyet Hesabı
lead: Elektrikli aracın ucuza gelip gelmediği büyük ölçüde nerede şarj ettiğinize bağlı. Kendi kilometre ve fiyatlarınızla üç senaryoyu yan yana görün, fiyat farkının kaç yılda çıktığını öğrenin.
---
## how | Nasıl kullanılır?
1. Yılda kaç kilometre yaptığınızı, elektrikli aracın 100 km'de kaç kWh, benzinli aracın 100 km'de kaç litre harcadığını girin.
2. Evdeki elektrik birim fiyatını, kullandığınız hızlı şarj istasyonunun kWh fiyatını ve benzinin litre fiyatını yazın. Şarjın ne kadarını evde yaptığınızı ayarlayın.
3. «Alış fiyatı, bakım ve varsayımlar» grubunda fiyat farkını ve yıllık bakım tasarrufunu girin. «A ile B'yi karşılaştır» ile örneğin site otoparkında priz olmayan bir senaryoyu deneyin.

## formula | Hesaplama yöntemi
Her yıl ayrı hesaplanır ve beklenen enerji zammıyla büyütülür:

```
yıllık kWh       = km ÷ 100 × kWh/100 km × (1 + şarj kaybı)
ortalama kWh     = evde şarj payı × ev tarifesi + kalan × istasyon fiyatı
yıllık benzin    = km ÷ 100 × L/100 km × litre fiyatı
EV toplam        = fiyat farkı + Σ şarj − bakım tasarrufu × yıl
başa baş         = EV toplamının benzinliyi geçtiği ilk an
```

Yaklaşık %10'luk şarj kaybı sayaçtan geçer ama bataryaya ulaşmaz. Bu yüzden hesaba dahildir.

## example | Örnek: yılda 15.000 km
İstanbul'da yaşayan biri yılda **15.000 km** yol yapıyor. Elektrikli araç **17 kWh/100 km**, benzinli muadili **7 L/100 km** tüketiyor. Ev elektriği **₺3,2/kWh**, DC hızlı şarj **₺14/kWh**, benzin **₺58/L**.

Şarjın %70'i evde yapılırsa ilk yıl elektriğe **₺18.064**, benzine ise **₺60.900** ödeniyor. 100 km başına fark **₺120 karşısında ₺406**. Yıllık %30 enerji zammıyla beş yılda yalnızca evde şarj ₺81.171, yalnızca hızlı şarj ₺355.123, benzin ise ₺550.725 tutuyor.

Elektrikli araç **₺200.000 daha pahalı**, ama bakımda yılda ₺15.000 tasarruf ediyor. Fark **2 yıl 10 ayda** kapanıyor ve beş yılın sonunda **₺262.368** avantaj kalıyor. Sadece hızlı şarjla bile elektrikli araç yaklaşık ₺70.602 önde bitiriyor.

### Elektrikli araba ile benzinli araba arasındaki yakıt farkı tablosu
Yılda **15.000 km**, %10 şarj kaybı ve yıllık %30 enerji zammı varsayımıyla 100 km başına ve 5 yıllık toplam enerji maliyeti:

| Senaryo | 100 km maliyeti (1. yıl) | 1. yıl toplam | 5 yıllık enerji toplamı |
| --- | --- | --- | --- |
| Yalnızca evde şarj (%100) | 60 ₺ | 8.976 ₺ | 81.171 ₺ |
| Karma (%70 evde / %30 DC) | 120 ₺ | 18.064 ₺ | 163.356 ₺ |
| Yarı yarıya (%50 / %50) | 161 ₺ | 24.123 ₺ | 218.147 ₺ |
| Yalnızca DC hızlı şarj (%100) | 262 ₺ | 39.270 ₺ | 355.123 ₺ |
| Benzinli araç (7 L/100 km) | 406 ₺ | 60.900 ₺ | 550.725 ₺ |

## tips | İpuçları
- Çok zamanlı (üç zamanlı) tarifeye geçip gece şarj ederseniz kWh maliyeti belirgin düşer.
- Duvar tipi şarj ünitesi ve elektrik tesisatı masrafını fiyat farkına ekleyin.
- Enflasyon yüksek olduğu için zam oranını değiştirerek iyimser ve kötümser senaryoları karşılaştırın.
- Evde şarjın aylık elektrik faturanıza etkisini diğer cihazlarla birlikte görmek için [Elektrik Tüketimi ve Fatura Hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) aracını kullanabilirsiniz.
- Gündüz evde güneş enerjisiyle şarj etmenin geri dönüş süresini [Güneş Paneli Geri Dönüş Süresi (GES)](/tr/gunes-paneli-geri-donus-hesaplama/) sayfasında hesaplayabilirsiniz.

## faq | Sık sorulan sorular
### ÖTV ve MTV dahil mi?
Hayır. Elektrikli araçların MTV'si genellikle daha düşüktür; yıllık farkı bakım tasarrufuna ekleyebilirsiniz.

### Gerçekçi tüketim ne kadar?
Kompakt elektrikliler şehirde 14–17 kWh, otoyolda 18–22 kWh/100 km harcar. Kışın %15–20 fazlası beklenir.

### Hızlı şarj neden bu kadar pahalı?
Yüksek güçlü istasyonların kurulum ve şebeke maliyeti fiyata yansır. Üyelik paketleri birim fiyatı düşürebilir.

### İkinci el değeri hesaba katılıyor mu?
Hayır. Beş yıl sonra iki aracın satış değeri arasında fark bekliyorsanız, bu farkı fiyat farkı alanına ekleyin veya çıkarın.

### Şarj sırasında enerji kaybı yaşanıyor mu?
Evet. AC/DC dönüşümü ve ısı nedeniyle sayaçtan çekilen elektriğin yaklaşık %10'u bataryaya ulaşmaz. Bu yüzden hesaplayıcı yıllık kWh tüketimine %10 şarj kaybını otomatik olarak ekler.

### Elektrikli araba ile benzinli araba arasındaki yakıt farkı ne kadar?
Yukarıdaki İstanbul örneğinde 100 km başına benzin 406 ₺ tutarken yalnızca evde şarj 60 ₺, %70 evde karma şarj 120 ₺ ve yalnızca DC hızlı şarj 262 ₺ tutmaktadır. Şarjın evde yapılma oranı arttıkça yıllık tasarruf belirgin biçimde büyür.
