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

### 100 km Enerji Maliyeti Karşılaştırma Tablosu
`EV: 17 kWh/100 km` (`+%10` şarj kaybı → `18,7 kWh`), `Benzinli: 7 L/100 km`:

| Senaryo | Birim Fiyat | 100 km Tüketim | 100 km Maliyet | 15.000 km / Yıl |
| --- | --- | --- | --- | --- |
| Evde şarj | ₺3,2 / kWh | 18,7 kWh | **₺59,8** | ₺8.976 |
| Karma (%70 ev / %30 DC) | ~₺6,44 / kWh | 18,7 kWh | **₺120,4** | ₺18.064 |
| Sadece DC hızlı şarj | ₺14,0 / kWh | 18,7 kWh | **₺261,8** | ₺39.270 |
| Benzinli araç | ₺58,0 / L | 7,0 L | **₺406,0** | ₺60.900 |

## tips | İpuçları
- Çok zamanlı (üç zamanlı) tarifeye geçip gece şarj ederseniz kWh maliyeti belirgin düşer.
- Duvar tipi şarj ünitesi ve elektrik tesisatı masrafını fiyat farkına ekleyin.
- Enflasyon yüksek olduğu için zam oranını değiştirerek iyimser ve kötümser senaryoları karşılaştırın.
- Evde şarj hattı için [kablo kesiti ve gerilim düşümü](/tr/kablo-kesiti-gerilim-dusumu-hesaplama/), çatı paneliyle şarj etmek için [güneş paneli geri dönüş süresi](/tr/gunes-paneli-geri-donus-hesaplama/) aracını inceleyebilirsiniz.

## faq | Sık sorulan sorular
### ÖTV ve MTV dahil mi?
Hayır. Elektrikli araçların MTV'si genellikle daha düşüktür; yıllık farkı bakım tasarrufuna ekleyebilirsiniz.

### Gerçekçi tüketim ne kadar?
Kompakt elektrikliler şehirde 14–17 kWh, otoyolda 18–22 kWh/100 km harcar. Kışın %15–20 fazlası beklenir.

### Hızlı şarj neden bu kadar pahalı?
Yüksek güçlü istasyonların kurulum ve şebeke maliyeti fiyata yansır. Üyelik paketleri birim fiyatı düşürebilir.

### İkinci el değeri hesaba katılıyor mu?
Hayır. Beş yıl sonra iki aracın satış değeri arasında fark bekliyorsanız, bu farkı fiyat farkı alanına ekleyin veya çıkarın.

### Kışın elektrikli araç tüketimi neden artar?
Soğuk havada kabin ısıtması ve batarya termal yönetimi ek enerji harcar; özellikle kısa şehir içi sürüşlerde tüketim yaz aylarına göre **%15–25** yükselir.

### Şarj kaybı (%10) neden hesaba katılıyor?
Ev prizinden veya DC istasyondan çekilen elektriğin bir kısmı (AC/DC dönüşümü, kablo ısısı ve batarya soğutma) depolanmadan kaybolur. Sayaçtan ödenen gerçek tutar bu yüzden batarya kapasitesinden ortalama **%8–12** fazladır.
