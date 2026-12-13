# Yayla Yemek Evi

Pamuklu Köyü’ndeki aile restoranının mobil öncelikli sitesi. Türkçe, İngilizce ve Rusça sürümler sırasıyla `/`, `/en/` ve `/ru/` adreslerinde açılır.

![Masaüstü görünümü](.github/astra-1440.jpg)

[Mobil görünüm](.github/astra-390.jpg)

## Geliştirme

Node.js 24 ve npm ile test edildi. İlk çalıştırmada fotoğraflar AVIF ve WebP olarak hazırlanır. Üretim çıktısı `dist/` dizinine yazılır.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm run preview
```

Önizleme açıkken ikinci terminalde `npm run smoke` çalıştırın. Testler Edge ve `http://localhost:4173` kullanır. Başka bir Chromium tarayıcısı için `CHROME_PATH`, farklı bir önizleme adresi için `SMOKE_URL` tanımlayabilirsiniz. Puppeteer üç dilde on iki pencere boyutunu ve menünün beş kategorisini dener. Telefon görünümünde dokunma ve kaydırma hareketleri de sınanır. Axe Core 390 ve 1440 piksel genişlikte ek erişilebilirlik kontrolleri yapar.

## İçeriği güncelleme

- İşletme, iletişim, sosyal hesaplar ve haftalık saatler `src/config/site.ts` içinde tutulur. Açık ve kapalı durumu Kıbrıs saatine göre hesaplanır. Salı–pazar düzeni değişirse iletişim bölümündeki gruplamayı ve üç dildeki gün etiketlerini de güncelleyin.
- Yemekler, hikâye, misafir yorumlarından alıntılar ve görsel açıklamaları `src/i18n/` altındadır. Önce Türkçe sözlüğü, ardından İngilizce ve Rusça karşılıklarını güncelleyin.
- Telefonla rezervasyon alınır. Arama düğmesi cihazın telefon uygulamasını açar. Harita yalnızca ziyaretçi istediğinde yüklenir.
- Görsellerin kaynakları `src/assets/` altındadır. Fotoğrafları değiştirdikten sonra `npm run images` çalıştırın. Açılıştaki temsili kahvaltı ve manzara için [görsel üretim notlarına](.github/astra-gorseller.md) bakın. Galeri işletmenin proje arşivindeki fotoğrafları kullanır.

## Bilgi kaynakları

İletişim, saatler, kuruluş yılı ve misafir yorumları için [işletmenin sitesi](https://www.yaylayemekevi.com/) temel alındı. [Restaurant Guru](https://tr.restaurantguru.com/Karadeniz-Butik-Restoran-Pamuklu) ve [KKTC Firmam](https://kktcfirmam.com/firma/yayla-yemek-evi) kayıtları ile karşılaştırıldı. Yemekler işletmenin paylaştığı menüden aktarılır. Web sitesinde fiyat yayımlanmaz.
