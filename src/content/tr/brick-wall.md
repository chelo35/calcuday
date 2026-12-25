---
title: Tuğla Hesaplama – Duvar ve Harç Miktarı | CalcuDay
description: Kapı ve pencere boşlukları düşülmüş bir duvar için kaç tuğla, bims ya da gazbeton gerektiğini, harç hacmini, çimento torbasını, kumu ve malzeme maliyetini hesaplayın.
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

### 1 m² Duvara Giden Tuğla, Bims ve Gazbeton Tablosu
Standart **1 cm derz** (gazbetonda 0 cm yapıştırıcı) ve tek sıra duvar hesabı (`%5` fire hariç):

| Blok Türü | Ölçü (Boy × Yükseklik × Kalınlık) | 1 m² İçin Adet | %5 Fireli (10 m²) |
| --- | --- | --- | --- |
| Yatay delikli tuğla | 19 × 19 × 13,5 cm | 25 adet | 263 adet |
| Dolu tuğla (8,5'luk) | 19 × 8,5 × 9 cm | 52,6 adet | 553 adet |
| Bims blok (19'luk) | 39 × 19 × 19 cm | 12,5 adet | 132 adet |
| Gazbeton (Ytong) | 60 × 25 × 20 cm | 6,7 adet | 71 adet |

## tips | İpuçları
- Düz duvarda %5, çok köşe ve kesim olan duvarda %10 fire payı bırakın.
- Delikli tuğla ve boşluklu bims dolu tuğladan fazla harç çeker; harcı %10 – 20 artırın.
- Gazbeton gibi yapıştırıcıyla örülen bloklarda derzi 0 yapın; çimento-kum harcı hesaplanmaz.
- Duvarı ördükten sonra sıva hesabı için [sıva ve şap hesaplama](/tr/siva-sap-hesaplama/), temel ve hatıl için [beton hesaplama](/tr/beton-hesaplama-torba/) aracını kullanabilirsiniz.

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

### 1 palet tuğla veya bims kaç m² duvar örer?
Standart bir palet 13,5'luk yatay delikli tuğlada genelde yaklaşık 180–240 adet bulunur ve bu **7–9,5 m²** duvar örer. 19'luk bims paletlerinde ise ortalama 60–72 adet (**4,8–5,8 m²**) yer alır; sipariş öncesi üreticinin palet adedini doğrulayın.

### 10 m² tuğla duvara kaç torba çimento gerekir?
13,5'luk tuğla ve 1:4 harç oranında yaklaşık **0,14 m³** harç gerekir; bu da ortalama **1,5–2 torba** 50 kg çimento demektir. Delikli tuğla boşluklarına dolan harç için %10–20 pay ekleyin.
