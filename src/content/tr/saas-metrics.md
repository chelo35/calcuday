---
title: SaaS Churn, LTV ve Değerleme Hesaplama – MRR, CAC Geri Ödeme | CalcuDay
description: ARR, müşteri yaşam boyu değeri (LTV), LTV:CAC oranı, CAC geri ödeme süresi ve net gelir tutma oranını hesaplayın; MRR’ı churn ve yeni satışlarla projekte edip şirketi ARR çarpanıyla değerleyin.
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

## tips | Rakamları iyileştirmenin yolları
- Büyüme satın almadan önce churn ile mücadele edin; her puanlık düşüş hem LTV’yi hem müşteri tavanını aynı anda yükseltir.
- En az 3 kat LTV:CAC ve 12 aydan kısa geri ödeme hedefleyin; bunun altında büyüme getirdiğinden fazla nakit yakar.
- İndirimli yıllık planlar churn’ü düşürür ve nakdi öne çeker; yüksek enflasyonda bu etki daha da değerlidir.

## faq | Sık sorulan sorular
### Normal bir aylık churn oranı nedir?
Küçük işletmelere satan SaaS’ta ayda %3–5 yaygındır; orta ölçekli şirket araçları %1–2’yi hedefler, kurumsal sözleşmeler çoğu zaman %1’in altında kalır.

### Müşteri churn’ü ile gelir churn’ü farkı nedir?
İlki kaybedilen müşteriyi, ikincisi kaybedilen MRR’ı sayar. Genişleme sayesinde müşteri kaybedilse bile gelir churn’ü negatif olabilir.

### Hangi değerleme çarpanını kullanmalıyım?
Büyüme hızı, müşteri tutma, marj ve piyasa koşullarına bağlıdır. Özel SaaS işlemleri genellikle 3 ile 8 kat ARR arasında gerçekleşir; NRR’ı %110’un üzerinde olan hızlı büyüyen şirketler daha fazlasını alır.

### LTV neden genişlemeyi içermiyor?
Basit formül LTV’yi bilinçli olarak temkinli tutar. Genişleme MRR projeksiyonunda, NRR’da ve değerlemede hesaba katılır.
