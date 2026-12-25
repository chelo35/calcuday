---
title: Beton Hesaplama – m³ ve Torba Sayısı | CalcuDay
description: Döşeme, yuvarlak kolon ve merdiven için gereken beton hacmini fire payıyla hesaplayın; kaç torba hazır kuru beton gerektiğini ve transmikser fiyatıyla karşılaştırmasını görün.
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

### Döşeme Kalınlığına Göre Beton Hacmi ve Torba Tablosu (10 m² Alan)
**%7 fire** ve C25 sınıfı (`350 kg/m³` çimento, `2.100 kg/m³` kuru beton) varsayımıyla:

| Kalınlık | Net Hacim | %7 Fireli Hacim | 25 kg Hazır Torba | Çimento (50 kg) |
| --- | --- | --- | --- | --- |
| 8 cm (yürüyüş yolu) | 0,80 m³ | 0,86 m³ | ~72 torba | ~6 torba |
| 10 cm (bahçe / veranda) | 1,00 m³ | 1,07 m³ | ~90 torba | ~7,5 torba |
| 12 cm (hafif otopark) | 1,20 m³ | 1,28 m³ | ~108 torba | ~9 torba |
| 15 cm (araç / ağır zemin) | 1,50 m³ | 1,61 m³ | ~135 torba | ~11,2 torba |

## tips | İpuçları
- Bir metreküpün üzerinde transmikser neredeyse her zaman daha ucuzdur. Eksik yük farkını ve pompa ücretini önceden sorun.
- Kalınlığı birkaç noktadan ölçün: 20 m²'de 2 cm fazlalık 0,4 m³ ek beton demektir.
- Hazır torba küçük temeller, ankrajlar ve kamyonun giremediği yerler için pratiktir.
- Basamak ve rıht ölçüsü için [merdiven basamak hesaplama](/tr/merdiven-basamak-hesaplama/), üst kaplama şap hesabı için [sıva ve şap hesaplama](/tr/siva-sap-hesaplama/) aracını kullanabilirsiniz.

## faq | Sık sorulan sorular
### Bir metreküp beton kaç torba eder?
Yaklaşık 84 adet 25 kg'lık ya da 42 adet 50 kg'lık hazır kuru beton torbası.

### Evde hangi beton sınıfı kullanılır?
TS EN 206 ve Türkiye Bina Deprem Yönetmeliği taşıyıcı elemanlarda en az C25 ister. Kesin sınıfı statik proje belirler.

### Merdiven plağı nedir?
Basamakları taşıyan eğimli betonarme plaktır. Kalınlığı eğime dik ölçülür, genellikle 12–15 cm'dir.

### 1 m³ hazır betonda kaç torba çimento vardır?
C25 sınıfı beton için metreküpte ortalama **300–350 kg** çimento kullanılır; bu da **50 kg'lık 6–7 torba** çimentoya eşittir. Kalan ağırlığı kum, çakıl ve su oluşturur.

### 100 m² alana 15 cm beton kaç m³ eder?
Net hacim `100 × 0,15 = 15 m³`. Zemindeki dalgalanma ve pompa/mikser payı için **%7 fire** eklerseniz yaklaşık **16,1 m³** hazır beton sipariş etmek gerekir.

### Beton döküldükten sonra ne kadar sulanmalıdır?
Özellikle sıcak ve rüzgârlı havalarda çatlamayı önlemek için dökümden sonraki ilk **7 gün** boyunca beton yüzeyini düzenli nemlendirmek (kürleme) dayanımı belirgin biçimde artırır.
