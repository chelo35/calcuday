---
title: Klima BTU Hesaplama – Oda Büyüklüğü | CalcuDay
description: Odanın metrekaresi, tavan yüksekliği, güneş cephesi, yalıtımı ve kişi sayısına göre gereken klima BTU değerini, ısıtma kapasitesini ve yaz boyu elektrik maliyetini hesaplayın.
h1: Oda Klima BTU ve Isıtma Kapasitesi Hesaplama
lead: Küçük klima ağustos sıcağında durmadan çalışır ama odayı soğutamaz; büyük klima sık sık kapanıp açılır ve nemi alamaz. Doğru kapasiteyi odanın gerçek özelliklerinden hesaplayın.
---
## how | Nasıl kullanılır?
1. Metrik birimleri seçin, odanın metrekaresini ve tavan yüksekliğini girin. Yüksek tavanlı ya da çatı katı odalarda hava hacmi artar.
2. Güneş cephesini, yalıtım durumunu, yaz iklimini, odada genelde kaç kişi bulunduğunu ve mutfak olup olmadığını seçin. Isıtma için bölgenizin en soğuk dış sıcaklığını yazın.
3. Soğutma yükünü, önerilen klima boyutunu ve ısıtma ihtiyacını okuyun. «Kullanım maliyeti» grubunda klimanın yaz boyunca faturaya etkisini görün.

## formula | Hesaplama yöntemi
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

### Oda Büyüklüğüne Göre Önerilen Klima BTU Tablosu
Standart **2,60–2,70 m tavan**, orta yalıtım ve normal güneşlenme koşulları için:

| Oda Alanı (m²) | Soğutma Yükü (yakl.) | Önerilen Klima | kW Karşılığı |
| --- | --- | --- | --- |
| 10–18 m² | 3.000–5.000 BTU | **9.000 BTU** | ~2,6 kW |
| 19–28 m² | 5.500–8.500 BTU | **12.000 BTU** | ~3,5 kW |
| 29–40 m² | 9.000–13.000 BTU | **18.000 BTU** | ~5,3 kW |
| 41–55 m² | 14.000–19.000 BTU | **24.000 BTU** | ~7,0 kW |

## tips | İpuçları
- Güneş alan pencerelere dış jaluzi ya da tente takın; klimanın yükü belirgin azalır.
- Termostatı 24–26 °C'ye ayarlayın. Her derece düşüş tüketimi yaklaşık %7 artırır.
- Arada kalırsanız bir üst boyuta çıkın ama iki boy büyük klima almayın.
- Klimanın aylık elektrik faturasına etkisini detaylı görmek için [elektrik tüketimi ve fatura hesaplama](/tr/elektrik-tuketimi-fatura-hesaplama/), çatı güneşle beslemek için [güneş paneli geri dönüş süresi](/tr/gunes-paneli-geri-donus-hesaplama/) aracını kullanabilirsiniz.

## faq | Sık sorulan sorular
### Metrekareye kaç BTU klima gerekir?
Ortalama bir odada m² başına 200–250 BTU/h yeterlidir. Çatı katı veya geniş camlı salonlarda 300'e çıkabilir.

### 9.000 BTU klima kaç metrekareyi soğutur?
Normal koşullarda 25–35 m² arası. Güney cephe ve kalabalık odalarda bu alan küçülür.

### SEER ve COP ne demek?
Klimanın 1 kWh elektrikle kaç kWh soğutma ürettiğini gösterir. A++ inverter cihazlarda sezonluk değer 6'nın üzerindedir.

### Portatif klima yeterli olur mu?
Tek parça portatif klimalar sıcak havayı hortumla dışarı atarken kapasitesinin bir kısmını kaybeder. Bu tür cihazlarda hesaplanan değerin yaklaşık %30 üstünü seçin.

### 12.000 BTU inverter klima saatte kaç TL elektrik yakar?
Tam yükte saatte yaklaşık **0,8–1,1 kWh**, oda soğuduktan sonra inverter modülasyonla ortalama **0,3–0,5 kWh** tüketir. Birim elektrik fiyatınızı çarparak saatlik maliyeti kolayca bulabilirsiniz.

### 18.000 BTU klima için ayrı sigorta ve kablo gerekir mi?
Evet. Çoğu 18.000 ve 24.000 BTU klima için üreticiler genellikle doğrudan panodan gelen ayrı bir **2,5 mm²** hat ve **16 A–20 A C tipi** sigorta önerir.
