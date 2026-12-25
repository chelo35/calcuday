---
title: Klima BTU Hesaplama – Oda Büyüklüğü | CalcuDay
description: Klima BTU hesaplama aracı ile oda m², tavan yüksekliği ve kişi sayısına göre gereken soğutma, ısıtma kapasitesi ve elektrik maliyetini bulun.
h1: Oda Klima BTU ve Isıtma Kapasitesi Hesaplama
lead: Küçük klima ağustos sıcağında durmadan çalışır ama odayı soğutamaz; büyük klima sık sık kapanıp açılır ve nemi alamaz. Doğru kapasiteyi odanın gerçek özelliklerinden hesaplayın.
---
## how | Nasıl kullanılır?
1. Metrik birimleri seçin, odanın metrekaresini ve tavan yüksekliğini girin. Yüksek tavanlı ya da çatı katı odalarda hava hacmi artar.
2. Güneş cephesini, yalıtım durumunu, yaz iklimini, odada genelde kaç kişi bulunduğunu ve mutfak olup olmadığını seçin. Isıtma için bölgenizin en soğuk dış sıcaklığını yazın.
3. Soğutma yükünü, önerilen klima boyutunu ve ısıtma ihtiyacını okuyun. «Kullanım maliyeti» grubunda klimanın yaz boyunca faturaya etkisini görün.

## formula | Klima BTU hesaplama nasıl yapılır? Formüller
Başlangıç noktası, 2,44 m tavan için metrekare başına yaklaşık 215 BTU/h kuralıdır:

```
oda yükü     = m² × 215 × (tavan ÷ 2,44) × (1 + güneş + yalıtım + iklim)
kişi         = 2 kişiden sonra her kişi için + 600 BTU/h
mutfak       = + 4.000 BTU/h
ısıtma (W)   = hacim m³ × ısı kaybı katsayısı × (20 °C − dış sıcaklık)
```

Gölgede kalan oda %10 düşer, güney ya da batı cephesi %10 artar. Zayıf yalıtım ve sıcak iklim %15'er ekler. 1 kW, 3.412 BTU/h'e eşittir.

## example | Örnek: güney cepheli 20 m² yatak odası
**20 m²**, tavanı **2,7 m**, güney cepheli, orta yalıtımlı bir yatak odası ılıman-sıcak bir yazda yaklaşık **5.244 BTU/h** (1,5 kW) soğutma ister. **7.000 BTU/h** sınıfı bir klima yeterli; çoğu marka 9.000 BTU'dan başladığı için o da rahatça iş görür.

Dışarısı **−3 °C** olduğunda oda yaklaşık **1.118 W** ısı kaybeder. Inverter bir klima bu odayı kışın da ısıtabilir.

Klima günde **7 saat**, yılda **100 gün**, COP 4 ile çalışırsa yaklaşık **188 kWh** harcar; ₺3,2'lik tarifeyle yaz başına **₺602** tutar. Odada dört kişi kalırsa yük 6.444 BTU/h'e çıkar.

### Oda metrekaresine göre klima BTU hesaplama tablosu (2,7 m tavan)
Orta yalıtımlı odalar için yaklaşık soğutma yükü, kW karşılığı ve önerilen klima sınıfı (mutfak veya 2'den fazla kişi varsa ek yük ayrıca eklenir):

| Oda alanı (m²) | Standart oda (BTU/h) | Güneş alan (BTU/h) | kW (yaklaşık) | Önerilen sınıf |
| --- | --- | --- | --- | --- |
| 15 m² (küçük oda) | 3.569 | 3.926 | 1,0 kW | 7.000 BTU |
| 20 m² (yatak odası) | 4.758 | 5.234 | 1,4 kW | 7.000 – 9.000 BTU |
| 30 m² (oturma odası) | 7.137 | 7.851 | 2,1 kW | 9.000 BTU |
| 40 m² (salon) | 9.516 | 10.468 | 2,8 kW | 12.000 BTU |
| 50 m² (büyük salon) | 11.895 | 13.085 | 3,5 kW | 12.000 – 18.000 BTU |

## tips | İpuçları
- Güneş alan pencerelere dış jaluzi ya da tente takın; klimanın yükü belirgin azalır.
- Termostatı 24–26 °C'ye ayarlayın. Her derece düşüş tüketimi yaklaşık %7 artırır.
- Arada kalırsanız bir üst boyuta çıkın ama iki boy büyük klima almayın.
- Klimanın yaz boyu kWh tüketimini diğer ev aletleriyle birlikte faturaya yansıtmak için [Elektrik Tüketimi ve Fatura Hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/) aracını kullanabilirsiniz.
- Gündüz klima çalıştırırken çatı güneş enerjisinden tasarruf hesabı için [Güneş Paneli Geri Dönüş Süresi (GES)](/tr/gunes-paneli-geri-donus-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Metrekareye kaç BTU klima gerekir?
Ortalama bir odada m² başına 200–250 BTU/h yeterlidir. Çatı katı veya geniş camlı salonlarda 300'e çıkabilir.

### 9.000 BTU klima kaç metrekareyi soğutur?
Normal koşullarda 25–35 m² arası. Güney cephe ve kalabalık odalarda bu alan küçülür.

### SEER ve COP ne demek?
Klimanın 1 kWh elektrikle kaç kWh soğutma ürettiğini gösterir. A++ inverter cihazlarda sezonluk değer 6'nın üzerindedir.

### Portatif klima yeterli olur mu?
Tek parça portatif klimalar sıcak havayı hortumla dışarı atarken kapasitesinin bir kısmını kaybeder. Bu tür cihazlarda hesaplanan değerin yaklaşık %30 üstünü seçin.

### Mutfak olan odalarda BTU ihtiyacı nasıl değişir?
Açık mutfak veya ocak/fırın bulunan odalarda ısı kaynakları nedeniyle soğutma yüküne doğrudan 4.000 BTU/h eklenir. Bu fark çoğu zaman klimayı bir üst kapasite sınıfına taşır.

### Güneş alan veya gölge odalar arasında fark nedir?
Kuzey cepheli ve gölgede kalan odalarda soğutma yükü yaklaşık %10 azalırken, gün boyu güneş gören güney veya batı cepheli odalarda yük %10 artar. Geniş cam yüzeyli odalarda dış gölgelendirme bu farkı azaltmaya yardımcı olur.
