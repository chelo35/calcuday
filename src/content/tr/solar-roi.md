---
title: Güneş Paneli Geri Dönüş Süresi (GES) | CalcuDay
description: Çatı güneş paneli (GES) yatırımının geri dönüş süresini, 25 yıllık net kazancını, öz tüketim etkisini ve yıllık IRR oranını hemen hesaplayın.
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

### Ev için güneş paneli hesaplama tablosu (6 kWp, öz tüketim karşılaştırması)
Antalya örneğindeki aynı **220.000 ₺** yatırım ve yıllık 8.700 kWh ilk yıl üretimi için farklı öz tüketim paylarının 25 yıllık sonuca etkisi:

| Öz tüketim payı | İlk yıl net kazanç | Geri dönüş süresi | 25 yıllık net kazanç | Yıllık IRR |
| --- | --- | --- | --- | --- |
| %40 | 18.576 ₺ | 9 yıl 9 ay | 595.088 ₺ | %11,0 |
| %60 | 20.664 ₺ | 8 yıl 11 ay | 687.823 ₺ | %12,3 |
| %80 | 22.752 ₺ | 8 yıl 3 ay | 780.559 ₺ | %13,4 |

## tips | İpuçları
- En az üç firmadan teklif alın; kWp başına fiyatı ve inverter garantisini karşılaştırın.
- 10–15 yıl içinde inverter değişimi gerekebilir. Temkinli hesap için bakım kalemini artırın.
- Toz ve polen fazlaysa panelleri yılda bir iki kez temizletin; üretim %5'e kadar artabilir.
- Evdeki cihazların aylık kWh tüketimini çıkarıp doğru kWp gücünü seçmek için [Elektrik Tüketimi ve Fatura Hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) aracını kullanabilirsiniz.
- Gündüz evde elektrikli araç şarj etmenin tasarruf katkısını görmek için [Elektrikli ve Benzinli Araç Maliyet Karşılaştırma](/tr/elektrikli-arac-benzinli-maliyet-karsilastirma/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Türkiye'de kWp başına ne kadar üretim beklenir?
Karadeniz'de 1.150, Akdeniz ve Güneydoğu'da 1.650 kWh'ye kadar çıkar. Avrupa Komisyonu'nun PVGIS aracı adresinize özel değer verir.

### Lisanssız üretimde fazla elektrik nasıl değerlendirilir?
Mesken aboneleri ihtiyaç fazlası enerjiyi dağıtım şirketine satabilir. Güncel mahsuplaşma kurallarını şirketinize sorun.

### Batarya eklemeli miyim?
Öz tüketimi artırır ama maliyeti geri dönüşü genellikle uzatır. Fiyatını kurulum maliyetine, etkisini öz tüketim payına ekleyerek deneyin.

### Öz tüketim payı geri dönüş süresini nasıl etkiler?
Öz tüketim, sonucu en çok değiştiren değişkendir. Evde doğrudan kullanılan her kWh tam elektrik birim fiyatı kadar tasarruf sağlar; şebekeye satılan elektrik ise daha düşük bedelden mahsup edilir. Bu yüzden gündüz tüketimini artırmak geri dönüş süresini aylarca kısaltır.

### Güneş paneli verimi zamanla nasıl değişir?
Panellerde yaşlanmaya bağlı olarak yıllık yaklaşık %0,5 verim kaybı oluşur. Hesaplama her yılı ayrı simüle ettiği için bu kademeli düşüş 25 yıllık toplam üretime ve net kazanca doğrudan yansıtılır.

### Hesaplamada elektrik fiyat artışları dikkate alınıyor mu?
Evet. Yıllık beklenen elektrik zammı ve şebekeye satış fiyatı simülasyona her yıl için kademeli olarak dahil edilir; böylece sadece ilk yılın faturasıyla değil gerçekçi 25 yıllık nakit akışıyla geri dönüş süresi bulunur.
