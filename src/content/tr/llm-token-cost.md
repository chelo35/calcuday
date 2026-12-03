---
title: LLM Token ve API Maliyeti Hesaplama – OpenAI, Claude, Gemini, Grok, DeepSeek | CalcuDay
description: İstek başına token ve trafikten aylık yapay zekâ API faturanızı hesaplayın. GPT, Claude, Gemini ve DeepSeek fiyatlarını önbellek ve batch indirimiyle yan yana karşılaştırın.
h1: Yapay Zekâ LLM Token & API Maliyet Hesaplayıcı
lead: Tipik bir isteği ve ne sıklıkla çalıştığını tarif edin; araç aynı iş yükünü OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon ve Meta’nın 32 güncel modelinde fiyatlasın. Faturayı model seçmeden önce görün.
---
## how | Nasıl kullanılır?
1. Kullanmayı düşündüğünüz modeli seçin; bir isteğin gönderdiği token’ları (talimat, belge, sohbet geçmişi) ve yanıt olarak dönen token’ları girin.
2. Günlük istek sayısını ve aydaki aktif gün sayısını yazın. Prompt’un bir kısmı her seferinde aynıysa önbellekten gelen payı belirtin; acelesi olmayan işler için batch fiyatını seçin.
3. Kartları ve çubuk grafiği okuyun: tüm modeller aynı yükü işler, yani karşılaştırma adildir. Tablo, hesapta kullanılan milyon token fiyatlarını gösterir.

## formula | Maliyet nasıl hesaplanır?
Sağlayıcılar girdi ve çıktıyı ayrı ayrı, milyon token başına faturalar. Önbellekten okunan girdi çok daha ucuzdur:

```
istek maliyeti   = (girdi × (1 − önbellek payı) × girdi fiyatı
                  + girdi × önbellek payı × önbellek fiyatı
                  + çıktı × çıktı fiyatı) ÷ 1.000.000
aylık maliyet    = istek maliyeti × günlük istek × gün
batch / gece     = aylık maliyet × 0,5
```

Bazı modeller tek bir prompt belli bir uzunluğu aşınca pahalı tarifeye geçer: Gemini 3.1 Pro 200 bin, Claude Haiku 5.5 ise 100 bin token’ın üzerinde. Araç, girdi uzunluğunuza göre doğru tarifeyi kendisi seçer. Tüm fiyatlar tarihli tek bir dosyada tutulur; kontrol tarihi sonuçların altında yazar.

## example | Örnek: Claude Sonnet 5.5 ile müşteri destek botu
Her yanıt **3.000 girdi token’ı** okuyup **800 token** yazıyor. **Günde 1.000 istek** ve 30 gün ile ayda 30 bin çağrı, yani **114 milyon token** ediyor.

Claude Sonnet 5.5’te (milyon token başına girdi 2 $, çıktı 10 $) bir istek 0,014 $ tutar; ay toplamı **420 $**, yani **1.000 istek başına 14 $**. Çıktı token’ların yalnızca beşte biri olduğu hâlde faturanın **%57,1’ini** oluşturur.

Prompt’un yarısı önbellekten gelirse ay **334,50 $**’a iner; batch API ile **210 $** olur. Aynı yük Opus 5.5’te yaklaşık 840 $, en küçük modellerde ise 21 $ tutar (GPT-6 Luna ile Claude Haiku 5.5 başa baş).

## tips | Faturayı düşürmenin yolları
- Önce çıktıyı kısaltın; kısa ve yapılandırılmış yanıt isteyin. Tasarruf edilen her çıktı token’ı üç ila altı girdi token’ına bedeldir.
- Uzun ve sabit prompt bölümünü başa koyun, çağrılar arasında birebir aynı tutun; önbellek ancak böyle devreye girer.
- Basit istekleri küçük modele, zor olanları büyük modele yönlendirin. Bu iki kademeli düzen maliyeti çoğu zaman üçte birine indirir.

## faq | Sık sorulan sorular
### Türkçe bir kelime kaç token eder?
Türkçe, eklemeli yapısı nedeniyle İngilizceden belirgin biçimde fazla token harcar; kelime başına 2–3 token görmek olağandır. Her sağlayıcının kendi bölme yöntemi var, birkaç gerçek isteği ölçün.

### Düşünme (reasoning) token’ları ücretli mi?
Evet. Dört sağlayıcı da gizli akıl yürütmeyi çıktı olarak faturalar. Düşünen bir model kullanıyorsanız bunları çıktı token’ına ekleyin.

### Fiyatlara KDV dahil mi?
Hayır. Dolar cinsinden vergisiz liste fiyatlarıdır. Yurt dışı hizmet alımında ayrıca KDV ve kur farkı oluşabilir.

### DeepSeek neden bazı saatlerde daha ucuz?
DeepSeek yoğun saatler dışında yarı fiyat uygular. “Batch / yoğun olmayan saat” seçeneği bu durumu hesaplar.
