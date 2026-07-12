import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore, useTasbihStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { billingSupported, purchasePremium, getPriceLabel, PRICE_LABEL } from '../billing';
import {
  PaletteIcon, ChartIcon, NoAdsIcon, BeadsIcon, CloudIcon, BellIcon,
  CheckIcon, SparkleIcon, PlayStoreIcon, ShieldIcon,
} from '../components/Icons';

const PERKS = [
  { Icon: PaletteIcon, title: 'Premium Temalar',        desc: 'Altın, Zümrüt ve Obsidyen temalar' },
  { Icon: NoAdsIcon,   title: 'Reklamsız Deneyim',      desc: 'Hiç reklam yok' },
  { Icon: ChartIcon,   title: 'Gelişmiş İstatistikler', desc: 'Haftalık ve aylık analiz' },
  { Icon: BeadsIcon,   title: 'Özel Zikirler',          desc: "20'ye kadar özel zikir kaydet" },
  { Icon: CloudIcon,   title: 'Bulut Senkron',          desc: 'Tüm cihazlarda senkronizasyon' },
  { Icon: BellIcon,    title: 'Öncelikli Bildirimler',  desc: 'Namaz vakti tam zamanında' },
];

const THEME_PREVIEWS = [
  { id: 'gold',     name: 'Altın',    color: '#f5b800' },
  { id: 'emerald',  name: 'Zümrüt',   color: '#0d9e6e' },
  { id: 'obsidian', name: 'Obsidyen', color: '#7c5cbf' },
];

export default function Premium() {
  const { isPremium, playPremiumExpiry, user } = useAuthStore();
  const { setTheme } = useTasbihStore();
  const navigate = useNavigate();
  void playPremiumExpiry; void user; // premium değişince yeniden render

  const [loading, setLoading]     = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [price, setPrice]         = useState(PRICE_LABEL);

  // Mağazadan güncel fiyatı çek (Android)
  useEffect(() => {
    if (billingSupported()) getPriceLabel().then(setPrice);
  }, []);

  const handleSubscribe = async () => {
    setStatusMsg('');
    if (!billingSupported()) {
      setStatusMsg('Satın alma yalnızca Android uygulamasında yapılabilir. Uygulamayı Google Play\'den indirin.');
      return;
    }
    setLoading(true);
    try {
      await purchasePremium();
    } catch (e) {
      setStatusMsg(e.message || 'Satın alma tamamlanamadı. Tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  // Premium aktif ekranı
  if (isPremium()) {
    return (
      <div style={{
        minHeight: '100dvh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: '#06060f', padding: 24, gap: 20,
        paddingBottom: 'calc(80px + var(--ad-h, 0px))',
      }}>
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{ color: '#f5b800', display: 'flex', justifyContent: 'center' }}><SparkleIcon size={56} /></div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: '#f5b800', marginTop: 12 }}>
            Premium Aktif
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>
            Tüm özellikler kilitsiz. Hayırlı olsun!
          </p>
        </motion.div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {THEME_PREVIEWS.map(t => (
            <button key={t.id} onClick={() => { setTheme(t.id); navigate('/tasbih'); }} style={{
              padding: '10px 18px', borderRadius: 10, cursor: 'pointer',
              background: t.color + '18', border: `1px solid ${t.color}44`,
              color: t.color, fontFamily: "'DM Sans', sans-serif", fontSize: 13,
            }}>
              {t.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100dvh', background: '#06060f', paddingBottom: 'calc(76px + var(--ad-h, 0px))' }}>
      <div className="stars" />

      {/* Hero */}
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '36px 20px 24px' }}>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'rgba(245,184,0,0.6)', letterSpacing: '0.25em', marginBottom: 14 }}>
          NUR PREMIUM
        </div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem,8vw,3.2rem)', fontWeight: 300, color: '#ffe080', lineHeight: 1.15, marginBottom: 10 }}>
          Ruhani Deneyimi<br />Tamamla
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.4)', maxWidth: 300, margin: '0 auto' }}>
          Premium temalar, reklamsız kullanım ve çok daha fazlası
        </p>
      </div>

      {/* Tema önizleme */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', gap: 12, padding: '0 20px 24px', flexWrap: 'wrap' }}>
        {THEME_PREVIEWS.map(t => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 40, background: t.color + '10', border: `1px solid ${t.color}30` }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.color }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: t.color }}>{t.name}</span>
          </div>
        ))}
      </div>

      {/* Özellikler */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {PERKS.map(({ Icon, title, desc }) => (
          <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px', borderRadius: 14, background: 'rgba(14,14,44,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ color: '#f5b800', opacity: 0.85, display: 'flex' }}><Icon size={20} /></span>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#d0d0e8', fontWeight: 500 }}>{title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{desc}</div>
            </div>
            <span style={{ marginLeft: 'auto', color: '#f5b800', display: 'flex' }}><CheckIcon size={16} /></span>
          </div>
        ))}
      </div>

      {/* Fiyat kartı — tek plan */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px', marginBottom: 18 }}>
        <div style={{
          padding: '22px 20px', borderRadius: 18, textAlign: 'center',
          background: 'linear-gradient(150deg, rgba(245,184,0,0.12), rgba(245,184,0,0.04))',
          border: '1.5px solid rgba(245,184,0,0.45)',
        }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8 }}>
            Aylık Abonelik
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 600, color: '#f5b800', lineHeight: 1 }}>
            {price}
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 6 }}>
            her ay · istediğin zaman iptal
          </div>
        </div>
      </div>

      {/* Hata/durum mesajı */}
      {statusMsg && (
        <div style={{ position: 'relative', zIndex: 1, margin: '0 16px 14px', padding: '12px 16px', borderRadius: 10, background: 'rgba(240,100,100,0.1)', border: '1px solid rgba(240,100,100,0.2)' }}>
          <p style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#f06060', textAlign: 'center' }}>
            {statusMsg}
          </p>
        </div>
      )}

      {/* Satın alma butonu */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px' }}>
        <button onClick={handleSubscribe} disabled={loading} style={{
          width: '100%', padding: '15px 0', borderRadius: 14, cursor: loading ? 'not-allowed' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          background: 'linear-gradient(135deg, rgba(245,184,0,0.25), rgba(245,184,0,0.15))',
          border: '1px solid rgba(245,184,0,0.4)',
          color: '#f5b800', fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600,
          letterSpacing: '0.06em', opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s',
        }}>
          <PlayStoreIcon size={18} />
          {loading ? 'Google Play açılıyor...' : "Premium'a Geç"}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, color: 'rgba(255,255,255,0.25)' }}>
          <ShieldIcon size={13} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10 }}>
            Google Play güvencesiyle · abonelik Google hesabınıza bağlıdır
          </span>
        </div>
      </div>
    </div>
  );
}
