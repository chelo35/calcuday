---
title: Duvar Tuğla ve Bims Metrekare Hesaplama | CalcuDay
description: Tuğla ve bims metrekare hesaplama aracıyla; fire payı, harç karışımı ve malzeme fiyatlarını kullanarak eksiksiz bir alışveriş listesi oluşturun.
h1: Tuğla ve Bims Hesaplama (Harç Dahil)
lead: Duvarı ölçün, tuğla ölçüsünü seçin, alışveriş listesini alın: fireli tuğla adedi, çimento torbası, kum ve tutar.
---
## how | Nasıl kullanılır?
1. Duvarın uzunluğunu ve yüksekliğini metre olarak girin, kapı ve pencere alanını düşün.
2. Tuğla ölçüsünü kontrol edin. Varsayılan 19 × 19 × 13,5 cm yatay delikli tuğla ve 1 cm derzdir. Bims blok için 39 × 19 × 19 gibi ölçüleri girin.
3. “Harç karışımı” bölümünde çimento-kum oranını ve torba ağırlığını seçin. Fiyatları girerseniz m² maliyeti görünür.

## formula | Hesap yöntemi
```
m² başına adet = 1 ÷ ((boy + derz) × (yükseklik + derz))
adet           = net alan × m² başına adet × sıra × (1 + fire)
yaş harç       = duvar hacmi − tuğla hacmi
kuru karışım   = yaş harç × 1,27
çimento        = kuru karışım ÷ (1 + oran) × 1.440 kg/m³
kum            = kuru karışım × oran ÷ (1 + oran)
```
1,27 katsayısı kum taneleri arasındaki boşlukları ve yaş karışımın büzülmesini karşılar.

## example | Örnek: 6 m × 2,70 m duvar
2,5 m² kapı düşülünce **13,7 m²** kalır. 19 × 19 tuğladan **m² başına 25 adet** gerekir; %5 fireyle **360 tuğla** alırsınız.

Derzler için yaklaşık **0,19 m³** harç gerekir: 1 : 4 karışımla **2 torba** 50 kg çimento ve 0,19 m³ kum. Tuğlası 14 ₺'den malzeme yaklaşık **5.712 ₺** tutar.

### 1 m² duvar için tuğla, bims ve gazbeton adet tablosu
Tek sıra duvar için yaygın blok ölçülerine göre m² başına net adet ve fireli sipariş miktarları:

| Malzeme (ölçü) | Derz | Net (adet/m²) | %5 fireli | %10 fireli |
| --- | --- | --- | --- | --- |
| Yatay delikli tuğla (19×19×13,5 cm) | 1 cm | 25,0 | 27 | 28 |
| Dolu tuğla (19×8,5×5 cm) | 1 cm | 52,6 | 56 | 58 |
| Bims blok (39×19×19 cm) | 1 cm | 12,5 | 14 | 14 |
| Gazbeton blok (60×25×20 cm) | 0 cm | 6,7 | 8 | 8 |

## tips | İpuçları
- Düz duvarda %5, çok köşe ve kesim olan duvarda %10 fire payı bırakın.
- Delikli tuğla ve boşluklu bims dolu tuğladan fazla harç çeker; harcı %10 – 20 artırın.
- Gazbeton gibi yapıştırıcıyla örülen bloklarda derzi 0 yapın; çimento-kum harcı hesaplanmaz.
- Temel, hatıl ve kolon betonunu hesaplamak için [Beton Hesaplama ve Torba Sayısı](/tr/beton-hesaplama-torba/) aracını kullanabilirsiniz.
- Örülen duvarın kaba ve ince sıva ihtiyacını çıkarmak için [Sıva ve Şap Hesaplama](/tr/siva-sap-hesaplama/) sayfasına geçebilirsiniz.
- Son kat boya veya fayans metrajı için [Boya, Duvar Kağıdı, Parke ve Fayans Hesaplama](/tr/boya-duvar-kagidi-parke-fayans-hesaplama/) aracına bakabilirsiniz.

## faq | Sık sorulan sorular
### 1 m² duvara kaç tuğla gider?
19 × 19 cm yatay delikli tuğladan yaklaşık 25, 8,5 × 19 cm'lik dolu tuğladan yaklaşık 52 adet.

### 1 m² duvara kaç bims gider?
39 × 19 cm bimsten m² başına yaklaşık 12,5 adet gerekir.

### Temel dahil mi?
Hayır. Temel ve hatıl betonu için beton hesaplama aracını kullanın.

### Gazbeton için nasıl hesaplarım?
Gazbeton blok ölçüsünü girin (örneğin 60 × 25 × 20 cm) ve derzi 0 yapın. Adet doğru çıkar; yapıştırıcı harcı torbasının üzerindeki m² sarfiyatına göre ayrıca alın.

### Çift sıra duvarda harç neden artıyor?
İki sıra arasında da bir derz kalır. Araç bu ara derzi de hesaba katar, bu yüzden harç tek sıranın iki katından biraz fazladır.

### Duvar harcı için çimento ve kum oranı nasıl seçilir?
İç bölme ve standart tuğla duvarlarda 1 : 4 veya 1 : 5 çimento-kum oranı yaygın olarak kullanılır. Daha yüksek dayanım istenen dış veya taşıyıcı özellikli duvarlarda 1 : 3 oranı tercih edilir.
