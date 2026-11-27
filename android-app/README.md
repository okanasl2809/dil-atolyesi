# Dil Atölyesi — Android (Google Play) paketi

- Uygulama kimliği: `io.github.okanasl2809.dilatolyesi` (Play'de **asla değiştirilemez**).
- İçerik uzaktan yüklenir: `https://okanasl2809.github.io/dil-atolyesi/`. Web'e yapılan her yayın uygulamaya anında gelir; yeni paket yalnızca yerel (native) değişikliklerde gerekir.
- Çevrimdışı ilk açılışta `www/offline.html` gösterilir; bir kez açıldıktan sonra service worker sayesinde internetsiz çalışır.
- Bildirim: `@capacitor/local-notifications` (günlük hatırlatıcı, telefonun kendi zamanlayıcısıyla).
- Derleme: `.github/workflows/android.yml` (GitHub Actions) imzasız `.aab` üretir ve `android-build` dalına koyar. İmza, yükleme anahtarıyla (upload key) yerelde atılır; anahtar depoda **tutulmaz**.
- Sürüm: `versionCode` iş akışında tarih-saatten üretilir (her derleme bir öncekinden büyük).
