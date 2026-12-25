---
title: Merdiven Basamak Sayısı ve Genişliği Hesaplama | CalcuDay
description: Merdiven basamak sayısı, rıht yüksekliği ve eğim açısını hesaplayın. Blondel kuralı (2h + b) ile konfor kontrolü yaparak ideal basamak ölçülerini bulun.
h1: Merdiven Basamak Hesaplama
lead: Rahat bir merdivende bütün rıhtlar eşittir, basamak adım boyuna uyar ve eğim 30 ile 37 derece arasındadır. Kat yüksekliğini girin, gerisini hesaplayıcıya bırakın.
---
## how | Nasıl kullanılır
1. Bitmiş döşemeden bitmiş döşemeye kat yüksekliğini ölçün ve kabul ettiğiniz en yüksek rıhtı yazın; genellikle 18 cm.
2. Basamak genişliğini boş bırakırsanız 2R + B = 63 cm kuralıyla hesaplanır; sabit bir değer de girebilirsiniz.
3. Basamak sayısını, açıyı ve merdiven boyunu okuyun, çizimi kontrol edin ve tablodaki alternatiflerle karşılaştırın.

## formula | Merdiven formülü: rıht yüksekliği ve basamak genişliği hesaplama
Bütün rıhtların eşit olması gerektiğinden önce rıht sayısı yukarı yuvarlanır:

```
rıht sayısı    n = ⌈kat yüksekliği ÷ en fazla rıht⌉
rıht           R = kat yüksekliği ÷ n
basamak        B = 63 cm − 2 × R        (boşsa)
basamak adedi  = n − 1
merdiven boyu  = (n − 1) × B
eğim açısı     = arctan(R ÷ B)
limon          ≈ √(yükseklik² + boy²)
```

Blondel kuralı ortalama insan adımını taklit eder. Sonuç 60 ile 64 cm arasındaysa merdiven doğal bir ritimle çıkılır.

## example | Örnek: 2,80 m kat yüksekliği olan dubleks
**280 cm** yükseklik ve **18 cm** en fazla rıhtla **16 rıht** çıkar, her biri **17,5 cm**. Blondel kuralı **28 cm** basamak verir, yani 15 basılabilir basamak.

Eğim **32°** olur ve çok rahattır. Merdiven planda **4,20 m** yer kaplar, her limon yaklaşık **5,05 m**'dir.

Yer 3,60 m'ye sıkışıyorsa 15 rıhta inebilirsiniz: rıht 18,7 cm'ye çıkar ve yönetmelik sınırını aşar. Daha iyi çözüm 26 cm sabit basamaktır; açı 33,9°, boy 3,90 m olur. Gerçek bir dar alanda sahanlıklı ya da dönüşlü plan düşünün.

### Kat yüksekliğine göre merdiven basamak ve eğim tablosu
En fazla 18 cm rıht ve 2R + B = 63 cm Blondel kuralına göre sık kullanılan konut kat yüksekliklerinin ölçüleri:

| Kat yüksekliği | Rıht sayısı | Rıht (R) | Basamak (B) | Basamak adedi | Merdiven boyu | Eğim | Limon boyu |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 260 cm | 15 | 17,3 cm | 28,3 cm | 14 | 3,97 m | 31,5° | 4,74 m |
| 270 cm | 15 | 18,0 cm | 27,0 cm | 14 | 3,78 m | 33,7° | 4,65 m |
| 280 cm | 16 | 17,5 cm | 28,0 cm | 15 | 4,20 m | 32,0° | 5,05 m |
| 300 cm | 17 | 17,6 cm | 27,7 cm | 16 | 4,43 m | 32,5° | 5,35 m |
| 320 cm | 18 | 17,8 cm | 27,4 cm | 17 | 4,67 m | 32,9° | 5,66 m |

## tips | İpuçları
- Kaplama kalınlıklarını kat yüksekliğine ekleyin; yoksa ilk ya da son basamak farklı çıkar.
- Merdivenin her noktasında en az 2,10 m serbest baş yüksekliği bırakın.
- Dönüşlü merdivende önce düz kolu hesaplayın, balansmanlı basamakları sonra dağıtın.
- Bulduğunuz merdiven açısını yüzde, oran ve binde karşılığıyla karşılaştırmak için [Eğim Hesaplama](/tr/egim-hesaplama-derece-yuzde/) aracını kullanabilirsiniz.
- Betonarme merdiven dökecekseniz yaklaşık beton hacmi ve torba miktarını planlamak için [Beton Hesaplama ve Torba Sayısı](/tr/beton-hesaplama-torba/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Yönetmelik hangi ölçüleri istiyor?
Planlı Alanlar İmar Yönetmeliği konutlarda rıhtı en fazla 18 cm, basamak genişliğini en az 27 cm ve 2a + b = 60–64 cm olarak sınırlar. Ortak merdivenlerde kol genişliği en az 120 cm'dir.

### Neden basamak sayısı rıht sayısından bir eksik?
Üst kat döşemesi son basamak işlevini görür.

### Hangi açıdan sonra merdiven fazla diktir?
Yaklaşık 40°'nin üzerinde merdiven seyyar merdivene benzemeye başlar.

### İdeal merdiven eğimi kaç derece olmalıdır?
Günlük kullanımda rahat bir merdiven için eğimin 30° ile 37° arasında kalması önerilir; konutlarda en dengeli sonuç genellikle 31° – 34° bandındadır.

### Blondel kuralına göre konforlu bir basamak nasıl hesaplanır?
Konfor kontrolü 2 × rıht + basamak genişliği formülüyle yapılır. Çıkan değer 60 ile 64 cm arasındaysa (hedef genellikle 63 cm) adım ritmi doğal ve yorucu olmayan bir yapıda olur.

### Merdiven yaparken serbest baş yüksekliği ne kadar olmalıdır?
Üst döşeme veya kiriş altında çarpmayı önlemek için merdiven hattının her noktasında en az 2,10 m serbest baş yüksekliği bırakılmalıdır.

### Demir merdiven basamak hesaplaması farklı mıdır?
Temel geometri aynıdır: rıht yüksekliği, basamak sayısı ve Blondel kontrolü kat yüksekliğine göre değişmez. Ancak demir merdivende profil limonun et kalınlığı, sac veya ahşap basamak kaplama kalınlığı ve kaynaklı bağlantı payları kesim listesine ayrıca eklenmelidir.
