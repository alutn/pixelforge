# PixelForge

Tarayıcıda görsel dönüştürme ve toplu çıktı hazırlama aracı.

[![Browser tests](https://github.com/jeepo03/pixelforge/actions/workflows/tests.yml/badge.svg)](https://github.com/jeepo03/pixelforge/actions/workflows/tests.yml)

[Canlı demo](https://jeepo03.github.io/pixelforge/) · [Tanıtım videosu](./demo/tanitim.mp4) · [English](#english)

![PixelForge arayüzü](./screenshots/preview.png)

## Kullanım

1. Dosya Seç ile bir veya daha fazla görsel ekleyin.
2. Hedef formatı, kaliteyi ve ölçeği seçin.
3. Tümünü Dönüştür düğmesine basın. Tekil çıktıyı veya ZIP dosyasını indirin.

### Örnek senaryo

Bir PNG ekleyip hedef formatı JPEG seçerek dönüştürün. Sonuç kartındaki İndir düğmesini kullanın.

### Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açın. Yerel sunucu için Node.js 22 ile aşağıdaki komutları kullanabilirsiniz.

```bash
npm ci
npm start
```

Ardından `http://127.0.0.1:4173` adresini açın. Bazı harici kütüphaneler için internet bağlantısı gerekebilir.

### Testler

```bash
npx playwright install chromium
npm test
```

Test kapsamı PNG → JPEG dönüşümü ve indirilen dosyanın biçimi; çoklu dosya kuyruğunun temizlenmesi. Testler Chromium üzerinde çalışır. Mevcut Chrome kurulumu için isteğe bağlı `CHROME_PATH` ortam değişkenini kullanabilirsiniz. GitHub Actions testleri her push ve pull request sırasında çalıştırır.

### Değişiklik geçmişi

[CHANGELOG.md](./CHANGELOG.md)

## English

A browser-based image conversion and batch export tool. Open `index.html` in a browser, or run `npm ci` followed by `npm start` and visit `http://127.0.0.1:4173`. Some external libraries may require an internet connection.

Install Chromium with `npx playwright install chromium` and run `npm test` for the browser tests. The repository includes a silent [demo video](./demo/tanitim.mp4) and [changelog](./CHANGELOG.md).
