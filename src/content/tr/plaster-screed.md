---
title: Sıva ve Şap Hesaplama – Çimento ve Kum | CalcuDay
description: Alan ve kalınlık bilgilerini girerek sıva ve şap için gereken çimento torbası ve kum miktarını, toplam maliyeti ve kuruma süresini hesaplayın.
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

### 60 m² için sıva ve şap malzeme karşılaştırma tablosu
Uygulama türüne göre yaş harç hacmi, 50 kg çimento torbası, elenmiş kum ve tahmini kuruma süresi:

| İş türü | Kalınlık | Oran | Yaş hacim | Çimento (50 kg) | Kum (m³) | Kuruma |
| --- | --- | --- | --- | --- | --- | --- |
| İç sıva (kaba + ince) | 15 mm | 1 : 5 | 0,99 m³ | 7 torba | 1,10 m³ | ≈ 15 gün |
| Dış cephe sıvası | 20 mm | 1 : 4 | 1,32 m³ | 11 torba | 1,40 m³ | ≈ 20 gün |
| Yatak harcı | 30 mm | 1 : 4 | 1,89 m³ | 15 torba | 2,01 m³ | ≈ 30 gün |
| Normal şap | 50 mm | 1 : 4 | 3,15 m³ | 25 torba | 3,35 m³ | ≈ 60 gün |

## tips | İpuçları
- Sıvadan önce serpme (1 : 3) atın, özellikle beton ve bims yüzeylerde tutunmayı artırır.
- Şap en az 4 – 5 cm olmalı; yerden ısıtma varsa borunun üstünde 4,5 cm kalmalı.
- Sıvada ince elenmiş kum, şapta daha iri dere kumu kullanın. Yanlış kum çatlak yapar.
- Sıva öncesi duvar blok sayısını ve derz harcını hesaplamak için [Tuğla ve Bims Hesaplama](/tr/tugla-bims-hesaplama/) aracını kullanabilirsiniz.
- Temel, döşeme veya hatıl betonu hacmi için [Beton Hesaplama ve Torba Sayısı](/tr/beton-hesaplama-torba/) sayfasına geçebilirsiniz.
- Kuruma sonrası yüzey boyası, parke veya fayans metrajı için [Boya, Duvar Kağıdı, Parke ve Fayans Hesaplama](/tr/boya-duvar-kagidi-parke-fayans-hesaplama/) aracına bakabilirsiniz.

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

### Sıva yaparken tutunmayı nasıl artırabilirim?
Özellikle düzgün beton ve emiciliği yüksek bims yüzeylerde sıvadan önce 1 : 3 oranında cıvık serpme tabakası atılmalıdır. Yüzey hafif priz aldıktan sonra ana sıva katına geçmek dökülme ve boşluk riskini azaltır.

### Yerden ısıtmalı alanlarda şap kalınlığı ne olmalıdır?
Standart zemin şapında toplam kalınlık en az 4 – 5 cm olarak uygulanır. Yerden ısıtma boruları varsa ısı dağılımı ve çatlak önleme için borunun üstünde ayrıca en az 4,5 cm şap payı bırakılmalıdır.
