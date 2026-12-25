---
title: Sıva ve Şap Hesaplama – Çimento ve Kum | CalcuDay
description: İç sıva, dış cephe sıvası, yatak harcı ya da şap için alan, kalınlık ve karışım oranından çimento torbası, kum ve su miktarını, yaklaşık kuruma süresini ve maliyeti hesaplayın.
h1: Sıva ve Şap Hesaplama
lead: Duvar sıvamak da şap dökmek de aynı soruları getirir: kaç torba çimento, ne kadar kum, ne zaman devam edebilirim?
---
## how | Nasıl kullanılır?
1. İş türünü seçin. İç sıva, dış cephe sıvası, şap ve yatak harcı tipik kalınlık, karışım ve fire değerlerini yükler.
2. Alanı metrekare olarak girin, kalınlığı milimetre olarak ayarlayın. Duvarın iki yüzü sıvanacaksa iki yüzü de hesaba katın.
3. Çimento-kum oranını ve torba ağırlığını seçin. Fiyatları girerseniz maliyet çıkar; grafik daha zengin ya da zayıf karışımda kaç torba gerektiğini gösterir.

## formula | Hesap yöntemi
```
yaş hacim  = alan × kalınlık × (1 + fire)
kuru hacim = yaş hacim × 1,33
çimento    = kuru hacim ÷ (1 + oran) × 1.440 kg/m³
kum        = kuru hacim × oran ÷ (1 + oran)          (≈ 1,6 ton/m³)
su         ≈ 0,5 × çimento ağırlığı
kuruma     ≈ 40 mm'ye kadar mm başına 1 gün, sonrası mm başına 2 gün (şap)
```
1,33 katsayısı kuru kum taneleri arasındaki havayı ve karışımın sıkışmasını karşılar.

## example | Örnek: 60 m² iç sıva, 15 mm
60 m², 15 mm kalınlık ve %10 fireyle **0,99 m³** harç gerekir. 1 : 5 karışımda bu **7 torba** 50 kg çimento (316 kg) ve **1,1 m³ kum** demek; yaklaşık 1,8 ton.

Boyadan önce yaklaşık **15 gün** kuruma süresi bırakın. Torbası 230 ₺, kumun m³'ü 1.100 ₺ ile malzeme yaklaşık **2.817 ₺** tutar.

### Kalınlığa Göre Sıva ve Şap Sarfiyat Tablosu (10 m² Alan)
**%10 fire** ve `1,33` kuru hacim katsayısı ile yaklaşık malzeme ihtiyaçları:

| Uygulama | Kalınlık | Oran | Çimento (50 kg torba) | Kum (m³) | Kuruma |
| --- | --- | --- | --- | --- | --- |
| İç sıva | 15 mm | 1 : 5 | ~1,1 torba | ~0,18 m³ | ~15 gün |
| Dış cephe sıvası | 20 mm | 1 : 4 | ~1,8 torba | ~0,25 m³ | ~20 gün |
| İnce şap | 40 mm | 1 : 4 | ~3,5 torba | ~0,50 m³ | ~40 gün |
| Kalın şap | 50 mm | 1 : 4 | ~4,4 torba | ~0,62 m³ | ~60 gün |

## tips | İpuçları
- Sıvadan önce serpme (1 : 3) atın, özellikle beton ve bims yüzeylerde tutunmayı artırır.
- Şap en az 4 – 5 cm olmalı; yerden ısıtma varsa borunun üstünde 4,5 cm kalmalı.
- Sıvada ince elenmiş kum, şapta daha iri dere kumu kullanın. Yanlış kum çatlak yapar.
- Duvar blok hesabı için [tuğla ve bims hesaplama](/tr/tugla-bims-hesaplama/), son kat boya ve parke için [boya, parke ve fayans metrajı](/tr/boya-duvar-kagidi-parke-fayans-hesaplama/) aracına geçebilirsiniz.

## faq | Sık sorulan sorular
### 1 m² sıvaya kaç kg çimento gider?
15 mm ve 1 : 5 karışımda yaklaşık 5,3 kg. 50 kg'lık torba yaklaşık 9,5 m² sıvaya yeter.

### Şap karışım oranı nedir?
Genellikle 1 : 4; m³ kuma yaklaşık 350 kg çimento.

### Hazır sıva için kullanılır mı?
Hayır. Hazır sıva torbasının üzerinde m² başına sarfiyat yazar, o değeri kullanın.

### Kum yerine hazır harç kumu kullanılabilir mi?
Evet, elenmiş ve yıkanmış harç kumu en iyisidir. İçinde kil ya da toprak olan kum çatlak ve dökülme yapar.

### Şap kaç günde üzerine basılır?
Çimento şapına genellikle 2 – 3 gün sonra dikkatle basılabilir. Parke ya da laminat için ise kuruma süresinin tamamlanması ve nemin ölçülmesi gerekir.

### 100 m² eve 5 cm şap için kaç torba çimento gerekir?
`100 m² × 0,05 m = 5 m³` yaş hacim, %10 fireyle **5,5 m³** eder. 1 : 4 karışımda yaklaşık **44 torba (50 kg)** çimento ve **6,2 m³** kum gerekir.

### Yerden ısıtma üstüne en az kaç cm şap atılır?
Isı dağılımının dengeli olması ve boruların çatlak oluşturmaması için boru üstünde genellikle en az **4,5 cm** şap kalınlığı bırakılır (toplam kalınlık yaklaşık 6,5–7 cm).
