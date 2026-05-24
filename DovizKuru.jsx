import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Frankfurter API — ücretsiz, anahtar gerektirmez
const API_BASE = 'https://api.frankfurter.app';

const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', name: 'Amerikan Doları' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'GBP', flag: '🇬🇧', name: 'İngiliz Sterlini' },
  { code: 'SAR', flag: '🇸🇦', name: 'Suudi Riyali' },
  { code: 'AED', flag: '🇦🇪', name: 'BAE Dirhemi' },
  { code: 'CHF', flag: '🇨🇭', name: 'İsviçre Frangı' },
  { code: 'JPY', flag: '🇯🇵', name: 'Japon Yeni' },
  { code: 'CAD', flag: '🇨🇦', name: 'Kanada Doları' },
];

const TRACKED = ['USD', 'EUR', 'GBP', 'SAR', 'AED'];

function RateCard({ currency, rate, change, loading }) {
  const isUp = change > 0;
  const isDown = change < 0;
  const arrow = isUp ? '↑' : isDown ? '↓' : '–';
  const changeColor = isUp ? '#4ade80' : isDown ? '#f87171' : 'rgba(255,255,255,0.3)';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 16px',
        borderRadius: 12,
        background: 'rgba(14,14,44,0.5)',
        border: '1px solid rgba(245,184,0,0.08)',
        marginBottom: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>{currency.flag}</span>
        <div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#e0e0f8' }}>
            {currency.code}
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>
            {currency.name}
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        {loading ? (
          <div style={{ width: 60, height: 18, borderRadius: 6, background: 'rgba(255,255,255,0.06)', animation: 'pulse 1.5s infinite' }} />
        ) : (
          <>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: '#f5b800' }}>
              {rate ? rate.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'}
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: changeColor, marginTop: 1 }}>
              {arrow} {change !== null ? Math.abs(change).toFixed(2) : ''}
              <span style={{ color: 'rgba(255,255,255,0.25)', marginLeft: 4 }}>TRY</span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

export default function DovizKuru() {
  const [rates, setRates] = useState({});
  const [prevRates, setPrevRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Çevirici state
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('TRY');
  const [converted, setConverted] = useState(null);
  const [converting, setConverting] = useState(false);

  const fetchRates = useCallback(async () => {
    try {
      const symbols = TRACKED.join(',');
      const res = await fetch(`${API_BASE}/latest?from=TRY&to=${symbols}`);
      if (!res.ok) throw new Error('API yanıt vermedi');
      const data = await res.json();

      // API TRY'den diğerlerine veriyor, biz diğerlerinden TRY'ye çevireceğiz
      const tryRates = {};
      Object.entries(data.rates).forEach(([code, val]) => {
        tryRates[code] = 1 / val;
      });

      setPrevRates(prev => Object.keys(prev).length ? prev : tryRates);
      setPrevRates(rates);
      setRates(tryRates);
      setLastUpdate(new Date());
      setError(null);
    } catch (e) {
      setError('Veriler alınamadı. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  }, [rates]);

  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleConvert = useCallback(async () => {
    const num = parseFloat(amount.replace(',', '.'));
    if (!num || isNaN(num)) return;

    if (fromCurrency === toCurrency) {
      setConverted(num);
      return;
    }

    setConverting(true);
    try {
      const res = await fetch(`${API_BASE}/latest?amount=${num}&from=${fromCurrency}&to=${toCurrency}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setConverted(data.rates[toCurrency]);
    } catch {
      setError('Çeviri başarısız oldu.');
    } finally {
      setConverting(false);
    }
  }, [amount, fromCurrency, toCurrency]);

  useEffect(() => {
    if (amount) handleConvert();
  }, [fromCurrency, toCurrency]);

  const selectStyle = {
    background: 'rgba(14,14,44,0.8)',
    border: '1px solid rgba(245,184,0,0.2)',
    color: '#e0e0f8',
    borderRadius: 10,
    padding: '10px 12px',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    width: '100%',
    outline: 'none',
    cursor: 'pointer',
  };

  return (
    <div style={{ minHeight: '100dvh', background: 'radial-gradient(ellipse at 50% 30%, #111130 0%, #06060f 70%)', paddingBottom: 90 }}>
      <div className="stars" />

      {/* Başlık */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ padding: '24px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}
      >
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: '#f5b800' }}>
          Döviz Kurları
        </div>
        <button
          onClick={fetchRates}
          disabled={loading}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, opacity: loading ? 0.4 : 1, transition: 'opacity 0.2s' }}
          title="Yenile"
        >
          🔄
        </button>
      </motion.header>

      {/* Son güncelleme */}
      <div style={{ padding: '6px 20px 0', position: 'relative', zIndex: 1 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}>
          {lastUpdate
            ? `Son güncelleme: ${lastUpdate.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`
            : 'Yükleniyor...'}
          {' · '}Kaynak: Frankfurter API
        </span>
      </div>

      <div style={{ padding: '16px', position: 'relative', zIndex: 1 }}>

        {/* Hata mesajı */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ marginBottom: 12, padding: '10px 14px', borderRadius: 10, background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)', color: '#f87171', fontFamily: "'DM Sans', sans-serif", fontSize: 12 }}
            >
              ⚠️ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Çevirici kutu */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ borderRadius: 16, background: 'rgba(14,14,44,0.6)', border: '1px solid rgba(245,184,0,0.15)', padding: '20px 16px', marginBottom: 20 }}
        >
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(245,184,0,0.5)', letterSpacing: '0.2em', marginBottom: 14, textTransform: 'uppercase' }}>
            Döviz Çevirici
          </div>

          {/* Miktar */}
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            onBlur={handleConvert}
            onKeyDown={e => e.key === 'Enter' && handleConvert()}
            placeholder="Miktar girin"
            style={{
              ...selectStyle,
              width: '100%',
              marginBottom: 10,
              boxSizing: 'border-box',
              fontSize: 20,
              fontFamily: "'Cormorant Garamond', serif",
              color: '#f5b800',
            }}
          />

          {/* Para birimleri */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 8, alignItems: 'center', marginBottom: 14 }}>
            <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} style={selectStyle}>
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
              ))}
              <option value="TRY">🇹🇷 TRY</option>
            </select>

            <button
              onClick={() => { setFromCurrency(toCurrency); setToCurrency(fromCurrency); setConverted(null); }}
              style={{ background: 'rgba(245,184,0,0.1)', border: '1px solid rgba(245,184,0,0.2)', borderRadius: 8, padding: '8px 10px', cursor: 'pointer', fontSize: 16, color: '#f5b800' }}
            >
              ⇄
            </button>

            <select value={toCurrency} onChange={e => setToCurrency(e.target.value)} style={selectStyle}>
              <option value="TRY">🇹🇷 TRY</option>
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
              ))}
            </select>
          </div>

          {/* Çevir butonu */}
          <button
            onClick={handleConvert}
            disabled={converting}
            style={{
              width: '100%', padding: '13px 0', borderRadius: 12,
              background: converting ? 'rgba(245,184,0,0.05)' : 'linear-gradient(135deg, rgba(245,184,0,0.2), rgba(245,184,0,0.1))',
              border: '1px solid rgba(245,184,0,0.3)',
              color: '#f5b800', cursor: converting ? 'wait' : 'pointer',
              fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 600,
              letterSpacing: '0.03em', transition: 'all 0.2s',
            }}
          >
            {converting ? 'Hesaplanıyor...' : 'Çevir'}
          </button>

          {/* Sonuç */}
          <AnimatePresence mode="wait">
            {converted !== null && (
              <motion.div
                key={converted}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ marginTop: 16, textAlign: 'center', padding: '14px', borderRadius: 12, background: 'rgba(245,184,0,0.05)', border: '1px solid rgba(245,184,0,0.1)' }}
              >
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>
                  {amount} {fromCurrency} =
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, color: '#f5b800' }}>
                  {converted.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
                  {toCurrency}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Canlı kurlar — TRY karşılığı */}
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(245,184,0,0.5)', letterSpacing: '0.2em', marginBottom: 10, textTransform: 'uppercase' }}>
          1 Birim → Türk Lirası
        </div>
        {TRACKED.map((code, i) => {
          const currency = CURRENCIES.find(c => c.code === code);
          const rate = rates[code];
          const prev = prevRates[code];
          const change = rate && prev ? +(rate - prev).toFixed(4) : null;
          return (
            <motion.div key={code} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
              <RateCard currency={currency} rate={rate} change={change} loading={loading} />
            </motion.div>
          );
        })}

      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:.8} }
      `}</style>
    </div>
  );
}
