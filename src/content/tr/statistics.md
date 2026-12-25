---
title: Standart Sapma ve Güven Aralığı Hesaplama | CalcuDay
description: Bir sayı listesi yapıştırın; ortalama, medyan, çeyrekler, örneklem ya da ana kütle standart sapması, standart hata ve %90, %95 veya %99 güven aralığını hemen görün.
h1: Standart Sapma ve Güven Aralığı Hesaplayıcı
lead: İki sınıfın ortalaması aynı olabilir, ama notlar bambaşka dağılabilir. Verilerinizi yapıştırın; ne kadar yayıldıklarını ve gerçek ortalamayı ne kadar hassas tahmin ettiklerini görün.
---
## how | Nasıl kullanılır
1. Değerleri kutuya yapıştırın ya da yazın. Boşluk, satır sonu ve noktalı virgül ayırıcı olarak çalışır; Excel'den bir sütunu doğrudan kopyalayabilirsiniz.
2. Verinin bir örneklem mi (çoğu durumda öyledir) yoksa ana kütlenin tamamı mı olduğunu seçin.
3. Güven düzeyini belirleyin. Kartlar ortalama, standart sapma, güven aralığı ve medyanı gösterir; altta nokta grafiği, histogram ve tam tablo yer alır.

## formula | Formüller
Güven aralığı, az veride daha geniş olan Student t dağılımıyla hesaplanır:

```
ortalama          x̄ = Σx ÷ n
örneklem SS       s = √( Σ(x − x̄)² ÷ (n − 1) )
ana kütle SS      σ = √( Σ(x − x̄)² ÷ n )
standart hata     SH = s ÷ √n
güven aralığı     x̄ ± t(1 − α/2; n − 1) × SH
```

Çeyrekler sıralı değerler arasında doğrusal enterpolasyonla bulunur; Excel'deki DÖRTTEBİRLİK.DHL ile aynı sonucu verir.

## example | Örnek: bir şubenin deneme sınavı puanları
Bir öğretmen 12 öğrencinin 100 üzerinden puanlarını giriyor: **72, 85, 90, 66, 78, 88, 95, 70, 81, 84, 77, 92**. Ortalama **81,5**, medyan **82,5** çıkar.

Örneklem standart sapması **9,15** puandır; yani tipik bir öğrenci ortalamadan dokuz puan kadar uzaktadır. Standart hata 2,64'tür.

11 serbestlik derecesinde t = 2,201 olduğundan hata payı **± 5,81**, %95 güven aralığı **75,7 ile 87,3** arasıdır. %99'da aralık 73,3–89,7'ye genişler, %90'da 76,8–86,2'ye daralır.

### Güven Düzeyine Göre Kritik Değerler (z ve t Tablosu)
Örneklem büyüklüğü küçükken Student t, büyükken normal dağılım `z` değeri kullanılır:

| Güven Düzeyi | `α` | Büyük Örneklem (`z`) | `n = 10` (`df = 9`) | `n = 20` (`df = 19`) |
| --- | --- | --- | --- | --- |
| %90 | 0,10 | 1,645 | 1,833 | 1,729 |
| %95 | 0,05 | 1,960 | 2,262 | 2,093 |
| %99 | 0,01 | 2,576 | 3,250 | 2,861 |

## tips | İpuçları
- Grubun tamamını ölçmediyseniz örneklem seçeneğini kullanın. n − 1'e bölmek, ortalamanın aynı veriden tahmin edilmesinden doğan sapmayı düzeltir.
- Hata payını yarıya indirmek için yaklaşık dört kat veri gerekir.
- Tek bir uç değer ortalamayı çekiyorsa medyanı ve çeyrekler açıklığını raporlayın.
- Ders notları ve final hedefi için [not ortalaması ve final notu hesaplama](/tr/not-ortalamasi-final-notu-hesaplama/), diğer eğitim ve mutfak araçları için [matematik ve eğitim hesaplayıcılarına](/tr/matematik-egitim-mutfak-hesaplama/) geçebilirsiniz.

## faq | Sık sorulan sorular
### %95 güven aralığı ne anlama gelir?
Örnekleme çok kez tekrarlansa, bu yolla hesaplanan aralıkların yaklaşık %95'i gerçek ortalamayı içerirdi.

### Neden 1,96 yerine t kullanılıyor?
Gerçek yayılım bilinmiyor ve veriden tahmin ediliyor. t dağılımı bu belirsizliği hesaba katar; 30 değerin üzerinde 1,96'ya yaklaşır.

### Ondalık virgül kullanabilir miyim?
Evet, “7,5” 7,5 olarak okunur. Bu durumda değerleri boşluk ya da noktalı virgülle ayırın.

### Değişim katsayısı ne işe yarar?
Standart sapmanın ortalamaya oranıdır. Farklı ölçeklerdeki verileri, örneğin 100 üzerinden notlarla 20 üzerinden notları, yayılım açısından karşılaştırmanızı sağlar; örnekteki sınıf için %11,2'dir.

### Örneklem (`n − 1`) ve ana kütle (`n`) standart sapması arasındaki fark nedir?
Tüm grubu ölçüyorsanız (ör. bir sınıfın tamamı) `n`'ye bölünen ana kütle standart sapması (`σ`) kullanılır. Büyük bir kitleden seçilen bir parçayı ölçüyorsanız sapmayı düzeltmek için `n − 1`'e bölünen örneklem standart sapması (`s`) tercih edilir.

### Hata payını küçültmek için kaç kat veri gerekir?
Standart hata `1 / √n` ile küçülür; bu yüzden güven aralığını yarıya indirmek için veri sayısını **4 katına**, üçte birine indirmek için **9 katına** çıkarmak gerekir.
