---
title: Standart Sapma ve Güven Aralığı Hesaplama | CalcuDay
description: Sayı listenizi yapıştırın; ortalama, medyan, örneklem veya ana kütle standart sapması, standart hata ve %90, %95, %99 güven aralığını anında görün.
h1: Standart Sapma ve Güven Aralığı Hesaplayıcı
lead: İki sınıfın ortalaması aynı olabilir, ama notlar bambaşka dağılabilir. Verilerinizi yapıştırın; ne kadar yayıldıklarını ve gerçek ortalamayı ne kadar hassas tahmin ettiklerini görün.
---
## how | Nasıl kullanılır
1. Değerleri kutuya yapıştırın ya da yazın. Boşluk, satır sonu ve noktalı virgül ayırıcı olarak çalışır; Excel'den bir sütunu doğrudan kopyalayabilirsiniz.
2. Verinin bir örneklem mi (çoğu durumda öyledir) yoksa ana kütlenin tamamı mı olduğunu seçin.
3. Güven düzeyini belirleyin. Kartlar ortalama, standart sapma, güven aralığı ve medyanı gösterir; altta nokta grafiği, histogram ve tam tablo yer alır.

## formula | Standart sapma nasıl hesaplanır? Varyans ve güven aralığı formülü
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

### Güven aralığı karşılaştırma tablosu (n = 12, ortalama 81,5, s = 9,15)
İstatistikte **standart sapma**, verilerin ortalama etrafında ne kadar yayıldığını gösterir; karesi ise **varyans** (bu örnekte s² = 83,73) olarak adlandırılır. Aynı örneklem için üç farklı güven düzeyi:

| Güven düzeyi | t değeri (sd = 11) | Hata payı (±) | Alt sınır | Üst sınır |
| --- | --- | --- | --- | --- |
| %90 | 1,796 | ± 4,74 | 76,8 | 86,2 |
| %95 | 2,201 | ± 5,81 | 75,7 | 87,3 |
| %99 | 3,106 | ± 8,20 | 73,3 | 89,7 |

## tips | İpuçları
- Grubun tamamını ölçmediyseniz örneklem seçeneğini kullanın. n − 1'e bölmek, ortalamanın aynı veriden tahmin edilmesinden doğan sapmayı düzeltir.
- Hata payını yarıya indirmek için yaklaşık dört kat veri gerekir.
- Tek bir uç değer ortalamayı çekiyorsa medyanı ve çeyrekler açıklığını raporlayın.
- Vize, final ve ağırlıklı ders puanlarınızdan hedef geçme notunu hesaplamak için [Not Ortalaması ve Final Notu Hesaplama](/tr/not-ortalamasi-final-notu-hesaplama/) aracını kullanabilirsiniz.

## faq | Sık sorulan sorular
### %95 güven aralığı ne anlama gelir?
Örnekleme çok kez tekrarlansa, bu yolla hesaplanan aralıkların yaklaşık %95'i gerçek ortalamayı içerirdi.

### Neden 1,96 yerine t kullanılıyor?
Gerçek yayılım bilinmiyor ve veriden tahmin ediliyor. t dağılımı bu belirsizliği hesaba katar; 30 değerin üzerinde 1,96'ya yaklaşır.

### Ondalık virgül kullanabilir miyim?
Evet, “7,5” 7,5 olarak okunur. Bu durumda değerleri boşluk ya da noktalı virgülle ayırın.

### Değişim katsayısı ne işe yarar?
Standart sapmanın ortalamaya oranıdır. Farklı ölçeklerdeki verileri, örneğin 100 üzerinden notlarla 20 üzerinden notları, yayılım açısından karşılaştırmanızı sağlar; örnekteki sınıf için %11,2'dir.

### Örneklem ve ana kütle standart sapması arasındaki fark nedir?
Örneklem hesaplamasında sapmayı düzeltmek için kareler toplamı n − 1'e bölünür; ana kütlenin tamamı elinizdeyse doğrudan n kullanılır. Bu nedenle aynı veri seti için örneklem standart sapması ana kütle değerinden biraz daha yüksek çıkar.

### Hata payını nasıl azaltabilirim?
Hata payı örneklem büyüklüğünün kareköküyle ters orantılıdır (SH = s ÷ √n). Hata payını yaklaşık yarıya indirmek için veri sayısını dört katına çıkarmanız veya daha düşük bir güven düzeyi (%95 yerine %90) seçmeniz gerekir.

### Verilerim çok uç değerler içeriyorsa neyi raporlamalıyım?
Tek bir çok yüksek veya çok düşük değer aritmetik ortalamayı ve standart sapmayı yukarı ya da aşağı çekebilir. Çarpık dağılımlarda merkezin ve yayılımın daha gerçekçi resmi için medyan ve çeyrekler açıklığını (IQR) raporlamak daha uygundur.

### Excel verilerini bu hesaplayıcıya nasıl aktarabilirim?
Excel veya Google Sheets'te tek bir sütundaki sayıları seçip kopyalayın ve doğrudan giriş kutusuna yapıştırın. Satır sonu, boşluk ve noktalı virgül ayırıcı olarak otomatik algılanır.
