---
title: Beton Hacmi ve Torba Fiyatı Hesaplama | CalcuDay
description: Beton hacmi, torba sayısı ve maliyet hesaplayıcı. Hazır torba ile transmikser arasındaki fiyat farkını ve gerekli çimento, kum, çakıl miktarını bulun.
h1: Beton Hacmi ve Hazır Torba Sayısı Hesaplayıcı
lead: Eksik beton dökümün ortasında soğuk derz bırakır, fazlası ise çöpe giden paradır. Her elemanı bir kez ölçün; hacmi, torba sayısını ve en ucuz alım yolunu birlikte görün.
---
## how | Nasıl kullanılır
1. Döşeme ya da grobeton için uzunluk, genişlik ve kalınlığı yazın; varsa yuvarlak kolonları ve merdiveni ekleyin. Kullanmadığınız bölümü sıfırda bırakın.
2. Fire payını seçin. Yüzde 5 ile 10 arası, bozuk zemini, sıçramaları ve mikserde kalan betonu karşılar.
3. Torba ağırlığını, torba fiyatını ve hazır betonun m³ fiyatını girin. «Şantiyede karışım» bölümü çimento, kum, çakıl ve su miktarını verir.

## formula | Hesap yöntemi
Her eleman metreküpe çevrilir, sonra toplanır:

```
döşeme       = uzunluk × genişlik × kalınlık
kolon        = π × (çap ÷ 2)² × yükseklik × adet
basamak      = rıht × basamak derinliği ÷ 2 × genişlik
merdiven plağı = √(rıht² + basamak²) × kalınlık × genişlik
toplam       = (döşeme + kolon + merdiven) × (1 + fire)
torba        = toplam × 2.100 kg/m³ ÷ torba ağırlığı
çimento      = toplam × 350 kg/m³
```

Karışım oranı m³ başına 350 kg çimento, 750 kg kum, 1.150 kg çakıl ve 175 litre sudur; kabaca C25 sınıfına denk gelir.

## example | Örnek: bahçe döşemesi, kolonlar ve dış merdiven
**5 × 4 m** ölçüsünde, **12 cm** kalınlıkta bir döşeme 2,40 m³ tutar. **30 cm** çaplı ve **3 m** boyunda dört kolon 0,85 m³, 17,5 × 28 cm ölçülü **12 basamaklı** ve 1 m genişliğindeki merdiven 0,89 m³ ekler.

Net **4,14 m³** eder, %7 fireyle **4,43 m³** olur. Hazır torbayla yaparsanız **25 kg'lık 372 torba**, yani dokuz tondan fazla malzeme ve yaklaşık **₺66.960** gerekir. Aynı hacim C25 hazır beton m³ başına ₺3.650'den yaklaşık **₺16.155** tutar.

Betonu şantiyede kendiniz karacaksanız **50 kg'lık 31 torba çimento** (1.549 kg), 3,3 ton kum, 5,1 ton çakıl ve 775 litre su hazırlayın.

### m³ beton hesaplama ve C25 malzeme tablosu
Hazır kuru beton torba sayısı ile şantiyede C25 karışım için gereken çimento, kum, çakıl ve su miktarları:

| Hacim (m³) | 25 kg hazır torba | 50 kg hazır torba | Çimento (50 kg) | Kum (ton) | Çakıl (ton) | Su (L) |
| --- | --- | --- | --- | --- | --- | --- |
| 0,5 m³ | 42 | 21 | 4 | 0,38 t | 0,58 t | 88 L |
| 1 m³ | 84 | 42 | 7 | 0,75 t | 1,15 t | 175 L |
| 2 m³ | 168 | 84 | 14 | 1,50 t | 2,30 t | 350 L |
| 5 m³ | 420 | 210 | 35 | 3,75 t | 5,75 t | 875 L |
| 10 m³ | 840 | 420 | 70 | 7,50 t | 11,50 t | 1.750 L |

## tips | İpuçları
- Bir metreküpün üzerinde transmikser neredeyse her zaman daha ucuzdur. Eksik yük farkını ve pompa ücretini önceden sorun.
- Kalınlığı birkaç noktadan ölçün: 20 m²'de 2 cm fazlalık 0,4 m³ ek beton demektir.
- Hazır torba küçük temeller, ankrajlar ve kamyonun giremediği yerler için pratiktir.
- Betonarme merdivenin rıht, basamak ve eğim ölçülerini belirlemek için [Merdiven Basamak Hesaplama](/tr/merdiven-basamak-hesaplama/) aracını kullanabilirsiniz.
- Döküm sonrası yüzey şapı ve duvar sıvası miktarı için [Sıva ve Şap Hesaplama](/tr/siva-sap-hesaplama/) sayfasına geçebilirsiniz.
- Temel veya döşeme üzerine örülecek duvar bloğunu hesaplamak için [Tuğla ve Bims Hesaplama](/tr/tugla-bims-hesaplama/) aracına bakabilirsiniz.

## faq | Sık sorulan sorular
### Bir metreküp beton kaç torba eder?
Yaklaşık 84 adet 25 kg'lık ya da 42 adet 50 kg'lık hazır kuru beton torbası.

### Evde hangi beton sınıfı kullanılır?
TS EN 206 ve Türkiye Bina Deprem Yönetmeliği taşıyıcı elemanlarda en az C25 ister. Kesin sınıfı statik proje belirler.

### Merdiven plağı nedir?
Basamakları taşıyan eğimli betonarme plaktır. Kalınlığı eğime dik ölçülür, genellikle 12–15 cm'dir.

### Şantiyede C25 beton karışımı nasıl yapılır?
Yaklaşık 1 m³ C25 sınıfı beton elde etmek için 350 kg çimento (7 torba 50 kg), 750 kg kum, 1.150 kg çakıl ve 175 litre su oranları kullanılır. Su-çimento oranını aşmamak dayanım için kritiktir.

### Beton dökümünde fire payı neden önemlidir?
Kalıp içi bozuk zemin, döküm sırasındaki sıçramalar, el arabası kayıpları ve mikser tamburunda kalan beton nedeniyle net geometrik hacimden fazla malzeme gerekir. Yüzde 5 ile 10 arası fire payı soğuk derz riskini önler.
