---
title: Ohm Kanunu Hesaplama – Gerilim, Akım, Direnç ve Güç (Watt, Amper, Volt) | CalcuDay
description: Gerilim, akım, direnç ve güçten herhangi ikisini girin, diğer ikisini hesaplayın; mA, kΩ, kW gibi önekler, devre şeması ve 12 formülün tamamı.
h1: Ohm Kanunu, Güç ve Direnç Hesaplayıcı
lead: Dört büyüklük, iki denklem. İki değeri verin, hesaplayıcı kalanını bulsun ve aynı gücün farklı gerilimlerde kaç amper çekeceğini de göstersin.
---
## how | Nasıl kullanılır
1. Tam olarak iki alanı doldurun, örneğin gerilim ve direnç; diğer ikisini boş bırakın.
2. Dört kartı okuyun: girdiğiniz değerler «sizin değeriniz» olarak, hesaplananlar ise kullanılan formülle birlikte görünür.
3. Devre şeması, akım grafiği ve formül çarkı sayesinde hesabı elle de tekrarlayabilirsiniz.

## formula | İki temel bağıntı
Her şey iki eşitlikten türetilir:

```
Ohm kanunu    V = I × R
güç           P = V × I
birleşik      P = I² × R = V² ÷ R
              I = √(P ÷ R)     V = √(P × R)
```

Birimler volt (V), amper (A), ohm (Ω) ve watt'tır (W). Çok küçük ya da çok büyük değerler 20 mA veya 4,7 kΩ gibi önekle gösterilir.

## example | Örnek: kettle, ısıtıcı direnç ve LED
**230 V** prize takılan **2.000 W**'lık bir kettle **8,7 A** çeker; sıcakken direnci yaklaşık **26,5 Ω**'dur. Bu yüzden aynı prize ikinci bir ısıtıcı takınca 16 A'lik sigorta atabilir.

Bir **12 V** aküye bağlanan **6 Ω**'luk ısıtıcı dirençten 12 ÷ 6 = **2 A** geçer ve 12² ÷ 6 = **24 W** ısı açığa çıkar. Aynı 24 W, 5 V'ta 4,8 A, 230 V'ta ise yalnızca 104 mA demektir; yüksek gerilimin ince kabloyla yetinmesinin sebebi budur.

**5 V** ile **20 mA** çeken bir LED devresinde toplam direnç 250 Ω, harcanan güç 0,1 W'tır.

## tips | İpuçları
- Direnç sıcaklıkla değişir: soğuk bir flaman, yanarkenki değerinin çok altında ölçülür.
- Direnç seçerken hesaplanan gücün en az iki katı anma gücü olan modeli alın.
- LED'de önce ileri yön gerilimini düşün, ön direnci kalan gerilimle hesaplayın.

## faq | Sık sorulan sorular
### Ohm kanunu alternatif akımda geçerli mi?
Soba, su ısıtıcısı gibi saf omik yüklerde evet. Motorlarda ve elektronik cihazlarda empedans ve güç faktörü devreye girer.

### Neden yalnızca iki değer giriliyor?
İki büyüklük devreyi tamamen tanımlar; üçüncüsü ya tekrar olur ya da çelişki yaratır.

### Ohm kanunu çarkı nedir?
V, I, R ve P'nin on iki farklı çözüm biçiminin özetidir. Grafiklerin altındaki tabloda yer alır.
