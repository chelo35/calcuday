---
title: Video Bitrate ve Depolama Hesaplama 4K/1080p | CalcuDay
description: Video data rate ve bitrate değerlerini girerek dosya boyutunu, aylık trafik ihtiyacını ve arşiv büyümesini 4K/1080p seçenekleriyle görün.
h1: Video Bit Hızı ve Depolama Hesaplama
lead: Bit hızı her şeyi belirler: dosyaların ne kadar büyük olacağını, yüklemenin ne kadar süreceğini, diskin ya da bulut alanının ne hızla dolacağını ve izleyicilerin ne kadar trafik çekeceğini.
---
## how | Nasıl kullanılır?
1. YouTube 1080p yükleme ya da MP3 podcast gibi bir şablon seçin veya kodlayıcınızdaki, kameranızdaki video ve ses bit hızlarını yazın.
2. Bir dosyanın süresini, ayda kaç dosya yayınladığınızı ve her birinin kaç kez izlendiğini ya da indirildiğini girin.
3. Yükleme hızınızı ve dosyaları ne kadar saklayacağınızı ekleyin. Kartlar boyutu, yükleme süresini, dönem sonundaki arşivi ve aylık trafiği gösterir.

## formula | Bitrate formülü
Bit hızı saniyedeki veri miktarıdır. İnternet hızı bit, depolama bayt ile ölçülür; bir bayt sekiz bittir:

```
toplam bit hızı (Mbps) = video Mbps + ses kbps ÷ 1000
dosya boyutu (GB)      = toplam bit hızı × saniye ÷ 8 ÷ 1000 × 1,01
yükleme süresi (sn)    = dosya boyutu (GB) × 8000 ÷ yükleme Mbps
arşiv (GB)             = dosya boyutu × aylık dosya × ay
trafik (GB/ay)         = dosya boyutu × dosya sayısı × izlenme
```

%1’lik pay MP4, MOV veya MP3 kapsayıcısının başlık ve dizinlerini karşılar. Birimler disk üreticileri ve bulut sağlayıcıları gibi ondalıktır: 1 GB = 1.000 MB.

## example | Örnek: ayda sekiz video yükleyen bir kanal
Bir içerik üreticisi ayda **20 dakikalık 8 video** yüklüyor; 1080p ayarında **12 Mbps görüntü ve 384 kbps ses** kullanıyor. Her dosya **1,88 GB**, bir saatlik kayıt ise 5,63 GB.

**16 Mbps yükleme hızıyla** her dosyanın gönderimi yaklaşık **16 dakika** sürer. Ham dosyalar bir yıl saklanırsa arşiv ayda 15 GB büyür ve **180 GB**’a ulaşır. Her video 2.000 kez izlenip dağıtımı kendi sunucusundan yapılsaydı aylık trafik **30 TB** olurdu; platformların izleyiciye daha düşük bit hızında yeniden kodlama yapmasının nedeni budur.

4K ve 45 Mbps’ye geçildiğinde dosya başına boyut 6,9 GB’a, yıllık arşiv 660 GB’a çıkar. Buna karşılık 128 kbps’lik bir saatlik sesli podcast yalnızca 58 MB tutar.

### Formatlara göre video depolama ve yükleme süresi tablosu
%1 kapsayıcı payı dahil ortalama dosya boyutu ve **16 Mbps** yükleme hızıyla 1 saatlik kaydın tahmini gönderim süresi:

| Format / ortalama bit hızı | 1 dakika | 20 dakika | 1 saat | 1 saat yükleme (16 Mbps) |
| --- | --- | --- | --- | --- |
| Podcast (MP3, 128 kbps) | 1 MB | 0,02 GB | 0,06 GB (58 MB) | < 1 dk |
| 1080p (12 Mbps + 384 kbps) | 94 MB | 1,88 GB | 5,63 GB | ≈ 47 dk |
| 4K YouTube (45 Mbps + 384 kbps) | 344 MB | 6,88 GB | 20,63 GB | ≈ 172 dk |
| 1080p ProRes 422 (147 Mbps) | 1.114 MB | 22,27 GB | 66,81 GB | ≈ 557 dk |

## tips | Bit hızı ve depolama ipuçları
- Platformun önerdiği bit hızında ya da biraz üstünde yükleyin; platform zaten yeniden kodlar, devasa bir ana dosya yalnızca yüklemeyi uzatır.
- Arşivi H.265 veya AV1 ile saklayın: aynı kalitede H.264’e göre yaklaşık %30–50 daha az bit hızı isterler.
- Konuşma ağırlıklı podcast için MP3’te 96–128 kbps ya da mono AAC’de 64 kbps yeterlidir; müzik daha fazlasını ister.
- Yapay zekâ video/medya işleme sunucularında gereken ekran kartı belleğini [GPU VRAM Hesaplama](/tr/gpu-vram-hesaplama-llm/) aracında belirleyebilirsiniz.
- Transkripsiyon ve özetleme API faturasını tahmin etmek için [LLM Token ve API Maliyeti Hesaplama](/tr/llm-token-api-maliyet-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Dosyam neden hesaplanan boyutta çıkmadı?
Çoğu kodlayıcı değişken bit hızı kullanır: hareketli sahneler daha çok, durağan sahneler daha az veri alır. Araç, girdiğiniz ortalama bit hızını esas alır.

### Mbps ile MB/s arasındaki fark nedir?
Mbps saniyede megabit, MB/s saniyede megabayttır. Sekize bölün: 100 Mbps’lik bir bağlantı saniyede yaklaşık 12,5 MB taşır.

### Bir videonun bit hızını nasıl öğrenirim?
Dosya boyutunu süreye bölün ya da kodlayıcı ayarlarına bakın. VLC gibi oynatıcılar da medya bilgisinde gösterir.

### Yükleme süresine yavaşlamalar dahil mi?
Hayır. Hattın tam hızını varsayar. Wi-Fi, diğer cihazlar ve sunucu sınırları çoğu zaman %10–30 ekler.

### 1 dakika veya 1 saat 4K video kaç MB / GB yer kaplar?
Tipik bir YouTube 4K bit hızı olan 45 Mbps’de 1 dakikalık video yaklaşık 340 MB, 1 saatlik video ise yaklaşık 20,5 GB (ses ve kapsayıcı dahil) yer tutar. H.265 veya AV1 kullanırsanız bu boyut yaklaşık yarıya iner.

### H.265 veya AV1 formatı depolama alanından nasıl tasarruf sağlar?
H.265 (HEVC) ve AV1 daha verimli sıkıştırma kullandığı için aynı görsel kaliteyi H.264’e göre yaklaşık %30–50 daha düşük bit hızıyla sunar. Bu da arşiv disk ihtiyacını ve yükleme süresini doğrudan azaltır.

### Podcast kayıtları için hangi bit hızı yeterlidir?
Konuşma ağırlıklı podcast bölümlerinde MP3 formatı için 96–128 kbps, mono AAC için ise 64 kbps net ve yeterli ses kalitesi sağlar. Müzik ağırlıklı yayınlarda daha yüksek bit hızı tercih edilir.
