---
title: Enflasyon Hesaplama Aracı ve Alım Gücü | CalcuDay
description: Paranızın yıllar içinde ne kadar eridiğini, aynı sepetin gelecekteki fiyatını ve mevduat ya da fon getirinizin enflasyonu yenip yenmediğini hesaplayın.
h1: Enflasyon ve Alım Gücü Erime Hesaplama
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

### Enflasyon oranına göre 10.000 ₺ alım gücü erime tablosu
Farklı ortalama yıllık enflasyon oranlarında bugünkü **10.000 ₺**'lik sepetin 5 ve 10 yıl sonraki fiyatı, nakdin 10 yıl sonraki reel değeri ve yarıya inme süresi:

| Yıllık enflasyon | 5 yıl sonraki fiyat | 10 yıl sonraki fiyat | 10 yıl sonraki alım gücü | Yarıya inme süresi |
| --- | --- | --- | --- | --- |
| %10 | 16.105 ₺ | 25.937 ₺ | 3.855 ₺ | 7 yıl 3 ay |
| %20 | 24.883 ₺ | 61.917 ₺ | 1.615 ₺ | 3 yıl 10 ay |
| %30 | 37.129 ₺ | 137.858 ₺ | 725 ₺ | 2 yıl 8 ay |
| %40 | 53.782 ₺ | 289.255 ₺ | 346 ₺ | 2 yıl 1 ay |
| %50 | 75.938 ₺ | 576.650 ₺ | 173 ₺ | 1 yıl 9 ay |

## tips | İpuçları
- Mevduat getirisini stopaj sonrası net oranla girin; brüt oran reel getiriyi olduğundan iyi gösterir.
- Kendi enflasyonunuz TÜFE'den farklı olabilir. Kira ve gıda bütçenizde ağırlıklıysa daha yüksek bir oranla hesaplayın.
- Uzun vadeli birikimi tek bir araçta tutmayın; mevduat, fon ve dövize endeksli araçları dengeleyerek riski dağıtın.
- Enflasyondan arındırılmış uzun vadeli yatırım büyümesini [Bileşik Faiz Hesaplama Aracı](/tr/bilesik-faiz-hesaplama/) ile simüle edebilirsiniz.
- Gelecekteki bir hedef tutar için aylık gereken tasarruf tutarını [Birikim Hedefi Hesaplama](/tr/birikim-hedefi-hesaplama/) sayfasında bulabilirsiniz.

## faq | Sık sorulan sorular
### Hangi enflasyon oranını kullanmalıyım?
Merkez Bankası'nın beklenti anketi ya da son 12 ayın TÜFE ortalaması iyi bir başlangıçtır. Temkinli bir senaryo için daha yüksek bir oranla da deneyin.

### Reel getiri negatifse ne olur?
Birikiminiz nominal olarak artsa bile her yıl daha az mal ve hizmet alabilir. Bu durumda paranız fiilen erir.

### Geçmiş yılların enflasyonunu hesaplayabilir miyim?
Araç ileriye doğru ortalama oranla hesaplar. Geçmiş için ilgili dönemin ortalama yıllık enflasyonunu girin.

### Neden basit çıkarma yeterli değil?
Çünkü etkiler birbirinin üzerine biner. %40 getiri ve %30 enflasyonda fark %10 görünür, gerçek reel getiri ise yaklaşık %7,7'dir.

### Paranın değerinin yarıya inme süresi nasıl hesaplanır?
Yarıya inme süresi, yıllık enflasyon oranına göre ln 2 ÷ ln(1 + enflasyon) formülüyle bulunur. Örneğin %30 yıllık enflasyonda nakdin alım gücü yaklaşık 2 yıl 8 ayda, %50 enflasyonda ise 1 yıl 9 ayda yarıya iner.

### Maaş zammı enflasyon karşısında yeterli mi nasıl anlaşılır?
Yıllık net maaş artış oranınızı aynı dönemdeki enflasyonla Fisher denklemi üzerinden karşılaştırın: (1 + zam) ÷ (1 + enflasyon) − 1. Sonuç pozitifse alım gücünüz artmıştır; negatifse maaşınız nominal olarak yükselmiş olsa bile reel olarak gerilemiştir.
