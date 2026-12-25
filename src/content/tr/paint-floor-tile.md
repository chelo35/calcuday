---
title: Boya, Parke ve Fayans Metrajı Hesaplama | CalcuDay
description: Bir oda için kaç litre boya, kaç rulo duvar kağıdı, kaç paket parke ya da kaç adet fayans gerektiğini kapı ve pencereleri düşerek, fire payıyla birlikte hesaplayın.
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

### Oda Büyüklüğüne Göre Yaklaşık Boya, Parke ve Fayans Tablosu
`2,60 m` tavan, **2 kat boya** (`10 m²/L`, tavan hariç) ve **%10 zemin firesi** varsayımıyla:

| Oda Taban Alanı | Net Duvar (yakl.) | Boya (2 kat) | Parke (2 m²/paket) | Fayans (60×60 cm) |
| --- | --- | --- | --- | --- |
| 10 m² (3,3×3 m) | ~29 m² | ~6 L | 6 paket | 31 adet |
| 14 m² (4×3,5 m) | ~36 m² | ~7,2 L | 8 paket | 43 adet |
| 20 m² (5×4 m) | ~43 m² | ~8,6 L | 11 paket | 62 adet |
| 30 m² (6×5 m) | ~54 m² | ~10,8 L | 17 paket | 92 adet |

## tips | İpuçları
- Duvar kağıdını ve fayansı aynı parti numarasından alın; üretimler arasında ton farkı olur.
- Çapraz ya da balıksırtı döşemede fireyi %15'e çıkarın.
- İleride tamir için bir paket zemin kaplamasını açmadan saklayın.
- Alt yüzey sıva ve şap ihtiyacı için [sıva ve şap hesaplama](/tr/siva-sap-hesaplama/), duvar örme hesabı için [tuğla ve bims hesaplama](/tr/tugla-bims-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Bir litre boya kaç m² boyar?
İyi bir plastik iç cephe boyası kat başına litrede 8 ile 12 m² arası örter. Yeni sıva fazla emer; önce astar sürün.

### Duvar kağıdında kapı genişliği neden düşülüyor?
Kapının üstüne tam şerit gitmez; kısa parçalar artıklardan çıkar.

### Gömme dolabın altını düşmeli miyim?
Zemin kaplaması dolabın altına girmiyorsa evet. Uzunluğu ya da genişliği aynı ölçüde azaltın.

### 15 litre (20 kg) boya kaç m² alan boyar?
Standart iç cephe plastik boyasının 15 litrelik kovası tek katta ortalama **130–165 m²**, çift katta ise **65–80 m²** alanı örter. Koyu renkten açık renge geçişte 3. kat veya astar gerekebilir.

### Fayans ve parke için fire payı yüzde kaç alınmalıdır?
Düz döşemede genellikle **%10**, çapraz (diyagonal) veya balıksırtı döşemede **%15** fire bırakılır. Küçük ve çok köşeli banyolarda %15 daha güvenlidir.

### 1 m²'ye kaç adet 60×60 cm fayans gider?
Her bir 60×60 cm seramik **0,36 m²** kaplar; `1 ÷ 0,36 = 2,78` adet. %10 fire eklendiğinde m² başına yaklaşık **3,1 adet** almanız önerilir.
