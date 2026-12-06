import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../api/client';

// Deteksi apakah di APK
function isCapacitor(): boolean {
  return (
    typeof (window as any).Capacitor !== 'undefined' ||
    window.location.protocol === 'capacitor:'
  );
}

const AppLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const inAPK = isCapacitor();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Email dan kata sandi wajib diisi.'); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await adminLogin(email, password);
      if (res.token) {
        localStorage.setItem('admin_token', res.token);
        if (res.admin) localStorage.setItem('admin_user', JSON.stringify(res.admin));
        // APK → ke beranda, Web → ke admin dashboard
        navigate(inAPK ? '/' : '/admin/dashboard', { replace: true });
      } else {
        setError('Token autentikasi tidak valid.');
      }
    } catch (err: any) {
      setError(err.message || 'Login gagal. Periksa email dan kata sandi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a1628 0%, #0d2d6b 50%, #094799 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '2rem 1.25rem',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    }}>
      {/* Logo */}
      <div style={{ marginBottom: '2rem', textAlign: 'center', animation: 'splashFadeUp 0.6s ease forwards' }}>
        <div style={{
          width: '100px', height: '100px', borderRadius: '22px', overflow: 'hidden',
          margin: '0 auto 1rem',
          boxShadow: '0 0 40px rgba(30,109,232,0.5)',
        }}>
          <img src="/icons/icon-512x512.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>Farhan Motor</h1>
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {inAPK ? 'Masuk untuk melanjutkan' : 'Panel Admin'}
        </p>
      </div>

      {/* Card login */}
      <div style={{
        width: '100%', maxWidth: '380px',
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        animation: 'splashFadeUp 0.6s 0.15s ease both',
      }}>
        {error && (
          <div style={{
            marginBottom: '1.25rem', padding: '0.75rem 1rem',
            background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '10px', color: '#fca5a5', fontSize: '0.85rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <span>⚠️</span><span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: '0.4rem' }}>
              Email
            </label>
            <input
              type="email" required value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@farhanmotor.com"
              style={{
                width: '100%', padding: '0.8rem 1rem', borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: '0.4rem' }}>
              Kata Sandi
            </label>
            <input
              type="password" required value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%', padding: '0.8rem 1rem', borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          <button
            type="submit" disabled={loading}
            style={{
              marginTop: '0.5rem', padding: '0.9rem',
              background: loading ? 'rgba(30,109,232,0.5)' : 'linear-gradient(135deg, #1E6DE8, #1557BF)',
              color: '#fff', border: 'none', borderRadius: '10px',
              fontSize: '0.95rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 6px 20px rgba(30,109,232,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            }}
          >
            {loading ? <><span className="spinner" /><span>Memverifikasi...</span></> : '🔐 Masuk'}
          </button>
        </form>

        {/* Hanya tampilkan tombol kembali di web */}
        {!inAPK && (
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              ← Kembali ke Halaman Publik
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes splashFadeUp {
          from { transform: translateY(20px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        input::placeholder { color: rgba(255,255,255,0.3); }
        input:focus { border-color: rgba(30,109,232,0.6) !important; }
      `}</style>
    </div>
  );
};

export default AppLoginPage;
