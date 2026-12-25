---
title: Bileşik Faiz Hesaplama Aracı ve Tablosu | CalcuDay
description: Aylık birikim ve bileşik getiriyle paranızın yıllar içinde nasıl büyüdüğünü, enflasyondan arındırılmış değerini ve %4 kuralıyla aylık gelirini hesaplayın.
h1: Bileşik Faiz Hesaplama Aracı
lead: Bileşik getiri başta yavaş, sonra çok hızlı büyür. Dönem sonu birikiminizi, bunun ne kadarının getiri olduğunu ve bugünün parasıyla değerini görün.
---
## how | Nasıl kullanılır?
1. Başlangıç tutarını, her ay ayıracağınız birikimi, beklenen yıllık getiriyi ve süreyi girin.
2. Maaş zamlarınızla birlikte birikimi her yıl artırmak istiyorsanız artış oranını ve beklediğiniz yıllık enflasyonu yazın.
3. Dört özet sonuca bakın; “A ile B'yi karşılaştır” ile örneğin mevduat ile hisse fonu getirisini yan yana kıyaslayın.

## formula | Formül
Aylık bileşik getiride birikim her ay şöyle büyür:

```
birikim(sonraki ay) = birikim × (1 + r ÷ 12) + aylık katkı
n. yıldaki aylık katkı = aylık katkı × (1 + artış)^(n − 1)
reel değer = dönem sonu birikim ÷ (1 + enflasyon)^yıl
```

Getiri, önceki getirinin üzerine eklendiği için birikim eğrisi zamanla dikleşir. Grafikte yatırılan tutar ile birikim arasındaki açılma bunu gösterir.

Bu yüzden süre, getiri oranı kadar önemlidir. Aynı aylık tutarı beş yıl erken biriktirmeye başlamak, çoğu zaman daha yüksek bir getiri peşinde koşmaktan daha fazla kazandırır. Birikimi her yıl maaş artışınız kadar yükseltmek ise enflasyon karşısında katkınızın reel değerini korur ve sonuçtaki farkı belirgin biçimde büyütür.

## example | Örnek: 10 yılda ayda 10.000 ₺
Ayşe **100.000 ₺** ile başlıyor ve her ay **10.000 ₺** biriktiriyor; birikimini her yıl %30 artırıyor. Yıllık ortalama getiri **%35** olursa **10 yıl** sonunda birikimi yaklaşık **25,5 milyon ₺** olur.

Ayşe'nin cebinden çıkan toplam yaklaşık **5,2 milyon ₺**; kalan **20,3 milyon ₺** getiri. Ancak %30 enflasyonla bu birikim bugünün parasıyla yaklaşık **1,85 milyon ₺** eder. Yüksek enflasyonda asıl ölçüt reel değerdir: getiri enflasyonun ancak birkaç puan üzerindeyse büyüme sınırlı kalır.

### 10 yıllık eklemeli bileşik faiz hesaplama tablosu
**100.000 ₺** başlangıç, ilk yıl ayda **10.000 ₺** (yıllık %30 artışlı), **%35** nominal getiri ve **%30** enflasyon için yıl sonu dökümü:

| Yıl | Aylık katkı | Toplam yatırılan | Nominal birikim | Reel değer (bugünkü ₺) |
| --- | --- | --- | --- | --- |
| 1. yıl | 10.000 ₺ | 220.000 ₺ | 282.448 ₺ | 217.268 ₺ |
| 3. yıl | 16.900 ₺ | 578.800 ₺ | 1.061.102 ₺ | 482.978 ₺ |
| 5. yıl | 28.561 ₺ | 1.185.172 ₺ | 2.957.106 ₺ | 796.435 ₺ |
| 7. yıl | 48.268 ₺ | 2.209.941 ₺ | 7.317.849 ₺ | 1.166.219 ₺ |
| 10. yıl | 106.045 ₺ | 5.214.340 ₺ | 25.491.944 ₺ | 1.849.138 ₺ |

## tips | İpuçları
- Reel getiriye odaklanın. %35 getiri, %30 enflasyonda yalnızca yaklaşık %4 reel kazanç demektir.
- Bireysel Emeklilik Sistemi'nde (BES) yatırdığınız tutara devlet katkısı eklenir; bu katkı, getiriyi fiilen artıran bir unsurdur.
- Fon yönetim ücretlerine dikkat edin. Yıllık %2-3'lük ücretler uzun vadede birikimin önemli bir kısmını alır.
- Belirli bir tarihte ulaşmak istediğiniz hedef tutar için gereken aylık katkıyı bulmak üzere [Birikim Hedefi Hesaplama](/tr/birikim-hedefi-hesaplama/) aracını kullanabilirsiniz.
- Paranızın yıllar içinde alım gücünden ne kadar kaybettiğini görmek için [Enflasyon Hesaplama](/tr/enflasyon-hesaplama/) sayfasına geçebilirsiniz.
- Yıllık zamların net maaşınıza ve birikim kapasitenize etkisini [Brütten Nete Maaş Hesaplama](/tr/brutten-nete-maas-hesaplama/) aracında görebilirsiniz.

## faq | Sık sorulan sorular
### Mevduat faizi bileşik mi işler?
Vadesi dolan mevduatı faiziyle birlikte yeniden yatırırsanız evet. Bu durumda sıklık olarak “aylık” yerine vade süresine yakın olanı seçmek daha doğru sonuç verir.

### Vergi ve stopaj düşülüyor mu?
Hayır. Mevduat ve fon getirilerindeki stopajı hesaba katmak için yıllık getiriyi biraz düşük girin.

### %4 kuralı nedir?
ABD'deki emeklilik araştırmalarından gelen bir ölçüdür: birikimin ilk yıl %4'ünü çekip sonra enflasyon kadar artırmak, geçmişte yaklaşık 30 yıl yetmiştir. Türkiye için yalnızca kaba bir referanstır.

### Döviz ya da altın birikimi için kullanabilir miyim?
Evet. Para birimini değiştirip o varlığın beklenen getirisini ve ilgili enflasyonu girmeniz yeterli.

### Enflasyon birikim değerini nasıl etkiler?
Yüksek enflasyonda nominal rakam hızla büyür görünse de asıl ölçüt reel değerdir. Nominal getiri enflasyonun yalnızca birkaç puan üzerindeyse birikimin bugünkü parayla alım gücü sınırlı artar.

### Eklemeli bileşik faiz hesaplaması tek seferlik yatırımdan nasıl ayrılır?
Tek seferlik yatırımda yalnızca başlangıç tutarı faiz kazanır. Eklemeli (aylık katkılı) bileşik faizde ise her ay eklenen yeni birikim kalan süre boyunca kendi getirisini üretir; bu nedenle yukarıdaki Excel benzeri yıllık tabloda özellikle 5. yıldan sonra büyüme hızlanır.
