---
title: GPU VRAM Hesaplama – LLM Bulut Maliyeti | CalcuDay
description: 7B veya 70B modelin FP16, FP8 ve INT4 için GPU VRAM ihtiyacını, A100/H100/H200 sayısını, aylık bulut maliyetini ve token hızını hesaplayın.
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

### Model boyutuna göre yaklaşık GPU VRAM tablosu (tek kullanıcı)
Ağırlıklar ve %15 çıkarım/bağlam ek payı dahil yaklaşık bellek ihtiyacı (uzun bağlam veya çoklu kullanıcıda KV önbelleği ayrıca eklenir):

| Model boyutu | FP16 (2 bayt/param) | FP8 (1 bayt/param) | INT4 (≈0,56 bayt) | Örnek tek kart (INT4) |
| --- | --- | --- | --- | --- |
| 7B | ≈ 16 GB | ≈ 8 GB | ≈ 5 GB | RTX 4060 / 4090 |
| 8B | ≈ 18 GB | ≈ 9 GB | ≈ 5 – 6 GB | RTX 4060 / 4090 |
| 14B | ≈ 32 GB | ≈ 16 GB | ≈ 9 GB | RTX 4090 (24 GB) |
| 32B | ≈ 74 GB | ≈ 37 GB | ≈ 21 GB | RTX 4090 (24 GB) |
| 70B | ≈ 157 – 161 GB | ≈ 81 GB | ≈ 45 – 46 GB | A100 / H100 (80 GB) |

## tips | Boyutlandırma ipuçları
- Pay bırakın: çıkarım sunucuları istekleri gruplamak için bellek ayırır, %98 dolu bir kart uzun prompt’ları reddeder.
- INT4’ten önce FP8’i deneyin. Belleği yarıya indirir, kalite kaybı çok azdır; INT4 küçük modellerde akıl yürütmeyi bozabilir.
- Kullanıcı çoksa belleği KV önbelleği yer. FP8 önbellek, daha kısa bağlam veya paged attention, daha büyük kart almaktan çoğu zaman daha etkilidir.
- Kendi sunucunuzu kurmak yerine API kullanmanın maliyetini kıyaslamak için [LLM Token ve API Maliyet Hesaplama](/tr/llm-token-api-maliyet-hesaplama/) aracını kullanabilirsiniz.
- Yapay zekâ ürününüzde birim maliyetin kâr marjına etkisini görmek için [SaaS Churn, LTV ve Değerleme Hesaplama](/tr/saas-churn-ltv-degerleme-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### 8B bir model oyuncu ekran kartında çalışır mı?
Çalışır. INT4’te yaklaşık 6 GB gerekir; 24 GB’lık RTX 4090 uzun bağlam için bol yer bırakır. FP16’da ihtiyaç 19 GB civarındadır.

### Saatlik fiyatlar nereden geliyor?
Aralık 2026’da GPU fiyat karşılaştırma sitelerinin derlediği isteğe bağlı (on-demand) fiyatların medyanıdır. Spot, rezerve ve büyük bulut fiyatları çok farklı olabilir; kendi fiyatınızı girin.

### LoRA ince ayarı tek karta sığar mı?
Genellikle sığar. LoRA temel modeli dondurup küçük adaptörler eğitir; 7B bir model yaklaşık 18 GB ister. QLoRA ile daha büyük modeller de sığar.

### Token hızı kesin mi?
Hayır. Hesaplama, bağlantı ve yazılım kayıplarını yok sayan teorik bir tavandır. Gerçekte tek kullanıcı bu değerin genellikle %50–80’ini görür.

### INT4 hassasiyetinde 70B model için ne kadar VRAM gerekir?
70B parametre bir model INT4'e nicemlendiğinde 8.192 token bağlam ve %10 ek payla yaklaşık 46 GB GPU belleğine sığar. Bu sayede iki H100 yerine tek bir 80 GB'lık A100 veya H100 yeterli olur ve aylık bulut maliyeti yarıya iner.

### FP16, FP8 ve INT4 hassasiyetleri arasındaki fark nedir?
FP16 her parametre için 2 bayt, FP8 ise 1 bayt kullanarak belleği yarıya indirir ve kalite kaybı çok düşüktür. INT4 yaklaşık 0,56 bayt ile en düşük VRAM ihtiyacını sağlar; ancak özellikle küçük modellerde karmaşık akıl yürütme görevlerinde belirgin kalite düşüşü yaratabilir.
