# Yayla Yemek Evi

<img src=".github/hero-preview.jpg" alt="Yayla Yemek Evi açılış ekranı: Bir çay daha koyayım mı?" width="100%" />

Pamuklu Köyü'nde (İskele, Kuzey Kıbrıs) bir köy lokantasının tek sayfalık sitesi: menü, bahçe, yol tarifi, telefon. Türkçe, İngilizce ve Rusça.

Yayında: [yaylayemekevi.com](https://yaylayemekevi.com)

## Çalıştırmak

```
npm install
npm run images     # fotoğraf türevlerini üretir, yalnız değişenleri
npm run dev
```

| Komut | Ne yapar |
|---|---|
| `npm run build` | Görselleri ve ikonları hazırlar, tipleri denetler, `dist/` üretir |
| `npm run preview` | Üretilen siteyi açar |
| `npm run smoke` | Önizleme açıkken üç dili on altı ekran boyutunda ve büyütülmüş yazıyla denetler |
| `npm run lint` | ESLint |

## Neresi nerede

| Değiştirmek istediğiniz | Dosya |
|---|---|
| Telefon, konum, çalışma saatleri | `src/config/site.ts`. Saatler sayfada yazmaz, Google'a giden veride durur, değişirse her dildeki `seo.description` da değişir. 404 sayfasındaki numara `public/404.html` içinde |
| Yazılar, menü, Google puanı | `src/i18n/tr.ts`, `en.ts`, `ru.ts` |
| Fotoğraflar | `src/assets/`, aynı adla değiştirin, sonra `npm run images` |
| Kahvaltı masasında tabakların yeri | `src/style.css`, `.spread` |
| Görünüm | `src/style.css`. Kararların gerekçesi [DESIGN.md](DESIGN.md) |
| Arama motoru etiketleri, site haritası, hazır HTML | `vite.config.ts` |
| Bulunamayan sayfa, sunucu ayarları | `public/404.html`, `public/.htaccess` |

Bahçenin fotoğrafları gerçek. Çay masasındaki iki sahne, menüdeki masa ve “Hakkımızda” fotoğrafının boş tarafı yapay zekâ ile üretildi; yemek görselleri kendi tabaklarımızın fotoğraflarından yapay zekâ ile hazırlandı. Sayfanın altında yazıyor. Yeni fotoğrafın nasıl konacağı [DESIGN.md](DESIGN.md) içinde.

## Yayınlamak

1. `npm run build`, sonra `npm run preview` açıkken `npm run smoke`.
2. `dist/` klasörünün içindekileri sunucudaki site klasörüne yükleyin.
3. Gizli `.htaccess` dosyasını en son yükleyin. Sunucuda eskisi varsa önce karşılaştırın. Site açılmazsa bu dosyanın adını değiştirmek onu geri getirir.
4. `/`, `/en/`, `/ru/`, olmayan bir adres ve `www` ile açılışı deneyin. Sayfa kaynağında e-posta adresi düz yazıyla durmuyorsa Cloudflare'de "Email Address Obfuscation" ayarını kapatın.

React, TypeScript ve Vite ile yazıldı. Yazı tipleri Vollkorn ve Onest (SIL Open Font License).

© Yayla Yemek Evi. Tüm hakları saklıdır.

<p align="center">
  <a href="https://asilturkmen.com"><img src="docs/asilturkmen.svg" height="44" alt="asilturkmen.com"></a>
  &nbsp;
  <a href="https://buymeacoffee.com/turkmenasil"><img src="docs/buy-me-a-coffee.png" height="44" alt="Bana bir kahve ısmarla"></a>
</p>
