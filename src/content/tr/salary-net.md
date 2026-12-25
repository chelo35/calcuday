---
title: Brütten Nete Maaş ve Saat Ücreti Hesaplama | CalcuDay
description: Brüt maaşınızı aylık, haftalık, günlük ve saatlik nete çevirin. Değiştirilebilir SGK ve gelir vergisi oranları, ülke şablonları ve zammın nete gerçek etkisi.
h1: Brütten Nete Maaş, Saatlik Ücret ve Zam Hesaplayıcı
lead: Hesabınıza gerçekte ne yattığını, kesintilerden sonra bir saatinizin kaç lira ettiğini ve zammın ne kadarının cebinize kaldığını görün.
---
## how | Nasıl kullanılır?
1. “Türkiye” şablonunu ya da kendi oranlarınızı seçin; brüt maaşınızı aylık, yıllık veya saatlik olarak girin.
2. Değiştirilebilir oranları kontrol edin. Şablon ortalama bir çalışan içindir; kesin oranlar bordronuzda yazar.
3. Beklediğiniz zam oranını girin ve aylık nete etkisini okuyun. Dönem tablosunu yazdırabilirsiniz.

## formula | Hesap yöntemi
Hesaplayıcı tam bir bordro motoru yerine şeffaf bir ortalama oran modeli kullanır:

```
yıllık brüt   = maaş × (1, 12 veya haftalık saat × 52)
SGK + işsizlik = brüt × oran %
matrah        = max(0, brüt − SGK − istisna)
gelir vergisi = matrah × ortalama oran %
net           = brüt − SGK − gelir vergisi − diğer (damga vb.)
```

Her oran değiştirilebildiği için aynı araç, farklı vergi dilimindeki çalışanlar ve iş tekliflerini karşılaştırmak isteyenler için de kullanılabilir.

Türkiye'de gelir vergisi yıl içinde biriken matraha göre %15'ten %40'a kadar artan dilimlerle hesaplanır. Bu yüzden ocak ayındaki net maaş ile aralıktaki net maaş farklı olabilir. Hesaplayıcıdaki ortalama oran, yıl boyunca ödenecek toplam verginin brüt kazanca bölünmesiyle bulunan yaklaşık değeri temsil eder.

## example | Örnek: aylık 60.000 ₺ brüt
Türkiye şablonunda (%14 SGK + %1 işsizlik işçi payı, %15 ortalama gelir vergisi ve %0,759 damga vergisi) **60.000 ₺ brüt** maaşın aylık neti yaklaşık **42.895 ₺** olur. Toplam kesinti **%28,5**'tir.

Haftada 45 saat çalışıldığında bir saatin net karşılığı **219,97 ₺**, brüt karşılığı 307,69 ₺'dir. **%30 zam** brüt maaşa 18.000 ₺ ekler, nete yansıyan ise yaklaşık **12.868 ₺** olur. Yıl içinde vergi dilimi yükseldikçe net maaşın düşebileceğini unutmayın.

### Brütten nete maaş ve saat ücreti tablosu (haftada 45 saat)
%14 SGK + %1 işsizlik, %15 ortalama gelir vergisi ve %0,759 damga vergisi varsayımıyla (yaklaşık %28,5 toplam kesinti, asgari ücret istisnası hariç):

| Aylık brüt maaş | Tahmini net maaş | Saatlik brüt | Saatlik net | %30 zam sonrası net (≈) |
| --- | --- | --- | --- | --- |
| 40.000 ₺ | 28.596 ₺ | 205,13 ₺ | 146,65 ₺ | 37.175 ₺ |
| 60.000 ₺ | 42.895 ₺ | 307,69 ₺ | 219,97 ₺ | 55.763 ₺ |
| 80.000 ₺ | 57.193 ₺ | 410,26 ₺ | 293,30 ₺ | 74.351 ₺ |
| 100.000 ₺ | 71.491 ₺ | 512,82 ₺ | 366,62 ₺ | 92.938 ₺ |

## tips | İpuçları
- Gelir vergisi kümülatif matraha göre artan oranlıdır; yılın son aylarında net maaşınız azalabilir. Yıl ortalaması için ortalama oranı biraz yükseltin.
- Asgari ücrete isabet eden kısım gelir ve damga vergisinden istisnadır. Bu istisnanın tutarını “yıllık vergi istisnası” alanına yazabilirsiniz.
- Yemek kartı, yol yardımı ve özel sağlık sigortası nete yansımaz ama teklifleri karşılaştırırken önemli bir fark yaratır.
- Enflasyonun maaş zammınız ve alım gücünüz üzerindeki etkisini [Enflasyon Hesaplama Aracı](/tr/enflasyon-hesaplama/) sayfasında kontrol edebilirsiniz.
- Net maaşınızdan her ay birikim hedefi planlamak için [Birikim Hedefi Hesaplama](/tr/birikim-hedefi-hesaplama/) aracını kullanabilirsiniz.
- Haftalık 45 saati aşan çalışmalarınızın %50 zamlı ücretini [Fazla Mesai Hesaplama](/tr/fazla-mesai-hesaplama/) sayfasında hesaplayabilirsiniz.

## faq | Sık sorulan sorular
### Türkiye şablonu ne kadar doğru?
Orta gelirli, bekâr bir çalışan için yaklaşık bir ortalamadır. Asgari ücret istisnası, engellilik indirimi ve vergi dilimi geçişleri ayrıntılı modellenmez.

### Neden asgari ücret istisnası varsayılan olarak sıfır?
Tutar her yıl değiştiği için alanı boş bıraktık. Güncel asgari ücretin yıllık brüt tutarını bu alana yazarsanız hesap daha gerçekçi olur.

### Saatlik ücretle çalışanlar için de uygun mu?
Evet. Tutar türünü “saatlik” seçip haftalık çalışma saatinizi girin; aylık ve yıllık karşılıkları tablo halinde görürsünüz.

### Serbest çalışanlar nasıl kullanabilir?
Bağ-Kur primini SGK oranı olarak, beklediğiniz gelir vergisini ortalama oran olarak girin. Saatlik net, fiyat belirlerken iyi bir referanstır.

### Vergi dilimleri net maaşımı nasıl etkiler?
Türkiye'de gelir vergisi yıl içinde biriken kümülatif matraha göre %15'ten %40'a doğru artan dilimlerle uygulanır. Bu nedenle yılın ilk aylarında daha yüksek olan net maaşınız, üst vergi dilimine geçtiğiniz sonbahar ve kış aylarında azalabilir.

### Brütten nete saat ücreti hesaplama nasıl yapılır?
Önce aylık net maaş bulunur, ardından aylık ortalama çalışma saatine bölünür (haftada 45 saat için yılda 52 hafta esas alındığında ayda 195 saat). Örneğin 60.000 ₺ brüt / 42.895 ₺ net maaşta saatlik net ücret yaklaşık 219,97 ₺ olur.
