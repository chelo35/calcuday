---
title: Saat Hesaplama – İki Saat Arası Süre | CalcuDay
description: İki saat arasındaki süreyi, mola düşülmüş hafta sonu ve fazla mesai saatini hesaplayın; ondalık saate çevirin ve toplam ücreti anında görün.
h1: Saat Hesaplama ve Mesai Süresi
lead: 08:30'dan 19:30'a kaç saat, öğle arası hariç? Her satıra bir mesai yazın; toplamı saat-dakika ve ondalık olarak, fazla mesaiyi ve ücreti görün.
---
## how | Nasıl kullanılır?
1. Her günü ayrı satıra yazın, isterseniz başına gün adını ekleyin: “Pzt 08:30 - 18:00”. 8.30, 8:30 ya da 0830 da olur. Tek bir saat farkı için bir satır yeterli.
2. Ücretsiz mola süresini ve hangi uzunluktaki mesailerden düşüleceğini girin; kısa cumartesi mesaisinden mola düşülmez. 5, 6, 10 ya da 15 dakikaya yuvarlama seçilebilir.
3. “Fazla mesai ve ücret” bölümünde haftalık 45 saat sınırını, saatlik ücreti ve katsayıyı ayarlayın.

## formula | Hesap yöntemi
```
süre        = çıkış − giriş           (çıkış önce ise +24 saat)
çalışılan   = süre − mola              (yalnızca uzun mesailerde)
ondalık     = dakika ÷ 60              7 sa 45 dk = 7,75 saat
fazla mesai = toplam − 45 saat
ücret       = normal saat × ücret + fazla mesai × ücret × 1,5
```
Çıkış saati girişten önceyse mesai gece yarısını geçmiştir: 22:00 – 06:00 sekiz saattir.

## example | Örnek: altı günlük hafta
Pazartesiden cumaya 08:30 – 18:00 (çarşamba 19:30'a kadar), bir saat öğle arası; cumartesi 09:00 – 13:00 molasız.

Toplam **48 saat**, yani 48 sa 0 dk. Haftalık 45 saati aşan **3 saat** fazla mesaidir. Saati **200 ₺** ücretle hafta **9.900 ₺** eder; bunun 900 ₺'si fazla mesai.

### Örnek vardiya ve ondalık saat dönüşüm tablosu
Mola süresi düşüldükten sonra net çalışma süresinin saat-dakika ve ondalık saat karşılıkları:

| Vardiya tipi | Giriş – Çıkış | Mola | Net süre | Ondalık saat |
| --- | --- | --- | --- | --- |
| Pazartesi–Cuma (tam gün) | 08:30 – 18:00 | 60 dk | 8 sa 30 dk | 8,50 |
| Uzun hafta içi mesaisi | 08:30 – 19:30 | 60 dk | 10 sa 0 dk | 10,00 |
| Cumartesi (kısa mesai) | 09:00 – 13:00 | 0 dk | 4 sa 0 dk | 4,00 |
| Gece vardiyası | 22:00 – 06:00 | 30 dk | 7 sa 30 dk | 7,50 |
| Yarım gün vardiya | 08:00 – 12:30 | 15 dk | 4 sa 15 dk | 4,25 |

## tips | İpuçları
- İş Kanunu'na göre 4 saate kadar işlerde 15 dakika, 4 – 7,5 saat arası işlerde 30 dakika, 7,5 saatten uzun işlerde 1 saat ara verilir.
- Günlük çalışma 11 saati geçemez. Örnekteki çarşamba 10 saatle sınırın altında.
- Puantajı kendiniz de tutun; bordrodaki fazla mesai saatini karşılaştırmak kolaylaşır.
- Haftalık 45 saati aşan süreler ile bayram/tatil çalışmalarının ücret detayını görmek için [Fazla Mesai Ücreti Hesaplama](/tr/fazla-mesai-hesaplama/) aracını kullanabilirsiniz.
- İki tarih arasındaki toplam çalışma günlerini ve resmi tatil hariç iş günü sayısını bulmak için [İş Günü Hesaplama](/tr/is-gunu-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Dakikayı ondalık saate nasıl çeviririm?
60'a bölün: 15 dakika 0,25, 30 dakika 0,5, 45 dakika 0,75 saattir.

### Gece vardiyası hesaplanır mı?
Evet. Çıkış girişten erkense araç mesainin gece yarısını geçtiğini varsayar.

### Excel'den saatleri yapıştırabilir miyim?
Evet; her satırda bir giriş ve bir çıkış saati olması yeterli.

### Hafta tatili ve resmi tatil çalışması ayrı hesaplanır mı?
Bu araç yalnızca girilen saatleri toplar. Hafta tatili ya da bayram günü çalışmasının ücretini fazla mesai hesaplama aracıyla ayrıca bulabilirsiniz.

### Gece çalışması için sınır var mı?
İş Kanunu'na göre gece çalışması 7,5 saati geçemez. Gece vardiyalarını ayrı satırlarda girip toplamı kontrol edebilirsiniz.

### Hesaplama yapılırken saatler nasıl yuvarlanır?
Bordro ve puantaj düzeninize göre giriş-çıkış veya toplam süreler 5, 6, 10 ya da 15 dakikalık aralıklara yuvarlanabilir. Özellikle 6 dakikalık yuvarlama ondalık saatte tam 0,10 saat artışına karşılık geldiği için Excel toplamlarını sadeleştirir.

### Hafta sonu mesai hesaplamasında mola süresi nasıl düşülür?
Araçta belirlediğiniz mola eşiğinin altındaki kısa hafta sonu mesailerinden otomatik olarak mola düşülmez. Örneğin cumartesi 09:00–13:00 arasındaki 4 saatlik mesai molasız sayılıp haftalık toplama doğrudan 4,00 saat olarak eklenir.
