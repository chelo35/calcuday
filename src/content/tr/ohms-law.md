---
title: Ohm Kanunu Hesaplama – Volt, Amper, Watt | CalcuDay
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

### Gerilime Göre Akım ve Direnç Referans Tablosu
Aynı gücün farklı gerilim seviyelerinde ne kadar akım çektiğini hızlıca karşılaştırın (saf omik yük, `cos φ = 1`):

| Güç (W) | 5 V (Akım / Direnç) | 12 V (Akım / Direnç) | 230 V (Akım / Direnç) |
| --- | --- | --- | --- |
| 10 W | 2,00 A / 2,5 Ω | 0,83 A / 14,4 Ω | 0,04 A / 5.290 Ω |
| 60 W | 12,00 A / 0,4 Ω | 5,00 A / 2,4 Ω | 0,26 A / 882 Ω |
| 100 W | 20,00 A / 0,25 Ω | 8,33 A / 1,44 Ω | 0,43 A / 529 Ω |
| 500 W | — | 41,67 A / 0,29 Ω | 2,17 A / 106 Ω |
| 2.000 W | — | — | 8,70 A / 26,5 Ω |

## tips | İpuçları
- Direnç sıcaklıkla değişir: soğuk bir flaman, yanarkenki değerinin çok altında ölçülür.
- Direnç seçerken hesaplanan gücün en az iki katı anma gücü olan modeli alın.
- LED'de önce ileri yön gerilimini düşün, ön direnci kalan gerilimle hesaplayın.
- Çekilen akımı bulduktan sonra uygun iletken kesiti için [kablo kesiti ve gerilim düşümü hesaplama](/tr/kablo-kesiti-gerilim-dusumu-hesaplama/) aracına, aylık tüketim için [elektrik tüketimi ve fatura hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) sayfasına geçin.

## faq | Sık sorulan sorular
### Ohm kanunu alternatif akımda geçerli mi?
Soba, su ısıtıcısı gibi saf omik yüklerde evet. Motorlarda ve elektronik cihazlarda empedans ve güç faktörü devreye girer.

### Neden yalnızca iki değer giriliyor?
İki büyüklük devreyi tamamen tanımlar; üçüncüsü ya tekrar olur ya da çelişki yaratır.

### Ohm kanunu çarkı nedir?
V, I, R ve P'nin on iki farklı çözüm biçiminin özetidir. Grafiklerin altındaki tabloda yer alır.

### 230 V prizde 16 A sigorta kaç watt taşır?
Saf omik yükte `230 V × 16 A` = **3.680 W**. Uzun süreli güvenli kullanım için sürekli yükün bu değerin yaklaşık %80'ini (**~2.900 W**) geçmemesi önerilir.

### Watt'tan amper nasıl hesaplanır?
Tek fazlı saf omik devrede `I = P ÷ V` formülü kullanılır; örneğin 1.500 W'lık bir ısıtıcı 230 V'ta `1.500 ÷ 230` = **6,52 A** çeker. Motorlu cihazlarda güç faktörünü (`cos φ`) de paydaya ekleyin.

### Direnç arttıkça akım ve güç nasıl değişir?
Gerilim sabitken direnç iki katına çıkarsa akım (`I = V ÷ R`) ve harcanan güç (`P = V² ÷ R`) yarıya düşer. Buna karşılık akım sabit tutuluyorsa direnç iki katına çıktığında ısı gücü (`P = I² × R`) de iki katına çıkar.
