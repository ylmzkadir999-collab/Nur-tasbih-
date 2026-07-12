import React, { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { useAuthStore } from '../store';

/**
 * Global reklam banner'ı — App.jsx'te BİR kez mount edilir.
 *
 * Android (Capacitor): AdMob native banner, alt navigasyonun hemen üstünde,
 *   standart 50dp yükseklikte. Reklam kimlikleri build sırasında
 *   VITE_ADMOB_BANNER_ID ile verilir; verilmezse Google'ın resmi TEST
 *   kimliği kullanılır (yayına çıkarken gerçek kimliği tanımlayın).
 * Web: AdSense yalnızca VITE_ADSENSE_CLIENT tanımlıysa gösterilir,
 *   kompakt 50px yükseklikte. Tanımlı değilse hiç yer kaplamaz.
 *
 * Banner görünürken <html> üzerinde --ad-h değişkeni 50px yapılır;
 * sayfalar alt boşluklarını buna göre ayarlar.
 */

const NAVBAR_H = 56; // NavBar yüksekliği (px/dp)

// Google'ın resmi test banner kimliği — gerçek kimlik env ile gelir
const ADMOB_BANNER_ID = import.meta.env.VITE_ADMOB_BANNER_ID
  || 'ca-app-pub-3940256099942544/6300978111';
const ADMOB_IS_TESTING = !import.meta.env.VITE_ADMOB_BANNER_ID;

const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT || '';
const ADSENSE_SLOT   = import.meta.env.VITE_ADSENSE_SLOT || '';

function setAdHeight(px) {
  document.documentElement.style.setProperty('--ad-h', `${px}px`);
}

/** Android'de AdMob native banner'ı yönetir (DOM'da yer kaplamaz). */
function NativeAdMob({ isPremium }) {
  const shownRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function sync() {
      try {
        const { AdMob, BannerAdSize, BannerAdPosition } = await import('@capacitor-community/admob');
        if (cancelled) return;

        if (isPremium) {
          if (shownRef.current) {
            await AdMob.removeBanner().catch(() => {});
            shownRef.current = false;
          }
          setAdHeight(0);
          return;
        }

        await AdMob.initialize({});
        if (cancelled) return;
        await AdMob.showBanner({
          adId: ADMOB_BANNER_ID,
          adSize: BannerAdSize.BANNER, // 320x50 dp — kompakt, sabit
          position: BannerAdPosition.BOTTOM_CENTER,
          margin: NAVBAR_H,            // navbar'ın üstüne oturt
          isTesting: ADMOB_IS_TESTING,
        });
        shownRef.current = true;
        setAdHeight(50);
      } catch {
        setAdHeight(0); // plugin yok veya reklam yüklenemedi — yer kaplama
      }
    }

    sync();
    return () => {
      cancelled = true;
      if (shownRef.current) {
        import('@capacitor-community/admob')
          .then(({ AdMob }) => AdMob.removeBanner())
          .catch(() => {});
        shownRef.current = false;
        setAdHeight(0);
      }
    };
  }, [isPremium]);

  return null;
}

/** Web'de kompakt AdSense banner'ı (yalnızca yapılandırılmışsa). */
function WebAdSense() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setAdHeight(50);
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => { obs.disconnect(); setAdHeight(0); };
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (!document.querySelector('script[data-adsense]')) {
      const s = document.createElement('script');
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.dataset.adsense = '1';
      s.onload = () => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {} };
      document.head.appendChild(s);
    } else {
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
    }
  }, [inView]);

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed', left: 0, right: 0, zIndex: 35,
        bottom: `calc(${NAVBAR_H}px + env(safe-area-inset-bottom))`,
        height: 50, overflow: 'hidden',
        background: 'rgba(6,6,15,0.92)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {inView && (
        <ins className="adsbygoogle"
          style={{ display: 'block', width: '100%', height: 50 }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={ADSENSE_SLOT}
          data-ad-format="horizontal"
        />
      )}
    </div>
  );
}

export default function AdBanner() {
  const user  = useAuthStore((s) => s.user);
  const playPremiumExpiry = useAuthStore((s) => s.playPremiumExpiry);
  const isPremium = useAuthStore((s) => s.isPremium)();
  void user; void playPremiumExpiry; // premium durumu değişince yeniden hesapla

  if (Capacitor.isNativePlatform()) {
    return <NativeAdMob isPremium={isPremium} />;
  }

  // Web: yapılandırılmamışsa hiç render etme — boş alan bırakma
  if (!ADSENSE_CLIENT || isPremium) return null;
  return <WebAdSense />;
}
