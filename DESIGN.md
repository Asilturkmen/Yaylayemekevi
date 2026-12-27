# Tasarım

Bu site [Claude Codex Design](https://github.com/Asilturkmen/claude-codex-design) yöntemiyle tasarlandı (26 Aralık 2026). 27 Aralık'taki yeniden tasarımı beş tasarımcılı bir ekip ve Astra (Codex) yaptı: açılış için üç yön yan yana çizildi, gerçek boyunda karşılaştırıldı, "tek sahne" seçildi. Asil: "Eline sağlık cidden hakkını vermişsin". Bir ekranı değiştirmeden önce bu dosyayı oku, karar değişirse burayı da güncelle.

## Kimin için

Çoğu 50 yaş civarında yerel halk, elinde telefon. Yemeği ve bahçeyi görmek, aramak, yolu bulmak istiyor. İngilizce ve Rusça okuyan misafirler de var.

**Önce telefon.** Her ekran önce 390 piksel genişlikte tasarlanır ve orada bakılır. `src/style.css` telefon için yazılıdır, geniş ekranlar en altta `min-width` ile eklenir.

**Sonra Asil'in penceresi.** 1905×861, yani 1920'lik ekranda tarayıcının içi. Telefonda güzel duran düzen orada boş ve taşkın çıkabiliyor, "bitti" demeden orada da bölüm bölüm bakılır.

## Kullanıcının seçtikleri

Tırnak içindekiler Asil'in sözleri, hepsi Aralık 2026.

| İstenen | İstenmeyen |
|---|---|
| Sade, modern, etkileyici | Piksel kilim deseni: "aşırı derecede kötü" |
| Mekânı belirgin gösteren büyük fotoğraflar | Fotoğrafa basınca koyu boşluk ortasında açılan küçük resim |
| Menüde yayılmış masa, adlar tek tek tabakların altında: "o fikir aşırı iyi" | Kahvaltı fotoğrafının altında ad listesi: "çok iğrenç duruyor" |
| Gerçek yemek fotoğrafı: "insanlar gerçek hayatta yiyeceği yemeğin görselini görmeli" | Yapay zekâyla üretilmiş yemek. Çevresi, masası, çerçevesi üretilebilir, açılıştaki çay sahnesi de kalır |
| Rezervasyon üstte, menü ve yol tarifi açılışta | Telefonda sabit alt çubuk |
| Üst çubukta küçük ve sakin rezervasyon düğmesi | Kırmızı, numaralı büyük düğme: "hem rengi kötü hem boyu büyük" |
| Üst çubukta bilinen adlar: Menü, Bahçemiz, Hakkımızda | "Yer ve saat" gibi alışılmadık ad, her dil için ayrı düğme |
| Ayrı iletişim bölümü yok: rezervasyon üst çubukta, yol tarifi açılışta ve "Hani biz kalkıyorduk?" yanında | İletişim bölümü, harita, çalışma saatleri: "çalışma saatini falan boşver". Önceki denemeler için "çok karışık", "çok fazla buton var", "bir ton renk var" |
| Az yazı | Açılışta "Gece yarısına kadar açığız", kahvaltının altında açıklama, menünün altında sofranın ekranda kurulduğunu anlatan cümle, "her resmin altına açıklama koymuşsun" |
| Telefonda ölçülü yazı | "Yazılar mobil için çok mu büyük?": başlık 390 piksellik ekranda 55 pikseldi |
| Menü doğrudan kategori düğmeleriyle başlar | "Menü boşu boşuna 1 row'u tek başına kaplıyor" |
| Üst çubuk ve alt bilgi tek aile, alt bilgide küçük yazı | "Navbar'ın footer ile yakından uzaktan alakası yok", alt bilgide büyük yazı |
| Bildiğimiz alt bilgi: iki kenara yaslı, siteyi yapan düz yazıyla ve açıkça | İçeriği "ekranın ortasında", "sağda solda boşluklar"; "Site yapımı" gibi kapalı söz; geliştirenin kutulu, işaretli rozeti: "abartma" |
| Telefon odaklı: "mobil öncelikli olmak zorunda" | Altı çizili düz bağlantılar, genişliğe dağılmış satırlar: "CSS'in icadından önce kalmış gibi" |
| Kısa sayfa | "Çok fazla kaydırıyorum, site bitmiyor", içecekler bölümü |
| Geniş ekranda her bölüm tek ekrana sığar | "Menü ekrana sığmıyor", sola sıkışmış içerik ve boş krem alan |
| Net fotoğraf | "Piksel piksel" |
| Doğal metin, Astra (Codex) yazar | Yapay zekâ kokan metin |
| Yayına hazır, gerçek bir lokantanın sitesi | "Demo gibi" duran sayfa, sitede fiyat, kemer biçiminde kesilmiş fotoğraf |
| Açılışta fotoğrafla uyumlu renk: "samimi sempatik doğal hissetmeliyim" | Koyu yeşil zemin: "insanın ruhunu daraltıyor" |
| Fotoğraf sahnenin kendisi. Geniş ekranda yazı solda, fotoğrafın üstünde: "webde sorun yok" | Düz krem zeminin yanında keskin kenarlı fotoğraf: "sadece png koymuşsun gibi duruyor" |
| Telefonda düğmeler fotoğrafın altında: "menüye bak ve yol tarifi resmin altında olur" | Açılışta görünen kategori düğmeleri: "herodayız hala aşağı geçmedik". "şuan herşey yukarı tıkışmış durumda" |
| Telefonda da arkada kendi dükkânı, binaya yakın kadraj: "o taştan duvar, kapısı, tabelası okey" | Telefonda başka bir ev ve gökyüzü: "mobilde niye başka mekan var arkada", "webi başka mobili başka yapmışsın" |
| Telefonda da açılış tek parça fotoğraf, yazı üstünde: "webde hero tek parça aşırı iyi duruyor ... mobilde de hero tek parça olamaz mı? yazıları da okunabilir bir şekilde ayarlatsan" | Fotoğrafın bitip krem sayfanın başlaması: "mobilde hero bitiyor beyaz bölüm geliyor, görüntüsü çok tatsız". Ondan önce düz krem iki bandın arasında kenardan kenara fotoğraf: "dümdüz png koyup geçmişsin gibi". Sonra masanın kısa kalın bir ayakla taş zeminde bitmesi: "masanın ayağı aşırı derecede bok gibi olmuş" |
| Modern duran kategori düğmeleri | Ayrı ayrı küçük resimli kutular: "bu butonlar sanki 2005 yılında css icadından öndeymiş gibi duruyor hiç modern değil" |
| "sanki gerçekten 4 kişilik bir aile gelmiş de kahvaltı yapıyor gibi ... bir senaryo kur oraya" | Izgara gibi dizilen sofra: "kahvaltılıklar masaya çok simetrik yerleştirilmiş hiç doğal değil" |
| Galeri de tasarımın parçası: "bir de Bahçemiz kısmı yani galeri kısmını da düzenle" | |
| Binaya yakın telefon kadrajı: "binaya yakın çek ki binanın tabelasının üstü gözükmesin" | |
| "mobile first" | |
| Açılış ile menü arasında ayrı bir Hakkımızda: "hero ve menü arasına hakkımda kısmı tasarlayın", "demo olmasın tamamen bitmiş halde ver" | Hakkımızda'nın sayfanın sonundaki sahnede bir cümle olarak kalması: "şuan en büyük sorun şu Hakkımda kısmı yok" |
| Doğal duran fotoğraf | Telefon fotoğrafına sonradan yapıştırılan tabela: "çok yapmacık duruyor", "direkt buglu gözüküyor" |
| Lokantaya uyan yeni bir işaret: "sıfırdan yeni bir şey düşün" | Çay bardağı: "favicon bok gibi". Kendi önerdiği çatal çizildi, o da olmadı: "çatal logosu harbi bok gibi oldu" |

## Sevilecek tek şey

İşletmenin kendi sözünden: misafir ikramı görmeden kalkamaz.

- **Açılış:** Misafir elinde araba anahtarı, tam kalkarken önüne yeni çay konur. "Bir çay daha koyayım mı?"
- **Menü:** İşletmenin kendi tabakları tek masada. Çay da kahve de sofrada.
- **Ortada:** Bahçe fotoğrafları arasında masadaki gerçek çay, fındık ve pembe tavşan kıracak.
- **Hakkımızda:** Aynı söz ev sahibinin ağzından: "Kapımızdan giren müşteri değil, misafirdir." Cavit Bey, ikramını görmeden kimseyi kaldırmaz.
- **Kapanış:** Aynı masa, ikindi. Boş bardaklar, fındık kabukları, aynı kıracak, unutulmuş anahtar. "Hani biz kalkıyorduk?"

İki cümle birlikte yazıldı, biri değişirse öteki de değişir. İki sahne de taş evin önünde geçer. Her boyda arkada evin kendi tabelası durur, yoksa herhangi bir lokanta olur. Telefon ve tablet aynı fotoğrafın yakın kadrajını gösterir.

## Sayfanın sırası

1. **Açılış.** Başlığın altındaki Türkçe cümleyi Asil yazdı, noktasına kadar onun, değiştirilmez. 900 piksel ve üstünde tek fotoğraf üst çubuğun altını kaplar, yazı solda evin güneşli bahçesinin üstünde durur. Telefonda ve dik tablette de tek fotoğraf ekranın en üstünden en altına iner; başlık, cümle ve iki düğme masanın bize uzanan güneşli ahşabında durur, arkalarında sayfa, kutu, gölge ya da geçiş yoktur. Ahşap açık, yazı ceviz, "Yol tarifi" dolu krem. Yan tutulan telefonda krem bir sayfa solda, fotoğraf sağa ve alta kenara kadar, çubuk dolu. İki düğme hep ilk ekrandadır, numara telefonda burada yazmaz. Telefonda ve dik tablette açılış en az tam bir ekrandır: kategori düğmeleri ilk ekranda görünmez. 688 pikselden sonra numara açılışta da yazar.
2. **Hakkımızda.** Açılış gibi tek fotoğraf, yazı üstünde: geniş ekranda sağda evin önü (kapı, kilimli masa, değirmen taşı), solda aynı avlunun sakin, güneşli yanı; telefonda ve tablette ev üstte, yazı altındaki taş avluda. Ev sahibinin cümlesi üç satır, sonuncusu ("misafirdir.") koyu bakır. Geniş ekranda boyu ekranın üçte ikisi (`.about`), telefonda bir ekrandan kısa. İki fotoğraflı, krem zeminli ilk hâli olmadı: "çok uzun olmuş ya ekrana sığmıyor", "2 tane görseli yerine 1 tanesini seç", "arkaplanı bembeyaz yapmak yerine sağda dükkan solda onun parçası gibi tek 1 image".
3. **Menü.** Başlıksız, üç kategori düğmesiyle (Kahvaltı, Ana yemekler, Çorbalar; "atıştırmalıkları çıkart 3 buton olsun", 27 Aralık) başlar, masa yerinde değişir. Düğmeler tek parça bir seçicidir: ortak açık yatak, seçilenin altında kayan koyu parça, küçük resim yok. Üçü telefonda da tek sırada, uçları yuvarlak, en uzun ad tek satırda. Kahvaltı, dört kişilik bir ailenin kurulu sofrasıdır (aşağıda). "Menü" başlığını yalnız ekran okuyucu okur. Yemeğin yanında ne geldiği sofranın altında yazar, kahvaltıda not yok. Telefonda masa kenardan kenara, 600 pikselden sonra köşeleri yuvarlak.
4. **Bahçemiz.** Beş gerçek fotoğraf, üstlerinde yazı yok: avlu, taş yol, kahvaltı masası, çay ve fındık, taş evin tabelalı kapısı. Telefonda yana kaydırılan tek sıra, altında beşinin küçük resimleri (ok yok): dokunulan gelir, ekrandaki çerçevelidir. 600 pikselden sonra kaydırma yok, avlu üstte boydan boya, altında dördü. 900 ve üstünde avlu solda büyük, yanında dördü, hepsi bir arada.
5. **Kapanış** (`Closing.tsx`, üst çubukta adı yok). Açılıştaki masanın sonu, aynı düzende: "Hani biz kalkıyorduk?", dolu düğme "Yol tarifi al" ve Google puanı. Telefonda ve tablette burada üç sayfa üst üste durur: üst köşeleri yuvarlak fotoğraf, krem yazı sayfası, ceviz alt bilgi. 900-1279 pikselde İngilizce ve Rusçada puan düğmenin altına iner. 1280 pikselden sonra sahne alt bilginin payı kadar kısalır, Asil'in penceresinde ikisi birlikte tam bir ekran eder.
6. **Alt bilgi.** Kendi buğday zemini var, sayfadan bir ton koyu. Üst çubukla aynı kenarlara yaslanır. Solda marka, altında "Yine bekleriz." ve numara (her boyda yazar). Yanında üç sütun: bölümler, diller, hesaplar. Instagram, Facebook ve E-posta ikon ve adıyla yazılır, daire yok. En altta solda telif ve üretim notu, sağda "Asilturkmen tarafından geliştirilmiştir". 688 pikselin altında marka ve numara üstte tam satır, üç sütun altında, geliştiren çizginin hemen altında. On gerçek lokanta sitesinin alt bilgisine bakılarak yapıldı.

**Uzunluk sınırı:** 390×664 telefonda sayfa en çok 7,5 ekran, `npm run smoke` ölçer. 26 Aralık'ta Türkçesi 5,6 ekrandı, ilk hâli 13'tü. Masa listeden uzun ama istenen oydu. Yeni bir şey eklenecekse var olan bir bölümün içine girer ya da bir şey çıkar.

Bölüm başlığı herkesin bildiği addır, ev sahibinin sesi altındaki tek cümlededir.

## Fotoğraflar

| Dosya (`src/assets`) | Ne |
|---|---|
| `avlu`, `yol`, `hakkımızda.jpeg` (sitede `kahvalti`), `findik`, `ev` | Gerçek, bahçedeki beş fotoğraf. Kaynak değişmez: kadraj `scripts/optimize-images.mjs` içinde (`VENUE`, geniş ve telefon ayrı), ışık ve renk `scripts/grade-venue.mjs` ile aynı günün havasına getirilir, hiçbir şey eklenmez ya da silinmez |
| `hakkimizda-genis`, `hakkimizda-dik` | Evin önü gerçek (`slide2`, renkleri sakinleştirildi, soldaki misafir kadraj dışında). Yazının durduğu boş avlu üretildi, alt bilgide yazıyor |
| `slide2`, `tabela` | Gerçek, sitede yok. `tabela`daki araç plakası okunmaz hâle getirildi |
| `masalar` | Gerçek, sitede yok |
| `findik` | Gerçek. Yalnız iki plastik su bardağı, bir sandalye ve arkadaki araba silindi |
| `*.webp`, 29 tabak | Gerçek. İşletmenin ve misafirlerin fotoğraflarından tek tek kesildi, çevreleri saydam, gölgeleri içinde |
| `masa`, `masa-telefon` | Üretildi. Tabakların altındaki boş ahşap masa |
| `tabak`, `tabak-dolu`, `tabak-dolu-2`, `catal`, `bicak`, `pecete`, `cay-yarim`, `recel-sol`, `recel-orta`, `recel-sag` | Kurulu sofranın eşyaları: kişilerin tabakları, çatal, bıçak, peçete, yarım çay, üç reçel. Reçelin adı ortadakinin altında yazar, ötekilerin adı yoktur |
| `acilis`, `kapanis`, `-telefon` olanları ve `acilis-yan` | Üretildi, 27 Aralık'ta gün ışığında yeniden. Kişiler gerçek değil, ışığa uysunlar diye aydınlatıldı. Bahçe ve kişilerin dış çizgileri üretildi. Ev ve tabela gerçek fotoğraftan. `acilis-yan` (yan tutulan telefon) ve `kapanis-telefon` geniş fotoğrafın sağından kesildi, tek piksel değişmeden; yalnız en alttaki 222 piksel (masanın ve zeminin devamı) eklendi. `acilis-telefon` (dik telefon ve tablet) aynı kadrajın aşağı doğru sürdürülmüş hâli: masa bize doğru uzanır ve kadrajın altından çıkar, kilimin ucu ve önündeki boş ahşap üretildi (Astra). Masayı ayağıyla taş zeminde bitirmek denendi, Asil beğenmedi: masanın ayağı ve ön kenarı görünmesin. Kapanışta dört boş, iki dolu bardak var: fazlası dizilmiş gibi duruyordu |

Neyin üretildiği alt bilgide açıkça yazar (`footer.note`). Menünün altındaki ikinci cümleyi Asil kaldırttı.

**Tabaklarda yapılanlar.** Yemeğin kendisine dokunulmadı. Hepsi aynı beyaza ve aynı ışığa getirildi, bazıları döndürüldü. Kadraj dışında kalan ya da güneşte kaybolan tabak kenarı köfte, ızgara tavuk ve menemende tamamlandı. Köfte tabağından bir çatal, kahvenin tabağından damla ve yaprak, kayısı reçelinin köşesinden maşa ucu, hellimin kenarından komşu tabak silindi. Mercimek çorbasının ve acı sosun kaşık sapı uzatıldı, çorbaların alt tabağı bırakıldı.

**Yeni tabak koymak.** Aynı adla, saydam çevreli WebP olarak `src/assets` içine koyup `npm run images` çalıştırın. Büyük tabaklarda uzun kenar 1000, küçüklerde 550 piksel yeter. Yeni bir yemek üç dildeki listeye `['dosya', 'ad']` diye eklenir, kahvaltıdaysa `src/config/sofra.ts` içindeki `DISHES`'e de aynı adla yeri yazılır: telefon, tablet, geniş ekran için ayrı ayrı `[ortası soldan %, ortası yukarıdan %, eni, dönüşü]`.

**Kurulu sofra.** Dört kişilik bir aile, tepeden. Telefonda ikisi solda ikisi sağda, tablette her kenarda biri, geniş ekranda ikisi yukarıda ikisi aşağıda oturur. Kişilerin tabakları kenarda yarım kalır; adı yazan yemek kesilmez ve örtülmez, ad hiçbir eşyaya ve başka ada değmez. Adı olmayan eşyalar `sofra.ts` içindeki `PROPS`'tadır. Yeri değiştirince 320-430, 600-768 ve 1100-1920 genişlikte üç dilde bakın; en sıkışık yerler dar tablet (600-736, adlar iki üç satıra iner) ve alçak geniş penceredir.

**Netlik.** Fotoğraf düz ekranda kendi boyundan büyük gösterilmez, `npm run smoke` 1,1 kattan fazlasını hata sayar. Kaynak en az şu kadar geniş olsun: ekranı kaplayanlar 3200, bahçe 2000 piksel.

- Codex en çok 1816 piksel veriyor. Sahneler büyütülürken kayıpsız PNG'den dört kat büyütülüp iki kata indirildi: 4xNomosWebPhoto_RealPLKSR modeli (Philip Hofmann, CC BY 4.0), önce 0,6 piksel yumuşatma. JPG'den ya da yumuşatmadan büyütünce kenarlarda hale çıkıyor. Bugünkü boylar: `acilis` 3632×1732, `kapanis` 4592×1732, `acilis-yan` ve `kapanis-telefon` 1600×1400, `acilis-telefon` 1600×3400.
- Büyütme küçük kesilmiş fotoğrafı kurtarmıyor. Tabaklar bu yüzden özgün fotoğrafın tam boyundan kesildi.
- `sizes` içindeki sınırlar da CSS'teki gibi `em` ile yazılır. Bir düzende yeri olmayan eşyanın (peçete) `sizes`'ı `0vw` olmaz, CSS'le gizlenir. `px` yazılınca yazıyı büyüten okuyucu yanlış dosyayı alıyordu (2,6 kat büyütme).
- Telefon kendi dosyasını indirir (`-telefon`): bahçe kutunun oranında kesilir, masa dikeydir (600'ün altı). Sahnelerin yakın kadrajı tablette de kullanılır (900'ün altı).
- AVIF kalitesi düz ekranın aldığı boylarda 64, yalnız yoğun ekranların aldığı büyük boylarda 50. Kalite 55 iken saç ve kumaş düz ekranda siliniyordu. Masa yalnız zemin olduğu için 52, telefonda 40. Sahnelerin yakın kadrajı 960 piksele kadar 64, üstünde 58. Uzun açılış fotoğrafı 640'a kadar 64, 1120'ye kadar 56, üstünde 46: 395 piksellik telefon iki kat yoğunlukta 170, üç katta 205 KB indirir: ahşabın damarı ağır, eski kısa fotoğraf 110 ve 152 KB'ydi.

## Marka

- **İşaret:** İki kulplu bakır sahanda yumurta, menüdeki sahanın sadesi. Üç düz renk: bakır `#b0532a`, ak `#fff7e8`, sarı `#eda02b`. Yanında işletmenin adı, kapıdaki gerçek ahşap tabelanın harfleriyle iki satır. İkisi de `src/components/icons.tsx` içinde. Çay bardağı ve çatal elendi. İyi çizilmiş bir çatal sürümü yedekte, projede değil.
- **Favicon:** Aynı sahan. Sekme `favicon.ico` kullanır, 16 pikselin ayrı ve sade bir çizimi var. 16, 32 ve 48'lik çizimler `scripts/generate-icons.mjs` içinde. Ana ekran ikonlarını `npm run icons` `public/favicon.svg`'den üretir. Bu dosyalarda bakır `#b8582c`.
- **Yazı:** Başlıklar ve yemek adları Vollkorn, kalan metinler Onest. İkisi de Türkçe ve Kiril harflerini taşıyor, dosyalar siteyle birlikte geliyor.
- **Renk:** Sıcak palet, gün ışığındaki açılış fotoğrafından. Koyu zemin yok. Sahneler, üst çubuk ve telefon menüsü `#fcf2e4`, sayfanın kalanı `#fdf8ef`, alt bilgi buğday `#e9d1ae`. Yazı ve seçili kategori ceviz `#35221a`, ikincil yazı `#6b5546` (alt bilgide `#5c4433`). Telefonda tarayıcının kendi şeridi (`theme-color`) ceviz: koyu saçağın üstünde krem durmasın. Kategori kutusu `#f3e5ce`, yıldızlar `#d98a1e`. Menüdeki ahşap fotoğraftır, zemin sayılmaz. `public/404.html`, `public/site.webmanifest` ve `vite.config.ts` içindeki renkler elle yazılı.
- **Düğmeler:** Her görünümde en çok bir dolu düğme. Dolu olan koyu ceviz üstüne krem yazı, ikincisi ince çerçeveli (geniş sahnede fotoğrafın üstünde yarı saydam açık dolgulu). Kırmızı düğme yok.
- **Çerçeve:** Üst çubuk sabit. Sayfanın başında açılış fotoğrafının parçasıdır: zemini, gölgesi, pusu yok, yazı doğrudan fotoğrafın üstünde. Koyu saçağın üstünde yazı krem; 900 piksel ve üstünde soldaki aydınlık bahçenin üstünde duran marka ceviz. Kaydırınca çubuk kendi dolu krem zeminine geçer ve bugünkü koyu yazısına döner (`src/hooks/useAtTop.ts`). Asil'in isteği: "navbar heronun parçası gibi olsa kaydırınca ayrışsa", dolu şerit için de "bir anda beyaz olması pek sarmadı". Yan tutulan telefonda çubuk hep dolu. Kod çalışmazsa çubuk sayfayla birlikte kayar, yazıya binmez (`.header-still`). Üst çubuk, telefon menüsü ve alt bilgi aynı parçalardan kurulur (`src/components/Frame.tsx`): aynı marka, aynı üç bağlantı, aynı kenarlar. Alt bilginin zemini bir ton koyu. Bulunulan bölümün ve seçili dilin altında ince bir çizgi durur. Birini değiştiren üçünü de değiştirir.
- **Ses:** Ev sahibi konuşur, misafire "siz" der. Numara Türkçede 0 ile, öteki dillerde +90 ile yazılır.

## Ölçüler

- Metin en az 17 piksel. İstisnalar: kategori düğmeleri, masadaki adlar (telefonda 16), üst çubuktaki rezervasyon (16), bilerek küçük tutulan alt bilgi (15, geliştiren 16, en alt satır 13).
- **Telefonda yazı bir boy küçük.** 390×844 telefonda açılış başlığı 44, "Hani biz kalkıyorduk?" 40, "Bahçemiz" 30, metin ve düğmeler 17. Açılış başlığı ekran kısaldıkça küçülür. Tablette sahne başlıkları en çok 62 piksel. 600 pikselden sonra asıl boylar gelir (`style.css`, 37.5em). Metin daha da küçülmez, okuyan elli yaş dolayında.
- Düğme telefonda 52, sonrasında 56 piksel yüksek. Kategori seçicisi telefonda iki satır, 48'er piksel; tablette tek satır; 1100 ve üstünde içeriği kadar geniş, masanın ortasında, 56 piksel. Üst çubuk 56 piksel ve hep görünür, içindeki rezervasyon düğmesi 36 ama dokunma alanı 44 piksel. Köşe yarıçapı düğmelerde 12, fotoğraflarda 18.
- **1100 piksel ve üstünde her bölüm, üst çubuğun altındaki tek ekrana sığar.** Masanın ve bahçenin boyu pencerenin yüksekliğinden hesaplanır (`--table`, `--all`). Masa her kategoride aynı boydadır, seçim değişince hiçbir şey yerinden oynamaz. Tabaklar kendi sütunu kadar büyür, masa daha yüksekse ortada durur. Pencere 600 pikselden alçaksa masa daha fazla küçülmez, sayfa biraz kayar: tabaklar seçilmez oluyordu.
- **Sınırlar `em` ile yazılır, `px` ile değil.** Ziyaretçilerin bir kısmı tarayıcıda yazıyı büyütmüş olur, o zaman dar ekranın düzeni gelir ve menü düğmesi ekranda kalır. Bu sayfadaki sayılar varsayılan 16 piksellik yazı içindir. Tek satırda kalması gereken yazılar (numara, sahne başlıkları, masadaki adlar) ayrıca ekranın eniyle sınırlıdır, 24 piksellik yazıda bile kesilmez.
- **Sahnelerin yüksekliği.** 900 piksel ve üstünde açılış `min(100svh, 51vw)` eksi üst çubuk, en az 28rem. Kapanış bundan 11,6rem kısa (1280'den sonra 11,35rem), en az 24rem. Geniş ekranda fotoğrafı alt bilgiden cetvelle kesilmiş gibi ayırmıyoruz: fotoğraf net kalır, yalnız en alttaki 3rem'lik şerit alt bilginin rengine erir. Bu şerit alt bilginin kısaltılan üst boşluğunun yerini tutar. Asil önce sert geçişi, sonra fotoğrafın içine doğru uzun yumuşatmayı beğenmedi ("resim net kalsın aşağı doğru yumuşat"). Fotoğraf sağ üstten tutulur, pencereye göre alttan ve soldan kesilir: kişiler, tabela ve çay görünür kalır. Açılış fotoğrafı ekranın en üstünden başlar ve üstten kesilmez: tabela çubuğun yazısının altında kalır, yansıma yok. Sonda alt bilginin kesiği bardakların ağzından geçmesin diye fotoğraf tabelanın elverdiği kadar yukarı alınır (`--lift`, 600 pikselden alçak pencerede alınmaz). Başlık boyu hem enle hem yükseklikle sınırlı, altındaki cümle açılışta 29,5vw geçmez.
- **Telefonda ve dik tablette açılış:** Tek fotoğraf açılışın dört kenarına varır (`acilis-telefon`). `--photo` çizildiği endir (100-132vw), adamın elindeki anahtardan kadının saçına kadar görünür; ekran kısaldıkça küçülür ki kilimin altında yazıya yer kalsın. `--floor` kilimin altında, masanın sol kenarının yazının hizasından çıktığı yerdir; yazı onun altında ortalanır, yalnız boş ahşaba gelir, kilime ve masanın kenarına hiçbir boyda değmez. 680 pikselden alçak telefonda ve tablette başlık tek satırdır, tablette numara düğmelerin satırında sağda durur. Üstte çubuğun arkasında kalan yer, sahnenin kendi saçağının aynasıdır, `scripts/optimize-images.mjs` dosyaya ekler. Yazıyı büyüten okuyucuda açılış fotoğraftan uzun olunca masa kendi aynasıyla sürer.
- **900'ün altında kapanış ve yan tutulan telefon:** Yazının dolu sayfası (`.scene-text`) fotoğrafın üstüne `--sheet` kadar biner, fotoğrafın üstünde yazı yok. Kapanış fotoğrafı eninin en az %70,5'i kadar görünür, bardaklar ve kıracak açıkta kalır. Tabela, iki yüz, çay, anahtar ve kıracağın ne kadrajın dışında ne sayfanın altında kaldığını, açılışta yazının kilime ve masanın kenarına binmediğini ve arkasındaki gerçek piksellerle kontrastını `npm run smoke` ölçer.
- **Sınırlar.** Sahne düzeni 900'de (`56.25em`), bölümlerin üst çubuğa çıkması 1100'de (`68.75em`) değişir. Tek `px` sınırı 600, hem `src/style.css` hem `src/config/media.ts` içinde durur.
- **Kategori düğmelerinin dördü de telefonda görünür,** ikişer ikişer eşit kutuda. Yana kaydırılan çubukta son ikisi gizli kalıyordu.
- **Telefonda yana kayan tek yer bahçe.**
- **Telefondaki menü düğmesi bir bağlantıdır,** düğme yapılmasın. Kod gelince menüyü açar. Kod gelmemişse ya da telefon çok eskiyse alt bilgideki aynı bölümlere ve dillere götürür. Sayfanın geri kalanı da kodsuz çalışır: kategoriler, arama, yol tarifi.
- **Tabak kesilmez, büyüğü büyük durur.** Kahvaltıda sahan, ekmek sepeti ve börek öne çıkar. Ad tabağının altında, ortada, en çok iki satır (dar tablette Rusça reçel üç). Uzun adlar (Rusça) bu yüzden kısa tutuldu.
- **Fare kategori düğmesinin üstüne gelince fotoğrafları inmeye başlar** (yalnız CSS). Tıklayınca boş masa görünmesin diye. Telefonda böyle bir ön yükleme yok, kimse açmadığı yemeği indirmez.

`npm run smoke` yayınlanacak sayfayı üç dilde, çeşitli ekran boylarında ve büyütülmüş yazıyla gerçek tarayıcıda ölçer: taşma, büyütülen fotoğraf, masadaki adlar, menü kategorileri, erişilebilirlik ve sayfa uzunluğu bunlardan. Tam liste dosyanın başında.

## Bilinen ve kabul edilen sınırlar

- 1100 piksellik pencerede açılışın altında kategori düğmeleri görünür.
- 899×700 gibi alçak ve dar masaüstü penceresinde, bir de 1100×700 pencerede tarayıcı yazısı 20 pikselken, ilk ekranda yalnız sahne görünür: başlık yaklaşık 190-390, düğmeler 370-610 piksel aşağıda. Dik tablette ve telefonda böyle değil.
- 375×553 ve 320×568 telefonda sahne yazıyla birlikte ekrana sığmıyor: açılış ekrandan sırayla 57 ve en çok 12 piksel uzun. İlkinde düğmeler 40 piksel aşağı taşar, ikincisinde ilk ekrana sığar.
- Kısa telefonda (360×640) Rusça kapanışta Google puanı ilk ekrana sığmaz, yol tarifi düğmesi sığar.
- Telefonda tarayıcı yazısı 24 piksel yapılınca açılış düğmeleri ilk ekranın altına iner.
- 640×360 ve 667×375 gibi alçak yan telefonda kapanıştaki puanın altı 20-32 piksel ekran dışında, biraz kaydırınca görünür.
- Gerçek bir telefonda henüz bakılmadı.

## Bilerek konmayanlar

Fiyat, içecek listesi, yol süreleri, kuruluş yılı (2018 mi 2017 mi kesin değil), büyütülen galeri, kendiliğinden kayan görseller.

## Bayatlayabilecek bilgiler

- Google puanı ve yorum sayısı (`review`, üç dilde): 26 Aralık 2026'da 4,9 ve 463.

## İşletmeye sorulacaklar

- Kahvaltı kaça kadar veriliyor? Sitede yazmıyor, uzaktan gelen için en önemli bilgi.
- Omletin fotoğrafı bir misafirin yuvarlak sahandaki yumurtası. Menüdeki omlet bu mu, değilse fotoğrafı çekilebilir mi?
- Tabakların çoğu misafirlerin Google Haritalar'a koyduğu fotoğraflardan. Fotoğraf çekene aittir: izin istenecek mi, yoksa zamanla işletmenin kendi çekimleriyle mi değişecek?
- Kuruluş yılı 2018 mi, 2017 mi? Google'ın okuduğu gizli veride 2018 yazıyor.
- Aynı numarada WhatsApp var mı, kart geçiyor mu?

## 27 Aralık gecesi: yemek görselleri, alt bilgi ve üst çubuk

- **Yemek görselleri.** Asil telefon fotoğraflarından kesilen tabakları beğenmedi ("yemekler shitpost gibi duruyor") ve her yemeğin kendi gerçek fotoğrafı referans verilerek yapay zekâyla yeniden hazırlanmasını istedi: "pikseli pikseline aynı olmasına gerek yok, herodaki çay olması gerektiği gibi; internetteki AI slop yemeklerden olmasın ama şu anki gibi shitpost gibi de durmasın". Kural: aynı yemek, aynı kap, aynı porsiyon; hiçbir şey eklenmez. 29 tabağı Astra üretti. Hepsi masayla aynı kameradan, tepeden; ışık sol üstten. Eskisinin kötü durmasının asıl sebebi buydu: masa tepeden, tabaklar yandan çekilmişti. Maşa, kaşıklar ve spatula çıkarıldı. Çay ve kahve tanınsın diye hafif açılı.
- **Gölge.** Tabaklar gölgesiz gelir; gölgeyi `src/style.css` verir (`.plates picture`, iki `drop-shadow`), hepsine aynı yönden. Gölge çerçevededir: dönen yalnız fotoğraf, ışık yön değiştirmez.
- **Yeni tabak eklemek.** Gerçek fotoğrafı referans ver, tepeden ve saydam zeminli üret, `src/assets/<ad>.webp` olarak koy, `npm run images` çalıştır. Referanssız yemek uydurulmaz.
- **Alt bilgideki cümle.** "Yemek fotoğrafları gerçek" artık doğru değil; üç dilde "yemek görselleri kendi tabaklarımızın fotoğraflarından yapay zekâyla hazırlandı" yazıyor.
- **Bulanık geçiş yok.** Asil fotoğrafın alt bilgiye ve üst çubuğa eriyerek geçmesini sevmedi ("bu hafif bulanık genişten nefret ediyorum"). Alt bilgi artık üst köşeleri yuvarlak bir sayfa gibi fotoğrafın üstüne oturur (`--sheet`). Üst çubuğun sayfanın başında zemini yok, kaydırınca dolu zemini belirir. İkisinde de bulanıklık yok.
- **Geniş açılış fotoğrafı.** `acilis-genis` sitede görünen sürüm, `acilis` onun kaynağı (link önizlemesi hâlâ ondan). Yalnız en üstteki 290 piksel farklı: markanın arkasındaki yapraklar bahçenin hemen altındaki ışığıyla, saçaktaki birkaç yaprak ve ışık lekesi yanındaki ahşapla kapatıldı. Yapay zekâyla bir şey üretilmedi.
- **Alt bilginin rengi.** Buğday tonu gitti ("renk bok gibi"); Asil masayla uyumlu bir renk istedi. Zemin koyu ceviz `#432e22`, yazı krem. Düğmelerle ve menünün ahşabıyla aynı aile.
