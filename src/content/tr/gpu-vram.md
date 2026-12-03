---
title: GPU VRAM Hesaplama – LLM için A100, H100 ve Bulut Maliyeti | CalcuDay
description: 7B veya 70B bir model FP16, FP8 ya da INT4’te ne kadar GPU belleği ister? Kaç A100/H100/H200 gerektiğini, aylık bulut maliyetini ve tahmini token hızını hesaplayın.
h1: Yapay Zekâ GPU VRAM & Bulut Sunucu Hesaplayıcı
lead: Model boyutunu, hassasiyeti ve bağlam uzunluğunu seçin; bir dil modelinin ne kadar ekran kartı belleği istediğini, kaç GPU gerektiğini ve kiralamanın aylık maliyetini görün.
---
## how | Nasıl kullanılır?
1. 7B ile 405B arasında bir model boyutu seçin ya da parametre sayısını yazın. Ardından ağırlık hassasiyetini ve kullanımı belirleyin: çıkarım, LoRA veya tam ince ayar.
2. Bağlam uzunluğunu ve eşzamanlı kullanıcı sayısını girin. Mimari grubunda katman sayısı ve KV genişliği bulunur; hazır şablonlar tipik değerleri doldurur.
3. GPU’yu seçin; bellek ve tipik saatlik fiyat kendiliğinden gelir. Fiyatı sağlayıcınızın teklifiyle değiştirip kart sayısını ve aylık maliyeti okuyun.

## formula | VRAM nasıl hesaplanır?
Toplam bellek dört kalemin toplamıdır (GB cinsinden, parametre milyar olarak):

```
ağırlıklar  = parametre × ağırlık başına bayt   (FP16 = 2, FP8 = 1, INT4 ≈ 0,56)
KV önbellek = 2 × katman × KV genişliği × KV baytı × bağlam × kullanıcı ÷ 10⁹
eğitim      = tam: parametre × (16 − bayt)   LoRA: parametre × 0,16
toplam      = (ağırlıklar + KV önbellek + eğitim) × (1 + ek pay)
GPU sayısı  = yukarı yuvarla (toplam ÷ GPU başına bellek)
hız         ≈ bant genişliği × GPU × 0,7 ÷ token başına okunan bayt
```

Adam ile tam ince ayar, parametre başına yaklaşık 16 bayt ister: ağırlıklar, gradyanlar, optimizer’ın iki momenti ve FP32 ana kopya. Hız değeri tek kullanıcı için bir tavandır; her token üretilirken bütün ağırlıkların bellekten bir kez okunması gerekir.

## example | Örnek: 70B modeli H100 üzerinde çalıştırmak
**FP16’da 70B bir model** yalnızca ağırlıklar için **140 GB** kaplar. Tek kullanıcı için 8.192 token bağlam 2,7 GB KV önbelleği ekler; %10 ek payla toplam **157 GB** olur. Bu, **iki adet 80 GB’lık H100**’ü %98 doldurur.

GPU-saati 3,49 $ ve ay boyunca kesintisiz çalışma (730 saat) ile fatura **5.095 $** tutar. **INT4**’e nicemlendiğinde ihtiyaç 46 GB’a düşer; tek H100 yeter, maliyet 2.548 $’a iner ve hız tavanı saniyede yaklaşık 33’ten 56 token’a çıkar.

Aynı bağlamla 32 kullanıcıya aynı anda hizmet verilecekse her birinin ayrı KV önbelleği olur; ihtiyaç 248 GB’a, kart sayısı dörde çıkar.

## tips | Boyutlandırma ipuçları
- Pay bırakın: çıkarım sunucuları istekleri gruplamak için bellek ayırır, %98 dolu bir kart uzun prompt’ları reddeder.
- INT4’ten önce FP8’i deneyin. Belleği yarıya indirir, kalite kaybı çok azdır; INT4 küçük modellerde akıl yürütmeyi bozabilir.
- Kullanıcı çoksa belleği KV önbelleği yer. FP8 önbellek, daha kısa bağlam veya paged attention, daha büyük kart almaktan çoğu zaman daha etkilidir.

## faq | Sık sorulan sorular
### 8B bir model oyuncu ekran kartında çalışır mı?
Çalışır. INT4’te yaklaşık 6 GB gerekir; 24 GB’lık RTX 4090 uzun bağlam için bol yer bırakır. FP16’da ihtiyaç 19 GB civarındadır.

### Saatlik fiyatlar nereden geliyor?
Aralık 2026’da GPU fiyat karşılaştırma sitelerinin derlediği isteğe bağlı (on-demand) fiyatların medyanıdır. Spot, rezerve ve büyük bulut fiyatları çok farklı olabilir; kendi fiyatınızı girin.

### LoRA ince ayarı tek karta sığar mı?
Genellikle sığar. LoRA temel modeli dondurup küçük adaptörler eğitir; 7B bir model yaklaşık 18 GB ister. QLoRA ile daha büyük modeller de sığar.

### Token hızı kesin mi?
Hayır. Hesaplama, bağlantı ve yazılım kayıplarını yok sayan teorik bir tavandır. Gerçekte tek kullanıcı bu değerin genellikle %50–80’ini görür.
