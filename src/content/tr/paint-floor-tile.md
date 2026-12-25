---
title: Boya, Parke ve Fayans Metrajı Hesaplama | CalcuDay
description: Odanız için boya (litre), duvar kağıdı (rulo), parke (paket) ve banyo fayans metrajını kapı-pencere boşlukları ile fire dahil hesaplayın.
h1: Boya, Duvar Kağıdı, Parke ve Fayans Metrajı
lead: Odanın ölçülerini girin; duvarlar ve zemin için fireli, fiyatlı ve eksiksiz bir alışveriş listesi alın.
---
## how | Nasıl kullanılır
1. Odanın uzunluğunu, genişliğini, tavan yüksekliğini ve kapı ile pencere sayısını yazın. Standart boşluklar kendiliğinden düşülür.
2. Duvar için boya ya da duvar kağıdı seçin. Boyada kat sayısını, kutu verimini ve tavanın boyanıp boyanmayacağını; kağıtta rulo ölçüsünü ve desen tekrarını girin.
3. Zemin için parça ölçüsünü, paket başına m²'yi ve fire oranını yazın. Liste her kalemin miktarını ve tutarını gösterir.

## formula | Formüller
Duvar, zemin ve boşluklar ayrı ayrı hesaplanır:

```
duvar     = 2 × (uzunluk + genişlik) × yükseklik − kapı × 1,8 m² − pencere × 1,44 m²
boya      = (duvar + tavan) × kat ÷ verim
şerit     = (çevre − kapı genişlikleri) ÷ rulo eni
rulo      = şerit ÷ ⌊rulo boyu ÷ (yükseklik + desen tekrarı + 10 cm)⌋
zemin     = uzunluk × genişlik × (1 + fire)
paket     = zemin ÷ paket m²'si
süpürgelik = çevre − kapı genişlikleri
```

Kutu, rulo ve paket sayıları yukarı yuvarlanır, çünkü mağaza yarım paket satmaz.

## example | Örnek: 14 m²'lik yatak odası
**4 × 3,5 m** ölçüsünde, **2,60 m** tavan yüksekliğinde, bir kapı ve bir pencereli odanın brüt duvarı 39 m²'dir. 3,24 m² boşluk düşülünce **35,76 m²** kalır, tavan da **14 m²**'dir.

İki kat ve litre başına **10 m²** verimle 9,95 litre çıkar: **bir adet 10 litrelik kutu**. Duvar kağıdı seçerseniz 27 şerit gerekir; 10,05 m'lik bir rulodan üç şerit çıktığı için **9 rulo** alırsınız.

Zemin %10 fireyle 15,4 m² eder: 2 m²'lik **8 paket** laminat parke ya da 60 × 60 cm'lik **43 adet** fayans. 15,5 m süpürgelikle boyalı seçenek yaklaşık **₺12.196** tutar; ₺2.000 boya, ₺8.800 parke ve ₺1.396 süpürgelik. Duvar kağıdıyla toplam **₺18.046**'ya çıkar.

### Oda büyüklüğüne göre boya, duvar kağıdı, parke ve fayans tablosu
2,60 m tavan yüksekliği, bir kapı (1,8 m²) ve bir pencere (1,44 m²) düşülmüş odalar için tipik ihtiyaç (boya 2 kat / 10 m²/L, 53 cm × 10,05 m rulo, 2 m² parke paketi, 60×60 cm fayans ve %10 zemin firesi):

| Oda ölçüsü | Net duvar | Boya (duvar+tavan) | Duvar kağıdı | Laminat parke | Fayans (60×60) |
| --- | --- | --- | --- | --- | --- |
| 12 m² (4×3 m) | 33,16 m² | 9,0 L | 9 rulo | 7 paket | 37 adet |
| 14 m² (4×3,5 m) | 35,76 m² | 10,0 L | 9 rulo | 8 paket | 43 adet |
| 16 m² (4×4 m) | 38,36 m² | 10,9 L | 10 rulo | 9 paket | 49 adet |
| 20 m² (5×4 m) | 43,56 m² | 12,7 L | 11 rulo | 11 paket | 62 adet |

## tips | İpuçları
- Duvar kağıdını ve fayansı aynı parti numarasından alın; üretimler arasında ton farkı olur.
- Çapraz ya da balıksırtı döşemede fireyi %15'e çıkarın.
- İleride tamir için bir paket zemin kaplamasını açmadan saklayın.
- Boya veya fayans öncesi yüzey hazırlığı için [Sıva ve Şap Hesaplama](/tr/siva-sap-hesaplama/) aracını kullanabilirsiniz.
- Yeni bölme duvar örecekseniz blok ve harç miktarını [Tuğla ve Bims Hesaplama](/tr/tugla-bims-hesaplama/) sayfasında çıkarabilirsiniz.
- Çatı katı tadilatında eğimli yüzey ve kiremit hesabı için [Çatı Eğimi ve Alan Hesaplama](/tr/cati-egimi-alan-hesaplama/) aracına geçebilirsiniz.

## faq | Sık sorulan sorular
### Bir litre boya kaç m² boyar?
İyi bir plastik iç cephe boyası kat başına litrede 8 ile 12 m² arası örter. Yeni sıva fazla emer; önce astar sürün.

### Duvar kağıdında kapı genişliği neden düşülüyor?
Kapının üstüne tam şerit gitmez; kısa parçalar artıklardan çıkar.

### Gömme dolabın altını düşmeli miyim?
Zemin kaplaması dolabın altına girmiyorsa evet. Uzunluğu ya da genişliği aynı ölçüde azaltın.

### Banyo duvar fayans hesaplaması nasıl yapılır?
Banyonun çevre uzunluğunu kaplama yapılacak yükseklikle çarpıp kapı ve pencere boşluklarını düşün. Ardından kesim kayıpları için %10 (çapraz döşemede %15) fire ekleyip tek fayans alanına bölerek sonucu yukarı yuvarlayın.

### Boya uygulamasında duvar alan sarfiyatı nasıl hesaplanır?
Net duvar alanını (brüt duvar − kapı − pencere) tavan boyanacaksa tavan alanıyla toplayıp kat sayısıyla çarpın, ardından boyanın m²/L verimine bölün. Yeni sıvalı veya koyu renkten açık renge dönen duvarlarda astar katını ayrıca ekleyin.
