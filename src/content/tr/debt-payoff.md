---
title: Borç Kapatma Hesaplama – Çığ ve Kartopu Yöntemi | CalcuDay
description: Kredi kartı, KMH ve taşıt kredisi borçlarınızı girerek borç kapatma stratejinizi belirleyin. Çığ ve kartopu yöntemlerini maliyet açısından karşılaştırın.
h1: Borç Kapatma Planlayıcı: Çığ mı, Kartopu mu?
lead: Tüm borçlarınızı tek ekranda toplayın, aylık bütçenizi belirleyin ve hangi sırayla öderseniz daha hızlı ve daha ucuza borçsuz kalacağınızı görün.
---
## how | Nasıl kullanılır?
1. En fazla beş borcu kalan tutarı, faiz oranı ve aylık asgari ödemesiyle girin. Kullanmadığınız satırları boş bırakın.
2. Tüm asgari ödemelerin üzerine her ay ekleyebileceğiniz tutarı yazın.
3. İki yöntemi karşılaştırın, ardından “Yazdır / PDF kaydet” ile ödeme planınızı kaydedip ay ay takip edin.

## formula | Hesap mantığı
Her ay her borca faiz işler ve asgari ödeme yapılır. Bütçeden kalan tutar hedef borca gider:

```
aylık bütçe = asgari ödemelerin toplamı + ek ödeme
faiz        = kalan borç × aylık faiz oranı
çığ:     hedef = faizi en yüksek borç
kartopu: hedef = tutarı en küçük borç
```

Bir borç kapandığında onun asgari ödemesi bütçede kalır ve sıradaki borca eklenir. Bu yüzden son aylarda kapanış hızlanır.

Çığ yöntemi matematiksel olarak en az faizi ödetir, çünkü her ay en pahalı borcun anaparası azalır. Kartopu yöntemi ise küçük borçları hızla kapatarak bir başarı duygusu yaratır ve davranışsal olarak planı sürdürmeyi kolaylaştırır. Hangisinin size uygun olduğunu, iki yöntem arasındaki faiz farkına bakarak karar verebilirsiniz.

## example | Örnek: dört borç, toplam 530.000 ₺
**60.000 ₺ kredi kartı (aylık %3,75)**, **300.000 ₺ taşıt kredisi (aylık %3,2)**, **150.000 ₺ ihtiyaç kredisi (aylık %4)** ve **20.000 ₺ KMH (aylık %4,25)** olduğunu düşünelim. Asgari ödemeler 37.500 ₺, üzerine **5.000 ₺** ekleniyor: aylık bütçe **42.500 ₺**.

İki yöntemde de borçlar **1 yıl 5 ayda** kapanır ve toplam faiz yaklaşık **172.600 ₺** olur; fark yalnızca **51 ₺**. Oranlar birbirine yakın olduğunda yöntem seçimi maliyeti pek değiştirmez. Bu durumda en küçük borcu (KMH) hemen kapatıp motivasyon kazanmak mantıklıdır.

### Örnek borç listesi: çığ ve kartopu ödeme sırası (530.000 ₺)
Aynı dört borç için iki yöntemin hedef sırası (ek 5.000 ₺ ödeme ilk olarak 1. sıradaki borca yönlendirilir):

| Borç türü | Kalan tutar | Aylık faiz | Çığ sırası (faiz önceliği) | Kartopu sırası (tutar önceliği) |
| --- | --- | --- | --- | --- |
| KMH (Ek hesap) | 20.000 ₺ | %4,25 | 1. sıra | 1. sıra |
| İhtiyaç kredisi | 150.000 ₺ | %4,00 | 2. sıra | 3. sıra |
| Kredi kartı | 60.000 ₺ | %3,75 | 3. sıra | 2. sıra |
| Taşıt kredisi | 300.000 ₺ | %3,20 | 4. sıra | 4. sıra |

## tips | İpuçları
- Kredi kartında yalnızca asgari tutarı ödediğinizde kalan borç akdi faizle büyümeye devam eder, asgarinin altında kalırsanız gecikme faizi de eklenir. Mümkünse asgarinin üzerinde ödeyin.
- Yapılandırma ya da borç transferi kredisi, yalnızca faizi mevcut borçlarınızdan belirgin şekilde düşükse ve kartı yeniden doldurmazsanız işe yarar.
- Tüketici kredilerinde erken kapamada kalan faiz indirilir; değişken faizli olmayan kredilerde erken ödeme tazminatı en fazla %1 olabilir. Tek bir kredi için erken ödeme tasarrufunu [Kredi Erken Kapama Hesaplama](/tr/kredi-erken-kapama-hesaplama/) aracında simüle edebilirsiniz.
- Borçlar kapandıktan sonra aynı aylık bütçeyi birikime çevirmek için [Birikim Hedefi Hesaplama](/tr/birikim-hedefi-hesaplama/) sayfasına geçebilirsiniz.

## faq | Sık sorulan sorular
### Hangi yöntemi seçmeliyim?
Çığ yöntemi her zaman ya daha ucuzdur ya da eşittir. Fark küçükse kartopunun sağladığı hızlı başarılar planı sürdürmeyi kolaylaştırır.

### Asgari ödeme faizi karşılamıyorsa ne olur?
Hesaplayıcı borcun hiç kapanmayacağını bildirir. Asgari ya da ek ödemeyi artırın.

### Faiz oranını aylık mı yıllık mı girmeliyim?
Türkiye'de kart ve kredi faizleri aylık ilan edildiği için varsayılan aylıktır. Ekstrenizdeki akdi faiz oranını yazın.

### KKDF ve BSMV hesaba katılıyor mu?
Hayır. Tüketici kredilerinde faize eklenen KKDF ve BSMV'yi yansıtmak için faiz oranını yaklaşık %30 artırarak girebilirsiniz.

### Kredi erken kapamada faiz indirimi yapılır mı?
Evet. Tüketici kredilerinde vadesinden önce ara ödeme veya tam kapama yapıldığında kalan anaparaya işleyecek gelecek dönem faizleri düşülerek toplam maliyet azalır.

### Erken ödeme yaparken tazminat ödenir mi?
Değişken faizli olmayan konut ve benzeri tüketici kredilerinde kalan vadeye bağlı olarak en fazla %1 (uzun vadeli konut kredilerinde %2) erken ödeme tazminatı uygulanabilir. Mevcut borcunuza ait kesin oranı sözleşmenizden kontrol edebilirsiniz.
