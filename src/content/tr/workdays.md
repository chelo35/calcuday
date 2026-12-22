---
title: İş Günü Hesaplama 2026/2027 – İki Tarih Arası | CalcuDay
description: 2026 ve 2027 için iki tarih arası iş günü ve çalışma günü sayın. Hafta sonu, resmi tatil, Ramazan ve Kurban Bayramı ile yıllık izin otomatik düşülür.
h1: İki Tarih Arası İş Günü Hesaplayıcı
lead: Teslim süresi, ihbar süresi ya da proje planı: araya giren bir bayram hesabı bir haftalık kaydırabilir. İki tarih girin, iş günlerini ve çalışma saatlerini anında görün.
---
## how | Nasıl kullanılır
1. İki tarih arasındaki iş günlerini mi saymak istediğinizi, yoksa belirli sayıda iş günü sonraki teslim tarihini mi aradığınızı seçin.
2. Tarihleri girin, resmi tatil takvimini ve hafta sonu günlerini belirleyin.
3. Seçeneklerde bitiş gününün sayılıp sayılmayacağını, izin günlerini ve günlük çalışma saatini ayarlayın.

## formula | Hesap yöntemi
Takvim gün gün taranır:

```
takvim günü   = bitiş − başlangıç + 1
iş günü       = takvim günü − hafta sonu − hafta içi resmi tatil − izin
çalışma saati = iş günü × günlük saat
teslim tarihi = N'inci iş günü (başlangıç günü 1. gün sayılır)
```

Ramazan ve Kurban Bayramı tarihleri Diyanet takviminden alınmıştır ve 2025–2027 yıllarını kapsar.

## example | Örnek: 2027'nin ilk çeyreği
Bir proje **4 Ocak 2027** Pazartesi başlıyor, **31 Mart** Çarşamba bitiyor. Arada 87 takvim günü, bunların 24'ü hafta sonu.

Dönemin içine **Ramazan Bayramı** düşüyor: 9, 10 ve 11 Mart, Salı'dan Perşembe'ye üç gün. Geriye **60 iş günü** kalır; günde dokuz saatlik mesaiyle **540 saat** eder.

8 Mart arifesi yarım gün olduğu için düşülmez; yarım günü de saymak isterseniz bir gün izin ekleyin. Teslim modunda 4 Ocak'tan itibaren **30 iş günü** **12 Şubat Cuma** gününe denk gelir.

## tips | İpuçları
- Bayram tatilini köprü günleriyle uzatan genelgeler idari izindir, resmi tatil değildir. Kurumunuz uyguluyorsa ek izin olarak girin.
- 4857 sayılı İş Kanunu'na göre haftalık 45 saat, beş güne bölündüğünde günde 9 saat eder.
- Cumartesi çalışılan işyerleri için hafta sonunu “yalnızca Pazar” yapın.

## faq | Sık sorulan sorular
### Hangi resmi tatiller düşülüyor?
1 Ocak, 23 Nisan, 1 Mayıs, 19 Mayıs, 15 Temmuz, 30 Ağustos, 29 Ekim ile Ramazan Bayramı'nın üç ve Kurban Bayramı'nın dört günü.

### Arife ve 28 Ekim yarım günleri sayılıyor mu?
Hayır, yalnızca tam gün tatiller düşülür. Yarım günleri hesaba katmak isterseniz ek izin alanını kullanın.

### 2028 bayramları neden yok?
Diyanet resmi takvimi her yıl yayımlar. 2028 için tarihleri ek izin günü olarak girebilirsiniz.

### Yıllık izin süresini nasıl hesaba katarım?
Ek izin alanına kullanacağınız gün sayısını yazın. İki tarih arası modunda iş günü sayısından düşülür, teslim modunda ise teslim tarihi o kadar iş günü ileri kayar.

### İş günü ile takvim günü arasındaki fark nedir?
Takvim günü hafta sonu ve resmi tatiller dahil tüm günleri sayar. İş günü (çalışma günü) ise hafta sonları, hafta içine denk gelen resmi tatiller ve eklediğiniz izinler düşüldükten sonra kalan gün sayısıdır.
