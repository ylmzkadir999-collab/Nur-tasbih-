import { Capacitor } from '@capacitor/core';
import { useAuthStore, apiFetch } from './store';

/**
 * Google Play Faturalandırma (cordova-plugin-purchase v13)
 *
 * Ürün: nur_premium_monthly — aylık abonelik (₺39,99).
 * Play Console'da aynı kimlikle bir abonelik ürünü oluşturulmalıdır.
 *
 * Satın alma onaylanınca cihazda premium açılır (playPremiumExpiry);
 * kullanıcı giriş yapmışsa backend hesabı da premium işaretlenir.
 */

export const PRODUCT_ID = 'nur_premium_monthly';
export const PRICE_LABEL = '₺39,99';

// Abonelik yenilenme payıyla 35 gün geçerlilik; uygulama her açılışta
// Google Play sahiplik durumuna göre süreyi tazeler.
const GRACE_DAYS = 35;

let initPromise = null;

export function billingSupported() {
  return Capacitor.isNativePlatform();
}

function grantPremium() {
  const expiry = Math.floor(Date.now() / 1000) + GRACE_DAYS * 86400;
  useAuthStore.getState().setPlayPremium(expiry);
  // Giriş yapılmışsa backend hesabını da senkronla (best effort)
  if (useAuthStore.getState().token) {
    apiFetch('/subscribe', { method: 'POST', body: JSON.stringify({ plan: 'monthly' }) })
      .then(() => useAuthStore.getState().refreshUser())
      .catch(() => {});
  }
}

function whenDeviceReady() {
  return new Promise((resolve) => {
    if (window.CdvPurchase) return resolve();
    document.addEventListener('deviceready', resolve, { once: true });
    // Emniyet: 3sn içinde deviceready gelmezse yine dene
    setTimeout(resolve, 3000);
  });
}

/** Play Billing'i başlatır; mevcut abonelik varsa premium'u tazeler. */
export async function initBilling() {
  if (!billingSupported()) return null;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await whenDeviceReady();
    const CdvPurchase = window.CdvPurchase;
    if (!CdvPurchase) return null;

    const { store, ProductType, Platform, LogLevel } = CdvPurchase;
    store.verbosity = LogLevel.WARNING;

    store.register([{
      id: PRODUCT_ID,
      type: ProductType.PAID_SUBSCRIPTION,
      platform: Platform.GOOGLE_PLAY,
    }]);

    store.when()
      .approved((transaction) => transaction.verify())
      .verified((receipt) => { grantPremium(); receipt.finish(); });

    await store.initialize([Platform.GOOGLE_PLAY]);

    // Aktif abonelik yoksa yerel premium süresi dolmaya bırakılır
    const product = store.get(PRODUCT_ID, Platform.GOOGLE_PLAY);
    if (product?.owned) grantPremium();

    return store;
  })().catch(() => null);

  return initPromise;
}

/** Satın alma akışını başlatır. Başarıda premium açılır. */
export async function purchasePremium() {
  const store = await initBilling();
  if (!store) throw new Error('Satın alma yalnızca Android uygulamasında yapılabilir');

  const { Platform } = window.CdvPurchase;
  const product = store.get(PRODUCT_ID, Platform.GOOGLE_PLAY);
  const offer = product?.getOffer();
  if (!offer) throw new Error('Ürün bulunamadı. Google Play bağlantısını kontrol edin.');

  const err = await offer.order();
  if (err) throw new Error(err.message || 'Satın alma tamamlanamadı');
}

/** Mağazadaki güncel fiyat etiketi (yüklenemezse varsayılan). */
export async function getPriceLabel() {
  try {
    const store = await initBilling();
    if (!store) return PRICE_LABEL;
    const { Platform } = window.CdvPurchase;
    const product = store.get(PRODUCT_ID, Platform.GOOGLE_PLAY);
    return product?.pricing?.price || PRICE_LABEL;
  } catch {
    return PRICE_LABEL;
  }
}
