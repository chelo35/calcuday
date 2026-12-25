---
title: Not Ortalaması (AGNO) ve Final Notu Hesaplama | CalcuDay
description: AKTS ağırlıklı dönem ve genel not ortalamanızı 4'lük, 100'lük ya da 10'luk sistemde hesaplayın; dersi geçmek veya hedef notunuza ulaşmak için finalden kaç almanız gerektiğini görün.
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

### Dersi Geçmek İçin Finalden Kaç Almalıyım? (Hedef Ortalama: 50)
Vize notunuz ve final ağırlığına göre gereken minimum final notu (baraj hariç):

| Vize Notu | Final %40 | Final %50 | Final %60 | Final %70 |
| --- | --- | --- | --- | --- |
| 30 | 80,0 | 70,0 | 63,3 | 58,6 |
| 40 | 65,0 | 60,0 | 56,7 | 54,3 |
| 50 | 50,0 | 50,0 | 50,0 | 50,0 |
| 60 | 35,0 | 40,0 | 43,3 | 45,7 |
| 70 | 20,0 | 30,0 | 36,7 | 41,4 |

## tips | İpuçları
- Birçok üniversite finalden ayrıca en az 45 ya da 50 almayı şart koşar. Yönetmeliğinizdeki final barajını kontrol edin.
- Bağıl değerlendirmede harf notu sınıfın ortalamasına göre belirlenir; buradaki hesap mutlak sınırlarla çalışır.
- Genel ortalama için önceki dönemlerin AGNO'sunu bir ders gibi girin, AKTS olarak da tamamladığınız toplam krediyi yazın.
- Sınav notu dağılımını incelemek için [standart sapma ve güven aralığı hesaplama](/tr/standart-sapma-guven-araligi-hesaplama/) veya tüm [matematik ve eğitim hesaplayıcılarına](/tr/matematik-egitim-mutfak-hesaplama/) göz atabilirsiniz.

## faq | Sık sorulan sorular
### 4'lük sistemde harf notlarının karşılığı nedir?
Çoğu üniversitede AA 4,0, BA 3,5, BB 3,0, CB 2,5, CC 2,0, DC 1,5, DD 1,0 ve FF 0'dır.

### Lise ortalaması için kullanılır mı?
Evet. 100'lük sistemi seçin, ders notlarını ve haftalık ders saatlerini ağırlık olarak girin.

### 100'lük notu 4'lük sisteme nasıl çeviririm?
YÖK'ün dönüşüm tablosu kullanılır; örneğin 3,00 yaklaşık 76,66'ya karşılık gelir. Bu araç dönüşüm yapmaz, tek bir sistem içinde hesaplar.

### Finalden gereken not neden ondalıklı çıkıyor?
Formül tam sayıya yuvarlamaz. 53,3 çıktıysa sınavdan en az 54 almanız gerekir; hocanız notları yukarı yuvarlıyorsa 53 de yetebilir.

### Final ağırlığı %60 iken vizeden 40 aldım, geçmek için kaç gerekir?
Hedef ortalama 50 ise `(50 − 40 × 0,40) ÷ 0,60` = **56,7** (pratikte en az **57**) gerekir. Üniversitenizde ayrıca final barajı varsa bu iki değerden yüksek olan geçerlidir.

### Alttan alınan veya tekrar edilen ders AGNO'yu nasıl etkiler?
Çoğu üniversitede son alınan not geçerli sayılır ve önceki notun etkisi silinir. Hesapta yalnızca yeni harf notunu ve dersin AKTS değerini bir kez girmeniz yeterlidir.
