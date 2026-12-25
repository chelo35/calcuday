---
title: Ohm Kanunu Soru Çözümü ve Hesaplama | CalcuDay
description: Gerilim, akım, direnç ve güçten herhangi ikisini girin, diğer ikisini hesaplayın; mA, kΩ, kW gibi önekler, devre şeması ve 12 formülün tamamı.
h1: Ohm Kanunu, Güç ve Direnç Hesaplayıcı
lead: Dört büyüklük, iki denklem. İki değeri verin, hesaplayıcı kalanını bulsun ve aynı gücün farklı gerilimlerde kaç amper çekeceğini de göstersin.
---
## how | Nasıl kullanılır
1. Tam olarak iki alanı doldurun, örneğin gerilim ve direnç; diğer ikisini boş bırakın.
2. Dört kartı okuyun: girdiğiniz değerler «sizin değeriniz» olarak, hesaplananlar ise kullanılan formülle birlikte görünür.
3. Devre şeması, akım grafiği ve formül çarkı sayesinde hesabı elle de tekrarlayabilirsiniz.

## formula | İki temel bağıntı ve ohm kanunu formülleri
Her şey iki eşitlikten türetilir:

```
Ohm kanunu    V = I × R
güç           P = V × I
birleşik      P = I² × R = V² ÷ R
              I = √(P ÷ R)     V = √(P × R)
```

Birimler volt (V), amper (A), ohm (Ω) ve watt'tır (W). Çok küçük ya da çok büyük değerler 20 mA veya 4,7 kΩ gibi önekle gösterilir.

## example | Örnek ve ohm kanunu soru çözümü: kettle, ısıtıcı ve LED
**230 V** prize takılan **2.000 W**'lık bir kettle **8,7 A** çeker; sıcakken direnci yaklaşık **26,5 Ω**'dur. Bu yüzden aynı prize ikinci bir ısıtıcı takınca 16 A'lik sigorta atabilir.

Bir **12 V** aküye bağlanan **6 Ω**'luk ısıtıcı dirençten 12 ÷ 6 = **2 A** geçer ve 12² ÷ 6 = **24 W** ısı açığa çıkar. Aynı 24 W, 5 V'ta 4,8 A, 230 V'ta ise yalnızca 104 mA demektir; yüksek gerilimin ince kabloyla yetinmesinin sebebi budur.

**5 V** ile **20 mA** çeken bir LED devresinde toplam direnç 250 Ω, harcanan güç 0,1 W'tır.

### Günlük devreler için ohm kanunu soru çözümü tablosu
Aşağıdaki örneklerde gerilim (V), akım (I), direnç (R) ve güç (P) değerleri aynı iki temel formülle hesaplanmıştır:

| Devre / Cihaz | Gerilim (V) | Akım (I) | Direnç (R) | Güç (P) |
| --- | --- | --- | --- | --- |
| USB şarj adaptörü | 5 V | 2,00 A | 2,5 Ω | 10 W |
| 12 V ısıtıcı direnç | 12 V | 2,00 A | 6,0 Ω | 24 W |
| Araç far ampulü (H7) | 12 V | 4,58 A | 2,6 Ω | 55 W |
| 24 V kumanda hattı | 24 V | 0,50 A | 48,0 Ω | 12 W |
| Ev tipi LED ampul | 230 V | 0,04 A | 5.290 Ω | 10 W |
| Su ısıtıcı (kettle) | 230 V | 8,70 A | 26,5 Ω | 2.000 W |

## tips | İpuçları
- Direnç sıcaklıkla değişir: soğuk bir flaman, yanarkenki değerinin çok altında ölçülür.
- Direnç seçerken hesaplanan gücün en az iki katı anma gücü olan modeli alın.
- LED'de önce ileri yön gerilimini düşün, ön direnci kalan gerilimle hesaplayın.
- Çekilen akıma göre uygun kablo kalınlığını ve hat kaybını belirlemek için [Kablo Kesiti ve Gerilim Düşümü Hesaplama](/tr/kablo-kesiti-gerilim-dusumu-hesaplama/) aracını kullanabilirsiniz.
- Cihazın çalışma süresine göre kWh tüketimini ve tahmini fatura tutarını görmek için [Elektrik Tüketimi ve Fatura Hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Ohm kanunu alternatif akımda geçerli mi?
Soba, su ısıtıcısı gibi saf omik yüklerde evet. Motorlarda ve elektronik cihazlarda empedans ve güç faktörü devreye girer.

### Neden yalnızca iki değer giriliyor?
İki büyüklük devreyi tamamen tanımlar; üçüncüsü ya tekrar olur ya da çelişki yaratır.

### Ohm kanunu çarkı nedir?
V, I, R ve P'nin on iki farklı çözüm biçiminin özetidir. Grafiklerin altındaki tabloda yer alır.

### Volt, amper ve direnç hesaplama nasıl yapılır?
Elinizdeki iki değeri ohm kanununa yerleştirirsiniz: gerilim için V = I × R, akım için I = V ÷ R, direnç için R = V ÷ I kullanılır. Örneğin 12 V kaynakta 4 Ω yükten 3 A akım geçer.

### Direnç sıcaklıkla nasıl değişir?
Çoğu metal iletkende sıcaklık arttıkça direnç yükselir. Bu nedenle bir ampul filamanının ya da ısıtıcı telinin oda sıcaklığındaki ohm ölçümü, çalışırken sahip olduğu sıcak dirençten belirgin biçimde düşüktür.

### Direnç seçerken güce neden dikkat edilir?
Bir direnç üzerinden geçen akım ısı üretir ve bu ısı P = I² × R ile büyür. Aşırı ısınma ve erken arızayı önlemek için devrede hesaplanan güç değerinin en az iki katına dayanabilen bir direnç tercih edilir.

### LED devresinde ön direnç nasıl hesaplanır?
Besleme geriliminden LED'in ileri yön gerilimini çıkarıp kalan değeri hedef akıma bölmek gerekir. Örnek: 5 V kaynakta 2 V ve 20 mA (0,02 A) kırmızı bir LED için (5 − 2) ÷ 0,02 = 150 Ω direnç gerekir; üzerinde 3 × 0,02 = 0,06 W güç harcanır, bu yüzden standart 0,25 W direnç güvenle yeter.
