---
title: Birikim Hedefi Hesaplama – Aylık Plan | CalcuDay
description: Belirli bir tarihe kadar hedef tutara ulaşmak için ayda ne kadar biriktirmeniz gerektiğini mevcut birikim, faiz getirisi, enflasyon ve her yıl artan katkıyla hesaplayın; yıllık plan tablosu dahil.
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

### 1.000.000 ₺ Hedef İçin Gereken Aylık Birikim Tablosu
Başlangıç birikimi **0 ₺**, sabit aylık katkı (ay sonu ödemeli, yıllık bileşik getiri üzerinden):

| Süre | Getirisiz (%0) | Net %20 Yıllık | Net %35 Yıllık | Net %45 Yıllık |
| --- | --- | --- | --- | --- |
| 2 yıl | 41.667 ₺ | 34.482 ₺ | 30.119 ₺ | 27.600 ₺ |
| 3 yıl | 27.778 ₺ | 20.892 ₺ | 16.906 ₺ | 14.700 ₺ |
| 5 yıl | 16.667 ₺ | 10.351 ₺ | 7.129 ₺ | 5.541 ₺ |

## tips | İpuçları
- Yüksek enflasyonda nominal getiri yanıltıcıdır. Ev ya da araba gibi fiyatı artan hedeflerde mutlaka “bugünkü parayla” hesaplayın.
- Mevduatta stopaj kesilir. Getiriyi net faiz oranıyla girin.
- Maaş zamlarıyla birlikte katkıyı artırmak hedefi çok daha erişilebilir yapar.
- Mevcut paranın büyümesini görmek için [bileşik faiz hesaplama](/tr/bilesik-faiz-hesaplama/), paranın gelecekteki alım gücü için [enflasyon hesaplama](/tr/enflasyon-hesaplama/) aracını kullanabilirsiniz.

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

### Mevduat stopajı sonucu ne kadar etkiler?
Stopaj oranını brüt faizden düşerek net getiriyi bulabilirsiniz. Örneğin %45 brüt mevduat faizinde %15 stopaj varsa net yıllık getiri `45 × 0,85` = **%38,25** olur; aracı net oranla çalıştırmak daha gerçekçi plan verir.

### Aylık katkıyı her yıl artırmak ne kazandırır?
İlk aylarda bütçenizi zorlamadan başlayıp maaş zamları oranında katkıyı büyütürseniz aynı hedefe çok daha düşük başlangıç tutarıyla ulaşabilirsiniz; örnekte ilk yıl **9.783 ₺** ile başlayıp 3 yılda 1 milyon ₺'ye ulaşılıyor.
