---
title: SaaS Churn, LTV ve Değerleme Hesaplama | CalcuDay
description: SaaS birim ekonominizi analiz edin: LTV, CAC, churn ve net gelir tutma oranını hesaplayıp MRR büyümesini ve şirket değerlemesini projekte edin.
h1: SaaS Churn, LTV & Değerleme Hesaplayıcı
lead: Abonelik işinin tavanını sessizce churn belirler. Bugünkü müşteri ve fiyatlarınızı girin; birim ekonominizi, MRR’ın gidişatını ve şirketin ne kadar edebileceğini görün.
---
## how | Nasıl kullanılır?
1. Ödeme yapan müşteri sayısını, müşteri başına ortalama aylık geliri (ARPA), aylık müşteri kaybını ve her ay kazandığınız yeni müşteriyi girin.
2. Net genişlemeyi (paket yükseltmeleri eksi düşürmeler), brüt kâr marjını ve bir müşteriyi kazanmanın maliyetini (CAC) ekleyin.
3. Değerleme çarpanını ve süreyi seçin. MRR çizgisini “churn yarıya inerse” çizgisiyle karşılaştırın, ardından aylık tabloyu açın.

## formula | SaaS formülleri
Projeksiyon ay ay ilerler; birim ekonomisi denge formülleriyle hesaplanır:

```
MRR             = müşteri × ARPA              ARR = MRR × 12
sonraki müşteri = müşteri × (1 − churn) + yeni müşteri
LTV             = ARPA × brüt marj ÷ aylık churn
LTV:CAC         = LTV ÷ CAC
CAC geri ödeme  = CAC ÷ (ARPA × brüt marj)   ay olarak
NRR (yıllık)    = ((1 − churn) × (1 + genişleme))^12
değerleme       = dönem sonu ARR × çarpan
```

Kaybedilen müşteri sayısı tabanla birlikte büyüdüğü için büyüme, yeni satışlar yalnızca churn’ü karşılayana kadar yavaşlar. Bu tavan yeni müşteri ÷ churn kadardır: %3 churn ile ayda 40 yeni müşteri, yaklaşık 1.333 müşteride dengelenir.

## example | Örnek: 400 müşterili bir B2B yazılım
Şirketin **ayda 1.500 ₺ ödeyen 400 müşterisi** var: MRR 600.000 ₺, **ARR 7,2 milyon ₺**. Her ay müşterilerin **%3’ünü** kaybediyor, **40 yeni** müşteri kazanıyor, müşteri başına geliri ayda %1 artırıyor ve %80 brüt marjla çalışıyor.

Bir müşteri ayda 1.200 ₺ brüt kâr bırakıyor ve ortalama 33 ay kalıyor; **LTV 40.000 ₺**. **9.000 ₺ CAC** ile LTV:CAC **4,4** kat, edinme maliyeti de yaklaşık **7,5 ayda** geri dönüyor. Yıllık net gelir tutma oranı %78,2.

**24 ay** sonra müşteri sayısı yaklaşık 884’e, ARR 20,2 milyon ₺’ye ulaşıyor. **5 kat ARR** ile şirketin değeri yaklaşık **101 milyon ₺** ediyor. Churn %1,5’e inerse LTV 80.000 ₺’ye iki katına çıkıyor ve aynı satış çabasıyla değerleme yaklaşık 124,5 milyon ₺ oluyor.

### Aylık churn oranına göre LTV ve müşteri tavanı tablosu
Aynı örnek (**ARPA 1.500 ₺**, **%80 brüt marj**, **CAC 9.000 ₺**, **ayda 40 yeni müşteri**) için farklı churn oranlarının birim ekonomisine etkisi:

| Aylık churn | Ortalama ömür | LTV | LTV:CAC | Müşteri tavanı (yeni ÷ churn) |
| --- | --- | --- | --- | --- |
| %1,5 | 67 ay | 80.000 ₺ | 8,9× | 2.667 |
| %2,0 | 50 ay | 60.000 ₺ | 6,7× | 2.000 |
| %3,0 | 33 ay | 40.000 ₺ | 4,4× | 1.333 |
| %5,0 | 20 ay | 24.000 ₺ | 2,7× | 800 |

## tips | Rakamları iyileştirmenin yolları
- Büyüme satın almadan önce churn ile mücadele edin; her puanlık düşüş hem LTV’yi hem müşteri tavanını aynı anda yükseltir.
- En az 3 kat LTV:CAC ve 12 aydan kısa geri ödeme hedefleyin; bunun altında büyüme getirdiğinden fazla nakit yakar.
- İndirimli yıllık planlar churn’ü düşürür ve nakdi öne çeker; yüksek enflasyonda bu etki daha da değerlidir.
- Yapay zekâ tabanlı SaaS ürününüzde aylık API ve token maliyetini [LLM Token ve API Maliyeti Hesaplama](/tr/llm-token-api-maliyet-hesaplama/) aracında çıkarabilirsiniz.
- Kendi sunucunuzda model barındırmanın GPU VRAM ve bulut faturasını [GPU VRAM Hesaplama](/tr/gpu-vram-hesaplama-llm/) sayfasında karşılaştırabilirsiniz.

## faq | Sık sorulan sorular
### Normal bir aylık churn oranı nedir?
Küçük işletmelere satan SaaS’ta ayda %3–5 yaygındır; orta ölçekli şirket araçları %1–2’yi hedefler, kurumsal sözleşmeler çoğu zaman %1’in altında kalır.

### Müşteri churn’ü ile gelir churn’ü farkı nedir?
İlki kaybedilen müşteriyi, ikincisi kaybedilen MRR’ı sayar. Genişleme sayesinde müşteri kaybedilse bile gelir churn’ü negatif olabilir.

### Hangi değerleme çarpanını kullanmalıyım?
Büyüme hızı, müşteri tutma, marj ve piyasa koşullarına bağlıdır. Özel SaaS işlemleri genellikle 3 ile 8 kat ARR arasında gerçekleşir; NRR’ı %110’un üzerinde olan hızlı büyüyen şirketler daha fazlasını alır.

### LTV neden genişlemeyi içermiyor?
Basit formül LTV’yi bilinçli olarak temkinli tutar. Genişleme MRR projeksiyonunda, NRR’da ve değerlemede hesaba katılır.

### SaaS şirketlerinde büyüme tavanı nasıl belirlenir?
Yeni kazanılan müşteri sayısı her ay sabit kaldığında, kaybedilen müşteri sayısı müşteri tabanıyla birlikte büyür. Büyüme, aylık kayıp yeni satışlara eşitlendiğinde durur ve bu doğal tavan yeni müşteri ÷ aylık churn formülüyle bulunur.

### Churn oranını düşürmek şirket değerlemesini nasıl etkiler?
Churn oranını düşürmek hem müşteri yaşam boyu değerini (LTV) hem de uzun vadeli müşteri tavanını aynı anda yükselterek ARR büyümesini hızlandırır. Yukarıdaki örnekte churn %3'ten %1,5'e indiğinde LTV iki katına çıkar ve şirket değerlemesi aynı satış ekibiyle belirgin biçimde artar.

### LTV:CAC oranı için ideal hedef nedir?
Sağlıklı bir abonelik işletmesinde en az 3 kat (3×) LTV:CAC oranı ve 12 aydan kısa CAC geri ödeme süresi hedeflenir. Bu eşiklerin altında büyüme, getirdiğinden daha fazla nakit tüketme riski taşır.
