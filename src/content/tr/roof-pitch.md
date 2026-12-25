---
title: Çatı Eğimi, Çatı Alanı ve Kiremit Hesaplama | CalcuDay
description: Tek, beşik veya kırma çatı tipi için gerçek alanı ve malzeme listesini alın. Çatı eğimi, saçak payı ve fire oranına göre maliyet tahmini yapın.
h1: Çatı Eğimi, Alan ve Malzeme Hesaplayıcı
lead: Eğimli bir çatı her zaman altındaki binadan büyüktür. Bina ölçülerini ve eğimi girin; tek, beşik ya da kırma çatı için gerçek alanı ve malzeme listesini alın.
---
## how | Nasıl kullanılır
1. Çatı tipini seçin, bina uzunluğunu, genişliğini ve saçak payını girin.
2. Eğimi derece ya da yüzde olarak yazın; ilk kart diğer birime çevirir.
3. «Malzeme ve fiyatlar» bölümünde m² başına kiremit adedini, örtü rulo ölçüsünü, mahya kiremidini ve fiyatları ayarlayın.

## formula | Çatı eğimi nasıl hesaplanır? Formüller
Tek eğimli yüzeylerde alan yalnızca plan alanına ve açıya bağlıdır:

```
açı α          = derece ya da arctan(yüzde ÷ 100)
plan alanı     = (uzunluk + 2 × saçak) × (genişlik + 2 × saçak)
çatı alanı     = plan alanı ÷ cos α
mahya yüksekliği = yarım genişlik × tan α    (tek eğimde tam genişlik)
mertek boyu    = yarım genişlik ÷ cos α
kırma mahya    = √(2 × yarım genişlik² + yükseklik²)
kiremit        = çatı alanı × (1 + fire) × m² başına kiremit
```

Kırma çatıda da aynı formül geçerlidir: uçlardaki üçgen yüzeyler aynı eğimde olduğu için alanı aynı oranda büyütür.

## example | Örnek: 10 × 8 m kırma çatılı müstakil ev
**50 cm** saçakla plan 11 × 9 m, yani 99 m² olur. **30°** eğimde çatı yüzeyi **114,3 m²** eder.

Marsilya tipi kiremitte m² başına 12 adet ve %10 fireyle **1.509 kiremit** ile 75 m²'lik **iki rulo** su yalıtım örtüsü gerekir. Kiremit ₺28, rulo ₺1.800 alınırsa malzeme yaklaşık **₺45.852** tutar.

Mahya saçaktan **2,60 m** yukarıda kalır, her mertek **5,20 m**'dir. Kırma çatıda 2 m mahya, 6,87 m'lik dört kırma mahya ve oluk için 40 m saçak çıkar; toplam 89 mahya kiremidi yeter.

### Çatı eğim çarpanı ve mahya yüksekliği tablosu
Farklı eğimlerde 100 m² plan alanı için gerçek çatı yüzeyi ve 4,5 m yarım genişlikte (9 m bina genişliği) mahya yüksekliği:

| Eğim (derece) | Eğim (yüzde) | Alan çarpanı | 100 m² planda çatı alanı | Mahya yüksekliği (4,5 m) |
| --- | --- | --- | --- | --- |
| 15,0° | %26,8 | 1,035 | 103,5 m² | 1,21 m |
| 18,3° | %33,0 | 1,053 | 105,3 m² | 1,49 m |
| 25,0° | %46,6 | 1,103 | 110,3 m² | 2,10 m |
| 30,0° | %57,7 | 1,155 | 115,5 m² | 2,60 m |
| 35,0° | %70,0 | 1,221 | 122,1 m² | 3,15 m |
| 45,0° | %100,0 | 1,414 | 141,4 m² | 4,50 m |

Türkiye'de sık sorulan **%33 eğim** yaklaşık **18,3°** açısına karşılık gelir; **33°** eğim ise %64,9'dur.

## tips | İpuçları
- Seçtiğiniz kiremidin üreticinin verdiği en düşük eğimine uyun; alaturka kiremit genellikle Marsilya tipinden fazlasını ister.
- Çatı penceresi, dere ve baca dönüşleri kesimi artırır; fireyi %15 alın.
- Kiremit adedi modele göre m²'de 10 ile 16 arasında değişir. Teknik föyden doğrulayın.
- Derece, yüzde, binde ve 1:x oranı arasında hızlı dönüşüm yapmak için [Eğim Hesaplama](/tr/egim-hesaplama-derece-yuzde/) aracını kullanabilirsiniz.
- Kalkan veya çevre duvarların metrajını da çıkarmak için [Tuğla ve Bims Hesaplama](/tr/tugla-bims-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Dereceyi yüzdeye nasıl çeviririm?
Yüzde = tan(derece) × 100. 30° yaklaşık %57,7, 35° %70 ve 45° %100 eğime karşılık gelir.

### Saçak hesaba dahil mi?
Evet. Saçak da kiremitle örtülür, bu yüzden miktara eklenir.

### Kırma çatının alanı beşik çatıdan fazla mı?
Aynı eğim ve aynı saçakla hayır, alan eşittir. Değişen, kırma mahyalar, mahya boyu ve kesim miktarıdır.

### Çatı alanı hesaplanırken saçak payı nasıl eklenir?
Saçak payı her iki yönde de binanın uzunluğuna ve genişliğine ikişer kez eklenerek plan alanı bulunur: (uzunluk + 2 × saçak) × (genişlik + 2 × saçak). Ardından bu alan eğim açısının kosinüsüne bölünerek gerçek çatı yüzeyine ulaşılır.

### Mertek boyu nasıl hesaplanır?
Mertek boyu, saçak dahil yarım bina genişliğinin eğim açısının kosinüsüne bölünmesiyle bulunur (mertek = yarım genişlik ÷ cos α). Tek eğimli çatıda ise yarım genişlik yerine tam genişlik kullanılır.

### Kırma çatı mahya uzunluğu nasıl bulunur?
Kırma çatıdaki eğik mahya (sırt) boyu, yarım genişlik ve mahya yüksekliğinden Pisagor bağıntısıyla hesaplanır: √(2 × yarım genişlik² + mahya yüksekliği²). Dört köşede de aynı eğim varsa dört kırma mahya eşit uzunluktadır.

### Kiremit miktarı hesaplanırken fire payı neden önemlidir?
Çatı penceresi, baca kenarı, dere ve kırma mahya kesimleri düzgün dikdörtgen döşemeye göre daha fazla kiremit harcatır. Standart çatılarda %10, girintili veya kırma çatılarda %15 fire eklemek malzeme eksiğini önler.
