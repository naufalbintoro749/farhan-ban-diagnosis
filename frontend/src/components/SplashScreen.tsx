import React, { useEffect, useState } from 'react';

interface Props {
  onFinish: () => void;
}

export const SplashScreen: React.FC<Props> = ({ onFinish }) => {
  const [phase, setPhase] = useState<'show' | 'fadeout'>('show');

  useEffect(() => {
    // Tampil 2.5 detik lalu fade out
    const t1 = setTimeout(() => setPhase('fadeout'), 2500);
    const t2 = setTimeout(() => onFinish(), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onFinish]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'linear-gradient(135deg, #0a1628 0%, #0d2d6b 40%, #094799 70%, #0a52b3 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      transition: 'opacity 0.7s ease',
      opacity: phase === 'fadeout' ? 0 : 1,
    }}>
      {/* Background particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            borderRadius: '50%',
            background: 'rgba(100, 180, 255, 0.4)',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `floatBob ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }} />
        ))}
      </div>

      {/* Logo container dengan animasi masuk */}
      <div style={{
        animation: 'splashLogoIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem',
      }}>
        {/* Logo image */}
        <div style={{
          width: '180px', height: '180px',
          borderRadius: '36px',
          overflow: 'hidden',
          boxShadow: '0 0 60px rgba(30, 109, 232, 0.6), 0 20px 40px rgba(0,0,0,0.4)',
          animation: 'splashPulse 2s ease-in-out infinite',
        }}>
          <img
            src="/icons/icon-512x512.png"
            alt="Farhan Motor"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center', animation: 'splashFadeUp 0.8s 0.3s ease forwards', opacity: 0 }}>
          <h1 style={{
            margin: 0, fontSize: '1.6rem', fontWeight: 900,
            color: '#ffffff', letterSpacing: '0.02em',
            textShadow: '0 2px 20px rgba(30,109,232,0.8)',
          }}>
            Farhan Motor
          </h1>
          <p style={{
            margin: '0.4rem 0 0', fontSize: '0.85rem', fontWeight: 500,
            color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            Sistem Pakar Diagnosis MIL
          </p>
        </div>

        {/* Loading bar */}
        <div style={{
          width: '160px', height: '3px',
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '999px', overflow: 'hidden',
          animation: 'splashFadeUp 0.8s 0.5s ease forwards', opacity: 0,
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #1E6DE8, #60a5fa, #1E6DE8)',
            backgroundSize: '200% 100%',
            animation: 'splashLoadBar 2s ease-in-out forwards, shimmer 1.5s linear infinite',
            borderRadius: '999px',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes splashLogoIn {
          from { transform: scale(0.5) translateY(30px); opacity: 0; }
          to   { transform: scale(1) translateY(0);    opacity: 1; }
        }
        @keyframes splashFadeUp {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes splashPulse {
          0%, 100% { box-shadow: 0 0 40px rgba(30,109,232,0.5), 0 20px 40px rgba(0,0,0,0.4); }
          50%      { box-shadow: 0 0 80px rgba(30,109,232,0.9), 0 20px 40px rgba(0,0,0,0.4); }
        }
        @keyframes splashLoadBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
};
