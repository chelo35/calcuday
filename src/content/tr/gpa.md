---
title: Not Ortalaması (AGNO) ve Final Notu Hesaplama | CalcuDay
description: 4'lük, 100'lük veya 10'luk sistemde not ortalaması hesaplayın. Vize notu ve final ağırlığı ile gereken final puanını ve geçme notunu bulun.
h1: Not Ortalaması ve Final Notu Hesaplayıcı
lead: Ortalamam kaç, finalden kaç almam lazım? Derslerinizi AKTS'leriyle, vize notunuzu da final ağırlığıyla girin; iki sorunun cevabını aynı anda görün.
---
## how | Nasıl kullanılır
1. Not sistemini seçin ve en fazla altı dersi katsayı karşılığı ve AKTS ile girin. Boş satırlar hesaba katılmaz.
2. Final bölümünde vize (yıl içi) notunuzu, finalin yüzde ağırlığını ve ulaşmak istediğiniz ortalamayı yazın.
3. Kartlarda gereken final notunu, grafikte ise her final notuna karşılık gelen ders ortalamasını görün.

## formula | Hesaplama
İki ağırlıklı ortalama kullanılır:

```
AGNO            = Σ(katsayı × AKTS) ÷ Σ AKTS
ders ortalaması = vize × (1 − a) + final × a
gereken final   = (hedef − vize × (1 − a)) ÷ a
```

a, finalin ağırlığının ondalık halidir; %60 için 0,6. Sonuç 100'ü geçerse hedef artık mümkün değildir, sıfırın altında kalırsa zaten garantidir.

## example | Örnek: ikinci sınıf öğrencisi
Beş ders: BA (3,5; 6 AKTS), BB (3,0; 5 AKTS), CB (2,5; 4 AKTS), AA (4,0; 7 AKTS) ve CC (2,0; 3 AKTS). Toplam 80 ağırlıklı puan, 25 AKTS'ye bölününce **AGNO 3,20** olur.

İstatistik dersinde vize **45**, final ağırlığı **%60**, hedef ortalama **60** (CC). Gereken final notu (60 − 45 × 0,4) ÷ 0,6 = **70** çıkar.

Yalnızca geçmek için ortalama 50 yeterliyse finalden **53,3** almak gerekir. Finalden 100 alınırsa ortalama 78'e çıkar; 0 alınırsa 18'de kalır.

### 4'lük sistem harf notu ve yaygın 100'lük karşılık tablosu
Üniversiteler arasında küçük farklar olabilse de Türkiye'de mutlak değerlendirmede en sık kullanılan aralıklar şöyledir:

| Harf notu | 4'lük katsayı | Yaygın 100'lük aralık | Durum |
| --- | --- | --- | --- |
| AA | 4,0 | 90 – 100 | Başarılı |
| BA | 3,5 | 85 – 89 | Başarılı |
| BB | 3,0 | 75 – 84 | Başarılı |
| CB | 2,5 | 70 – 74 | Başarılı |
| CC | 2,0 | 60 – 69 | Başarılı |
| DC | 1,5 | 55 – 59 | Koşullu |
| DD | 1,0 | 50 – 54 | Koşullu |
| FF | 0,0 | 0 – 49 | Başarısız |

## tips | İpuçları
- Birçok üniversite finalden ayrıca en az 45 ya da 50 almayı şart koşar. Yönetmeliğinizdeki final barajını kontrol edin.
- Bağıl değerlendirmede harf notu sınıfın ortalamasına göre belirlenir; buradaki hesap mutlak sınırlarla çalışır. Sınıf notlarının ortalamasını ve yayılımını görmek için [Standart Sapma ve Güven Aralığı Hesaplama](/tr/standart-sapma-guven-araligi-hesaplama/) aracını kullanabilirsiniz.
- Genel ortalama için önceki dönemlerin AGNO'sunu bir ders gibi girin, AKTS olarak da tamamladığınız toplam krediyi yazın.

## faq | Sık sorulan sorular
### 4'lük sistemde harf notlarının karşılığı nedir?
Çoğu üniversitede AA 4,0, BA 3,5, BB 3,0, CB 2,5, CC 2,0, DC 1,5, DD 1,0 ve FF 0'dır.

### Lise ortalaması için kullanılır mı?
Evet. 100'lük sistemi seçin, ders notlarını ve haftalık ders saatlerini ağırlık olarak girin.

### 100'lük notu 4'lük sisteme nasıl çeviririm?
YÖK'ün dönüşüm tablosu kullanılır; örneğin 3,00 yaklaşık 76,66'ya karşılık gelir. Bu araç dönüşüm yapmaz, tek bir sistem içinde hesaplar.

### Finalden gereken not neden ondalıklı çıkıyor?
Formül tam sayıya yuvarlamaz. 53,3 çıktıysa sınavdan en az 54 almanız gerekir; hocanız notları yukarı yuvarlıyorsa 53 de yetebilir.

### Hesaplama hangi formüle dayanıyor?
AGNO için her dersin katsayısı ile AKTS kredisinin çarpımları toplanıp toplam AKTS'ye bölünür. Ders ortalaması ise vize ve final notlarının ağırlıklı toplamıyla bulunur; gereken final notu bu eşitliğin final için çözülmesiyle hesaplanır.

### Bağıl (çan eğrisi) sistemde final geçme notu nasıl değerlendirilir?
Bağıl değerlendirmede sabit bir 50 veya 60 puan sınırı yerine sınıfın ortalaması ve standart sapması (T-skoru) esas alınır. Bu nedenle aynı ham final notu, sınıf ortalamasının düşük olduğu bir sınavda CC veya BB getirirken ortalamanın yüksek olduğu bir sınıfta DD'de kalabilir.
