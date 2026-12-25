---
title: Çatı Eğimi, Çatı Alanı ve Kiremit Hesaplama | CalcuDay
description: Çatı eğimini derece ile yüzde arasında çevirin; gerçek çatı alanını, mahya yüksekliğini ve mertek boyunu bulun; kiremit, su yalıtım örtüsü ve mahya kiremidi miktarını tahmin edin.
h1: Çatı Eğimi, Alan ve Malzeme Hesaplayıcı
lead: Eğimli bir çatı her zaman altındaki binadan büyüktür. Bina ölçülerini ve eğimi girin; tek, beşik ya da kırma çatı için gerçek alanı ve malzeme listesini alın.
---
## how | Nasıl kullanılır
1. Çatı tipini seçin, bina uzunluğunu, genişliğini ve saçak payını girin.
2. Eğimi derece ya da yüzde olarak yazın; ilk kart diğer birime çevirir.
3. «Malzeme ve fiyatlar» bölümünde m² başına kiremit adedini, örtü rulo ölçüsünü, mahya kiremidini ve fiyatları ayarlayın.

## formula | Hesap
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

### Çatı Eğimine Göre Alan Çarpanı ve Kiremit Tablosu (100 m² Plan)
`Plan alanı = 100 m²`, m² başına **12 Marsilya kiremit** ve **%10 fire** varsayımıyla:

| Eğim (°) | Eğim (%) | Alan Çarpanı (`1/cos α`) | Gerçek Çatı Alanı | Tahmini Kiremit |
| --- | --- | --- | --- | --- |
| 15° | %26,8 | 1,035 | 103,5 m² | 1.367 adet |
| 25° | %46,6 | 1,103 | 110,3 m² | 1.456 adet |
| 30° | %57,7 | 1,155 | 115,5 m² | 1.524 adet |
| 35° | %70,0 | 1,221 | 122,1 m² | 1.612 adet |
| 45° | %100,0 | 1,414 | 141,4 m² | 1.867 adet |

## tips | İpuçları
- Seçtiğiniz kiremidin üreticinin verdiği en düşük eğimine uyun; alaturka kiremit genellikle Marsilya tipinden fazlasını ister.
- Çatı penceresi, dere ve baca dönüşleri kesimi artırır; fireyi %15 alın.
- Kiremit adedi modele göre m²'de 10 ile 16 arasında değişir. Teknik föyden doğrulayın.
- Sadece derece/yüzde dönüşümü için [eğim hesaplama](/tr/egim-hesaplama-derece-yuzde/), çatıya panel kurulumu için [güneş paneli geri dönüş süresi](/tr/gunes-paneli-geri-donus-hesaplama/) aracına göz atın.

## faq | Sık sorulan sorular
### Dereceyi yüzdeye nasıl çeviririm?
Yüzde = tan(derece) × 100. 30° yaklaşık %57,7, 35° %70 ve 45° %100 eğime karşılık gelir.

### Saçak hesaba dahil mi?
Evet. Saçak da kiremitle örtülür, bu yüzden miktara eklenir.

### Kırma çatının alanı beşik çatıdan fazla mı?
Aynı eğim ve aynı saçakla hayır, alan eşittir. Değişen, kırma mahyalar, mahya boyu ve kesim miktarıdır.

### 100 m² eve kaç adet kiremit gider?
50 cm saçakla plan yaklaşık 120–130 m² olur; 30° eğimde gerçek yüzey 140–150 m²'ye çıkar. m² başına 12 kiremit ve %10 fireyle ortalama **1.850–1.980 adet** kiremit gerekir.

### Kiremit çatı için en ideal eğim kaç derecedir?
Türkiye'de Marsilya tipi kiremitte genellikle **25°–35°** (`%47–%70`) tercih edilir. Yoğun kar yağan bölgelerde kar yükünü atmak için 35°–40° arası daha güvenlidir.

### Fire payı neden %10–15 eklenir?
Mahya birleşimleri, dere kesimleri, baca kenarları ve nakliye kırıkları nedeniyle düz yüzey alanının üzerine genellikle %10, karmaşık kırma çatılarda %15 fire eklenir.
