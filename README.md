# 📿 Nur Tasbih

**Ruhani Deneyimi Tamamla**

> Tesbih · Namaz Vakitleri · Kuran Radyosu · Rüya Tabiri

---

## ✨ Özellikler

| | Ücretsiz | Premium |
|---|---|---|
| 📿 Dijital Tesbih | ✅ | ✅ |
| 🕌 Namaz Vakitleri + Kıble | ✅ | ✅ |
| 📖 Kuran Radyosu (Alafasy) | ✅ | ✅ |
| 🌙 İslami Rüya Tabiri | ✅ | ✅ |
| 🤖 AI Rüya Yorumu (Claude) | ❌ | ✅ |
| 🎨 Premium Temalar | ❌ | ✅ |
| 🚫 Reklamsız | ❌ | ✅ |
| ☁️ Bulut Senkron | ❌ | ✅ |

## 🛠️ Stack

```
Frontend  → React + Vite + Capacitor (Android)
Backend   → Node.js + Express + SQLite
Ödeme     → Google Play Billing (uygulama içi abonelik)
Reklam    → AdMob banner (varsayılan: test reklamları)
Deploy    → Railway + Vercel
```

## 📁 Proje Yapısı

```
├── src/                  # React frontend
│   ├── components/       # NavBar, Beads, DhikrPicker...
│   ├── pages/            # Home, Tasbih, PrayerTimes...
│   ├── hooks/            # usePrayerTimes, useQibla, useSound...
│   └── utils/            # Temalar
├── public/               # İkonlar, manifest, service worker
├── android/              # Capacitor Android projesi
├── routes/               # Express API rotaları
├── middleware/           # Auth, rate limit, validasyon
└── server.js             # Backend giriş noktası
```

## 🚀 Kurulum

```bash
npm install
cp .env.example .env   # değerleri doldurun

# Backend (port 3001)
npm run dev

# Frontend (port 5173, /api istekleri backend'e proxy'lenir)
npm run dev:client
```

## 📱 Android APK

### Yol 1 — GitHub Actions (önerilen, kurulum gerektirmez)

Her push'ta `🤖 Android APK Build` workflow'u otomatik çalışır ve debug APK üretir:

1. GitHub'da **Actions** sekmesine git
2. En son **🤖 Android APK Build** çalışmasını aç
3. **Artifacts** bölümünden `nur-tasbih-debug-apk` dosyasını indir
4. APK'yı telefonuna atıp kur (bilinmeyen kaynaklara izin ver)

> API adresini değiştirmek için repo **Settings → Secrets and variables → Actions → Variables** altında `VITE_API_URL` tanımla (varsayılan: `https://api.nurtasbih.com`).

### Yol 2 — Yerel derleme (Android Studio)

```bash
# Web build + Android'e senkronla
npm run android:sync

# Android Studio'da aç → Build → Build APK(s)
npm run android:open

# veya komut satırından:
cd android && ./gradlew assembleDebug
# çıktı: android/app/build/outputs/apk/debug/app-debug.apk
```

Gereksinimler: Android Studio (veya Android SDK + JDK 21).

### Play Store için imzalı AAB

İmza yapılandırması hazır. Repo'da şu 4 secret tanımlıysa
(**Settings → Secrets and variables → Actions**) her push'ta APK'nın yanında
imzalı `nur-tasbih-release-aab` artifact'i de üretilir:

| Secret | İçerik |
|---|---|
| `KEYSTORE_BASE64` | Keystore dosyasının base64 hâli (`base64 -w0 upload.keystore`) |
| `KEYSTORE_PASSWORD` | Keystore parolası |
| `KEY_ALIAS` | Anahtar takma adı (ör. `nur-tasbih`) |
| `KEY_PASSWORD` | Anahtar parolası |

Çıkan `.aab` dosyası Play Console → Sürüm → Yeni sürüm ekranına yüklenir.

Yerel derleme için `android/key.properties` dosyası oluştur (repoya girmez):

```properties
storeFile=/tam/yol/nur-tasbih-upload.keystore
storePassword=...
keyAlias=nur-tasbih
keyPassword=...
```

```bash
cd android && ./gradlew bundleRelease
# çıktı: android/app/build/outputs/bundle/release/app-release.aab
```

> Her Play sürümünde `android/app/build.gradle` içindeki `versionCode`'u 1 artırmayı unutma.

## 💰 Gelir Modeli

- **Ücretsiz** — AdMob banner reklam destekli
- **Premium ₺39,99/ay** — Google Play aboneliği (`nur_premium_monthly`): premium temalar, reklamsız kullanım

### Yayın öncesi yapılacaklar

1. **AdMob**: [admob.google.com](https://admob.google.com)'dan uygulama + banner birimi oluştur.
   - `android/app/src/main/res/values/strings.xml` → `admob_app_id` değerini gerçek App ID ile değiştir
   - APK derlenirken `VITE_ADMOB_BANNER_ID` env değişkenini gerçek banner ID ile tanımla
   - Bunlar yapılmazsa Google'ın **test reklamları** gösterilir (güvenli varsayılan)
2. **Google Play Billing**: Play Console → Ürünler → Abonelikler altında
   `nur_premium_monthly` kimlikli, ₺39,99/ay abonelik oluştur.
   Uygulama içi satın alma ancak uygulama Play Console'a yüklendikten sonra test edilebilir.

Ramazan 2026 · İstanbul 🇹🇷

---
