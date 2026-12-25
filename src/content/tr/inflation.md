---
title: Enflasyon Hesaplama – Alım Gücü | CalcuDay
description: Paranızın yıllar içinde ne kadar eridiğini, aynı sepetin gelecekteki fiyatını ve mevduat ya da fon getirinizin enflasyonu yenip yenmediğini hesaplayın.
h1: Enflasyon ve Alım Gücü Erime Hesaplayıcı
lead: Yastık altındaki para her yıl biraz daha az şey alır. Bugünkü paranızın gelecekte neye yeteceğini ve birikiminizin enflasyona karşı ne durumda olduğunu görün.
---
## how | Nasıl kullanılır?
1. Bir tutar, beklediğiniz ortalama yıllık enflasyon ve kaç yıl sonrasına bakmak istediğinizi girin.
2. Mevduat, fon ya da başka bir yatırımın yıllık getirisini yazarak reel getiriyi görün.
3. Dört özet sonucu okuyun; yıllık tabloda sepet fiyatını, nakdin ve birikimin değerini yıl yıl takip edin.

## formula | Formüller
Enflasyon da bileşik faiz gibi birikir, yalnızca sizin aleyhinize:

```
gelecek fiyat     = tutar × (1 + enflasyon)^yıl
alım gücü         = tutar ÷ (1 + enflasyon)^yıl
reel getiri       = (1 + getiri) ÷ (1 + enflasyon) − 1
yarıya inme süresi = ln 2 ÷ ln(1 + enflasyon)
```

Yüksek enflasyonda “getiri eksi enflasyon” kısayolu yanıltıcıdır; Fisher denklemi gerçek reel getiriyi verir.

Yarıya inme süresi ise enflasyonu somutlaştıran en pratik ölçüdür. Yıllık %10 enflasyonda paranın değeri yaklaşık 7 yılda, %50 enflasyonda ise 2 yıldan kısa sürede yarıya iner. Bu nedenle yüksek enflasyon dönemlerinde nakitte bekleyen her lira, kısa sürede ciddi bir alım gücü kaybına uğrar.

## example | Örnek: 10.000 ₺, yıllık %30 enflasyon
Ortalama **%30 enflasyonla** bugün **10.000 ₺** olan bir sepet, on yıl sonra yaklaşık **137.858 ₺** olur. Tersinden bakarsak, yastık altındaki 10.000 ₺ on yıl sonra bugünkü fiyatlarla yalnızca **725 ₺**'lik alışveriş yapabilir: alım gücünün **%92,7**'si erir.

Para yıllık **%40 getirili** bir mevduatta durursa reel getiri yılda yaklaşık **%7,7** olur ve birikim bugünün parasıyla yaklaşık **20.982 ₺** değerine ulaşır. Bu enflasyonda nakdin değeri yalnızca **2 yıl 8 ayda** yarıya iner.

### Enflasyona Göre 10.000 ₺'nin Alım Gücü ve Yarıya İnme Tablosu
Yıllık ortalama enflasyon oranına göre bugünkü `10.000 ₺`'nin gelecekteki gerçek değeri:

| Yıllık Enflasyon | Yarıya İnme Süresi | 3 Yıl Sonra Alım Gücü | 5 Yıl Sonra Alım Gücü | 10 Yıl Sonra |
| --- | --- | --- | --- | --- |
| %10 | ~7,3 yıl | 7.513 ₺ | 6.209 ₺ | 3.855 ₺ |
| %20 | ~3,8 yıl | 5.787 ₺ | 4.019 ₺ | 1.615 ₺ |
| %30 | ~2,6 yıl | 4.552 ₺ | 2.693 ₺ | 725 ₺ |
| %40 | ~2,1 yıl | 3.644 ₺ | 1.859 ₺ | 346 ₺ |
| %50 | ~1,7 yıl | 2.963 ₺ | 1.317 ₺ | 173 ₺ |

## tips | İpuçları
- Mevduat getirisini stopaj sonrası net oranla girin; brüt oran reel getiriyi olduğundan iyi gösterir.
- Kendi enflasyonunuz TÜFE'den farklı olabilir. Kira ve gıda bütçenizde ağırlıklıysa daha yüksek bir oranla hesaplayın.
- Uzun vadeli birikimi tek bir araçta tutmayın; mevduat, fon ve dövize endeksli araçları dengeleyerek riski dağıtın.
- Paranın bileşik büyümesini görmek için [bileşik faiz hesaplama](/tr/bilesik-faiz-hesaplama/), hedefe göre aylık plan için [birikim hedefi hesaplama](/tr/birikim-hedefi-hesaplama/) aracını kullanabilirsiniz.

## faq | Sık sorulan sorular
### Hangi enflasyon oranını kullanmalıyım?
Merkez Bankası'nın beklenti anketi ya da son 12 ayın TÜFE ortalaması iyi bir başlangıçtır. Temkinli bir senaryo için daha yüksek bir oranla da deneyin.

### Reel getiri negatifse ne olur?
Birikiminiz nominal olarak artsa bile her yıl daha az mal ve hizmet alabilir. Bu durumda paranız fiilen erir.

### Geçmiş yılların enflasyonunu hesaplayabilir miyim?
Araç ileriye doğru ortalama oranla hesaplar. Geçmiş için ilgili dönemin ortalama yıllık enflasyonunu girin.

### Neden basit çıkarma yeterli değil?
Çünkü etkiler birbirinin üzerine biner. %40 getiri ve %30 enflasyonda fark %10 görünür, gerçek reel getiri ise yaklaşık %7,7'dir.

### %30 enflasyonda maaşım ne kadar artmalı ki alım gücüm korunsun?
Alım gücünüzü sabit tutmak için net maaşınızın en az yıllık enflasyon kadar (**%30**) artması gerekir. %20 zam alırsanız reel geliriniz `(1,20 ÷ 1,30 − 1)` = **%−7,7** erir.

### Enflasyon 100 üzerinden hangi sıklıkta bileşikleşir?
Yıllık TÜFE oranları her yıl bir önceki yılın fiyat düzeyi üzerine eklenir. Dolayısıyla üst üste %30 enflasyon iki yılda `%60` değil `(1,30 × 1,30 − 1)` = **`%69`** toplam fiyat artışı yaratır.
