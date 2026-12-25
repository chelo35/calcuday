---
title: Birikim Hedefi Hesaplama – Aylık Plan | CalcuDay
description: Belirli bir vadede hedef tutara ulaşmak için her ay ne kadar kenara ayırmanız gerektiğini enflasyon ve getiri dahil detaylıca planlayın.
h1: Birikim Hedefi Hesaplama
lead: Ev peşinatı, araba, düğün ya da yurt dışı eğitimi. Hedef tutarı ve tarihi girin; her ay ne kadar ayırmanız gerektiğini ve getirinin ne kadarını karşılayacağını görün.
---
## how | Nasıl kullanılır?
1. Hedef tutarı, şimdiye kadar biriktirdiğinizi ve kalan süreyi yıl olarak girin. 2,5 yıl gibi değerler de olur.
2. Beklenen yıllık getiriyi yazın. Mevduat, para piyasası fonu, altın ve hisse senedinin getirisi de riski de farklıdır.
3. Hedefin fiyatı artacaksa “bugünkü parayla” seçeneğini işaretleyip enflasyonu girin. Katkı seçeneklerinde aylık tutarı her yıl artırabilirsiniz.

## formula | Hesap yöntemi
```
aylık getiri i  = (1 + yıllık getiri)^(1/12) − 1
vadedeki hedef  = hedef × (1 + enflasyon)^yıl     (yalnızca bugünkü parayla)
eksik           = vadedeki hedef − birikim × (1 + i)^n
aylık katkı     = eksik ÷ Σ (1 + artış)^yıl(t) × (1 + i)^(n − t)
```
Her ödeme kalan ay boyunca getiri kazanır; yıllık artış sonraki ödemeleri büyütür.

## example | Örnek: 3 yılda 1 milyon ₺
**100.000 ₺** birikimle, yıllık **%40** getiri ve her yıl **%25** artan katkıyla ilk yıl ayda **9.783 ₺** yatırmanız yeterli. Katkı ikinci yıl 12.229 ₺, son yıl 15.287 ₺ olur.

Toplam yatırdığınız 547.592 ₺, getiriden gelen ise **452.408 ₺**. Getirisiz bir hesapta aynı hedef için ilk yıl ayda **19.672 ₺** gerekirdi.

Hedefi bugünkü fiyatla düşünüyorsanız “bugünkü parayla” seçin. %30 enflasyonla 1 milyon ₺'lik hedef 3 yıl sonra 2,2 milyon ₺ eder.

### 3 yılda 1.000.000 ₺ için getiri oranı karşılaştırma tablosu
**100.000 ₺** başlangıç birikimi ve sabit aylık katkıyla (ay sonu ödemeli, katkı artışı olmadan) farklı yıllık net getiri oranlarının aylık tutara etkisi:

| Yıllık net getiri | Aylık sabit katkı | Toplam yatırılan (başlangıç dahil) | Getiriden gelen |
| --- | --- | --- | --- |
| %0 | 25.000 ₺ | 1.000.000 ₺ | 0 ₺ |
| %20 | 17.396 ₺ | 726.241 ₺ | 273.759 ₺ |
| %30 | 14.409 ₺ | 618.740 ₺ | 381.260 ₺ |
| %40 | 11.831 ₺ | 525.916 ₺ | 474.084 ₺ |
| %50 | 9.586 ₺ | 445.108 ₺ | 554.892 ₺ |

## tips | İpuçları
- Yüksek enflasyonda nominal getiri yanıltıcıdır. Ev ya da araba gibi fiyatı artan hedeflerde mutlaka “bugünkü parayla” hesaplayın.
- Mevduatta stopaj kesilir. Getiriyi net faiz oranıyla girin.
- Maaş zamlarıyla birlikte katkıyı artırmak hedefi çok daha erişilebilir yapar.
- Sabit bir başlangıç ve aylık yatırımın vade sonunda ne kadar büyüyeceğini görmek için [Bileşik Faiz Hesaplama](/tr/bilesik-faiz-hesaplama/) aracını kullanabilirsiniz.
- Bugünkü 1.000.000 ₺ hedefin yıllar içindeki alım gücü kaybını hesaplamak için [Enflasyon Hesaplama](/tr/enflasyon-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Enflasyonu hesaba katmalı mıyım?
Hedef bir fiyatsa (ev, araba, okul ücreti) evet. Sabit bir tutarsa (bilinen bir borç) hayır.

### Hangi getiriyi yazmalıyım?
Kısa hedeflerde güncel mevduat ya da para piyasası fonunun net getirisini. Uzun vadede çeşitlendirilmiş bir portföyün ortalamasını.

### Katkı ay başında mı, ay sonunda mı?
Ay başında yatırılan para bir ay fazla getiri kazanır, bu yüzden gereken tutar biraz düşer.

### Altın ya da döviz birikimi için kullanabilir miyim?
Evet. Hedefi ve birikimi aynı birimde girin, getiri olarak altının ya da dövizin beklenen yıllık değer artışını yazın. Kur dalgalandığı için sonucu bir senaryo olarak düşünün.

### Hedefe erken ulaşırsam ne olur?
Tablodaki yıllık bakiye hedefi geçtiği anda biriktirmeyi bırakabilir ya da süreyi kısaltıp yeniden hesaplayabilirsiniz.

### Yıllık katkı artışı ilk yılki aylık tutarı nasıl etkiler?
Maaş artışına paralel olarak aylık katkıyı her yıl yükseltmek, başlangıçtaki yükü belirgin biçimde hafifletir. Örneğin yukarıdaki %40 getirili 3 yıllık planda sabit ödemeyle ayda 11.831 ₺ gerekirken, yıllık %25 katkı artışıyla ilk yıl 9.783 ₺ yatırmak aynı hedefe ulaştırır.
