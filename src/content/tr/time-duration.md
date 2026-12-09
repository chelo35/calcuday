---
title: Saat Hesaplama – İki Saat Arası Süre ve Haftalık Mesai | CalcuDay
description: İki saat arasındaki süreyi saat ve dakika olarak hesaplayın, molalı ve gece vardiyalı haftalık mesaiyi toplayın, ondalık saate çevirin, fazla mesaiyi ve ücreti bulun.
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

## tips | İpuçları
- İş Kanunu'na göre 4 saate kadar işlerde 15 dakika, 4 – 7,5 saat arası işlerde 30 dakika, 7,5 saatten uzun işlerde 1 saat ara verilir.
- Günlük çalışma 11 saati geçemez. Örnekteki çarşamba 10 saatle sınırın altında.
- Puantajı kendiniz de tutun; bordrodaki fazla mesai saatini karşılaştırmak kolaylaşır.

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
