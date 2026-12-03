---
title: Güneş Paneli Geri Dönüş Süresi Hesaplama – Çatı GES Getirisi | CalcuDay
description: Çatı güneş enerjisi sistemi kendini kaç yılda öder? 25 yıllık net kazancı ve IRR'yi öz tüketim, şebekeye satış fiyatı, panel verim kaybı ve elektrik zamlarıyla hesaplayın.
h1: Güneş Paneli Geri Dönüş Süresi ve Getiri Hesaplayıcı
lead: Çatıya kurulan güneş paneli 25 yıllık bir yatırımdır. Sistemin hangi yıl kendini ödediğini ve üretimin ne kadarını kendiniz kullandığınızın sonucu nasıl değiştirdiğini görün.
---
## how | Nasıl kullanılır?
1. Sistem gücünü kWp olarak, kurulum teklifindeki toplam fiyatı ve varsa hibe ya da teşviki yüzde olarak girin.
2. Bulunduğunuz il için kWp başına yıllık üretimi, elektrik birim fiyatınızı, şebekeye verilen kWh'nin bedelini ve üretimin ne kadarını anında tükettiğinizi ekleyin.
3. Geri dönüş süresine bakın. Nakit akışı grafiğinde çizginin sıfırı kestiği nokta, sistemin kendini ödediği andır. Tablo her yılın üretim ve tasarrufunu gösterir.

## formula | Hesaplama yöntemi
Panel yıpranması ve fiyat artışı doğru yansısın diye her yıl ayrı simüle edilir:

```
üretim(y)  = kWp × kWp başına üretim × (1 − verim kaybı)^(y−1)
kazanç(y)  = (üretim × öz tüketim × elektrik fiyatı
            + üretim × şebekeye verilen × satış fiyatı
            − bakım) × (1 + zam)^(y−1)
nakit akışı = −net yatırım + Σ kazanç
IRR         = nakit akışlarının bugünkü değerini sıfırlayan oran
```

Evde tüketilen her kWh tam elektrik fiyatı kadar tasarruf sağlar. Şebekeye verilen kWh ise daha düşük bir bedelle mahsup edilir. Bu yüzden öz tüketim payı sonucu en çok etkileyen kalemdir.

## example | Örnek: Antalya'da 6 kWp
**6 kWp**'lik bir sistem **₺220.000**'e kuruluyor. kWp başına **1.450 kWh** üretimle ilk yıl **8.700 kWh** elektrik çıkıyor. Hane bunun %60'ını ₺3,2'den kendisi kullanıyor, kalanını ₺2'den şebekeye veriyor. ₺3.000 bakım ve sigorta düşüldüğünde ilk yıl kazancı **₺20.664** oluyor.

Elektriğe yılda %5 zam ve %0,5 panel verim kaybıyla sistem kendini **8 yıl 11 ayda** ödüyor. 25 yılın sonunda net kazanç **₺687.823**, toplam getiri %312,6 ve **yıllık IRR %12,3**.

Öz tüketim %80'e çıkarsa, örneğin çamaşır ve bulaşık makinesi gündüz çalıştırılırsa, geri dönüş yaklaşık 8 yıl 3 aya iniyor.

## tips | İpuçları
- En az üç firmadan teklif alın; kWp başına fiyatı ve inverter garantisini karşılaştırın.
- 10–15 yıl içinde inverter değişimi gerekebilir. Temkinli hesap için bakım kalemini artırın.
- Toz ve polen fazlaysa panelleri yılda bir iki kez temizletin; üretim %5'e kadar artabilir.

## faq | Sık sorulan sorular
### Türkiye'de kWp başına ne kadar üretim beklenir?
Karadeniz'de 1.150, Akdeniz ve Güneydoğu'da 1.650 kWh'ye kadar çıkar. Avrupa Komisyonu'nun PVGIS aracı adresinize özel değer verir.

### Lisanssız üretimde fazla elektrik nasıl değerlendirilir?
Mesken aboneleri ihtiyaç fazlası enerjiyi dağıtım şirketine satabilir. Güncel mahsuplaşma kurallarını şirketinize sorun.

### Batarya eklemeli miyim?
Öz tüketimi artırır ama maliyeti geri dönüşü genellikle uzatır. Fiyatını kurulum maliyetine, etkisini öz tüketim payına ekleyerek deneyin.
