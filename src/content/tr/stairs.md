---
title: Merdiven Hesaplama – Basamak ve Eğim | CalcuDay
description: Kat yüksekliğinden basamak sayısını, rıht yüksekliğini, Blondel kuralıyla basamak genişliğini, eğim açısını, merdiven boyunu ve limon uzunluğunu yan görünüş çizimiyle hesaplayın.
h1: Merdiven Basamak Geometrisi Hesaplayıcı
lead: Rahat bir merdivende bütün rıhtlar eşittir, basamak adım boyuna uyar ve eğim 30 ile 37 derece arasındadır. Kat yüksekliğini girin, gerisini hesaplayıcıya bırakın.
---
## how | Nasıl kullanılır
1. Bitmiş döşemeden bitmiş döşemeye kat yüksekliğini ölçün ve kabul ettiğiniz en yüksek rıhtı yazın; genellikle 18 cm.
2. Basamak genişliğini boş bırakırsanız 2R + B = 63 cm kuralıyla hesaplanır; sabit bir değer de girebilirsiniz.
3. Basamak sayısını, açıyı ve merdiven boyunu okuyun, çizimi kontrol edin ve tablodaki alternatiflerle karşılaştırın.

## formula | Hesap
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

### Kat Yüksekliğine Göre Merdiven Basamak Tablosu
Maksimum 18 cm rıht ve **2R + B = 63 cm** Blondel kuralına göre tipik konut katları:

| Kat Yüksekliği | Rıht Sayısı | Rıht (R) | Basamak (B) | Plandaki Boy | Eğim Açısı |
| --- | --- | --- | --- | --- | --- |
| 250 cm | 14 | 17,9 cm | 27,3 cm | 3,55 m | 33,2° |
| 270 cm | 15 | 18,0 cm | 27,0 cm | 3,78 m | 33,7° |
| 280 cm | 16 | 17,5 cm | 28,0 cm | 4,20 m | 32,0° |
| 300 cm | 17 | 17,6 cm | 27,7 cm | 4,43 m | 32,5° |
| 320 cm | 18 | 17,8 cm | 27,4 cm | 4,66 m | 32,9° |

## tips | İpuçları
- Kaplama kalınlıklarını kat yüksekliğine ekleyin; yoksa ilk ya da son basamak farklı çıkar.
- Merdivenin her noktasında en az 2,10 m serbest baş yüksekliği bırakın.
- Dönüşlü merdivende önce düz kolu hesaplayın, balansmanlı basamakları sonra dağıtın.
- Rampa ya da çatı açısıyla karşılaştırmak için [eğim hesaplama (derece / yüzde)](/tr/egim-hesaplama-derece-yuzde/), betonarme merdiven hacmi için [beton hesaplama](/tr/beton-hesaplama-torba/) aracını kullanabilirsiniz.

## faq | Sık sorulan sorular
### Yönetmelik hangi ölçüleri istiyor?
Planlı Alanlar İmar Yönetmeliği konutlarda rıhtı en fazla 18 cm, basamak genişliğini en az 27 cm ve 2a + b = 60–64 cm olarak sınırlar. Ortak merdivenlerde kol genişliği en az 120 cm'dir.

### Neden basamak sayısı rıht sayısından bir eksik?
Üst kat döşemesi son basamak işlevini görür.

### Hangi açıdan sonra merdiven fazla diktir?
Yaklaşık 40°'nin üzerinde merdiven seyyar merdivene benzemeye başlar.

### 3 metre kat yüksekliğine kaç basamak sığar?
Konutlarda en fazla 18 cm rıht sınırına göre `300 ÷ 18 = 16,67` → yukarı yuvarlanarak **17 rıht** (`17,6 cm`) ve **16 basılabilir basamak** gerekir. 27,7 cm basamak genişliğiyle düz merdiven planda **4,43 m** yer kaplar.

### 2R + B (Blondel) kuralı ne işe yarar?
İnsan adım ritmini korumak için iki rıht yüksekliği ile bir basamak genişliğinin toplamını **60–64 cm** arasında tutar (ideal 63 cm). Bu aralıkta merdiven ne yorucu kadar dik ne de adımı bozacak kadar sığ olur.

### Sahanlık (ara dinlenme) ne zaman zorunludur?
Uzun tek kollu merdivenlerde güvenlik ve konfor için genellikle 12–16 rıhttan sonra en az kol genişliği kadar (ör. konut içi 90–100 cm, ortak alan 120 cm) düz sahanlık bırakılması önerilir.
