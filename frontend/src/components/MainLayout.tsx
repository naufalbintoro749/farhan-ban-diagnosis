import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FarhanMotorLogo } from './BrandIcons';

// Breakpoints
const MOBILE_MAX = 767;
const TABLET_MAX = 1023;

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const width = useWindowWidth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const isMobile = width <= MOBILE_MAX;
  const isTablet = width > MOBILE_MAX && width <= TABLET_MAX;
  const isDesktop = width > TABLET_MAX;

  // Tutup sidebar saat navigasi (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const isPanduan = location.pathname === '/panduan';
  const isDiagnosis = location.pathname.startsWith('/diagnosis');
  const isRiwayat = location.pathname === '/riwayat';

  const navItems = [
    { to: '/', label: 'Beranda', icon: '🏠', active: isHome },
    { to: '/diagnosis', label: 'Diagnosa', icon: '🔍', active: isDiagnosis },
    { to: '/riwayat', label: 'Riwayat', icon: '⏱', active: isRiwayat },
    { to: '/panduan', label: 'Panduan', icon: '📖', active: isPanduan },
  ];

  const sidebarWidth = isDesktop ? '240px' : isTablet ? '200px' : '240px';

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div style={styles.logoContainer} onClick={() => { navigate('/'); setSidebarOpen(false); }}>
        <FarhanMotorLogo size={isMobile ? 44 : 52} />
        <h2 style={styles.logoText}>Farhan Motor</h2>
      </div>

      {/* Nav items */}
      <nav style={styles.navList}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              ...styles.navItem,
              ...(isActive || item.active ? styles.navItemActive : {}),
            })}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            <span style={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          onClick={() => { setShowAboutModal(true); setSidebarOpen(false); }}
          style={{ ...styles.navItem, border: 'none', background: 'transparent', width: '100%', textAlign: 'left', cursor: 'pointer' }}
        >
          <span style={styles.navIcon}>ℹ️</span>
          <span style={styles.navLabel}>Tentang</span>
        </button>
      </nav>

      {/* Wave decoration */}
      <div style={styles.sidebarWaveBg}>
        <svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={styles.waveSvg}>
          <path d="M0 60C50 90 120 30 180 70C210 90 230 110 240 120H0V60Z" fill="rgba(255,255,255,0.07)" />
          <path d="M0 80C60 50 140 100 200 65C220 53 235 60 240 70V120H0V80Z" fill="rgba(255,255,255,0.05)" />
        </svg>
      </div>

      <div style={styles.sidebarFooter}>
        <p style={styles.footerQuote}>&ldquo;Solusi cepat untuk motor Anda.&rdquo;</p>
      </div>
    </>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%', backgroundColor: '#F4F8FD', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>

      {/* ── SIDEBAR: Desktop & Tablet — always visible ── */}
      {!isMobile && (
        <aside style={{ ...styles.sidebar, width: sidebarWidth, minWidth: sidebarWidth }}>
          <SidebarContent />
        </aside>
      )}

      {/* ── SIDEBAR: Mobile — drawer overlay ── */}
      {isMobile && sidebarOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setSidebarOpen(false)}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.5)', zIndex: 50, backdropFilter: 'blur(2px)',
            }}
          />
          {/* Drawer */}
          <aside style={{
            ...styles.sidebar,
            width: '240px', minWidth: '240px',
            position: 'fixed', top: 0, left: 0, bottom: 0,
            zIndex: 60,
            animation: 'slideInLeft 0.25s ease-out',
          }}>
            {/* Close button */}
            <button
              onClick={() => setSidebarOpen(false)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', color: '#fff', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 61 }}
            >✕</button>
            <SidebarContent />
          </aside>
        </>
      )}

      {/* ── MAIN CONTENT ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#F4F8FD', overflowX: 'hidden' }}>

        {/* Top Bar */}
        <header style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: isMobile ? '0.75rem 1rem' : '1.25rem 2.25rem 0.75rem',
          background: 'transparent',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Hamburger — mobile only */}
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                style={{ background: 'linear-gradient(135deg,#094799,#1E6DE8)', border: 'none', borderRadius: '10px', width: '40px', height: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(9,71,153,0.3)' }}
                aria-label="Buka menu"
              >
                <span style={{ width: '18px', height: '2px', background: '#fff', borderRadius: '2px' }} />
                <span style={{ width: '18px', height: '2px', background: '#fff', borderRadius: '2px' }} />
                <span style={{ width: '18px', height: '2px', background: '#fff', borderRadius: '2px' }} />
              </button>
            )}

            {isHome ? (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EBF3FE', border: '1px solid #D6E4FA', padding: '0.35rem 0.9rem', borderRadius: '9999px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#1E6DE8', display: 'inline-block' }} />
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1557BF', letterSpacing: '0.02em' }}>Sistem Pakar</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate(-1)}
                style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '9999px', padding: '0.4rem 1.1rem', fontSize: '0.87rem', fontWeight: 600, color: '#1E6DE8', cursor: 'pointer', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
              >
                ← Kembali
              </button>
            )}
          </div>

          {/* Logo di kanan — mobile only saat bukan home */}
          {isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => navigate('/')}>
              <FarhanMotorLogo size={28} />
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#094799' }}>Farhan Motor</span>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: isMobile ? '0.5rem 1rem 5rem' : isTablet ? '1rem 1.5rem 2rem' : '1rem 2.25rem 2.5rem' }}>
          <Outlet />
        </main>

        {/* ── BOTTOM NAV — mobile only ── */}
        {isMobile && (
          <nav style={{
            position: 'fixed', bottom: 0, left: 0, right: 0,
            background: '#ffffff',
            borderTop: '1px solid #E2E8F0',
            display: 'flex', justifyContent: 'space-around', alignItems: 'center',
            padding: '0.5rem 0 calc(0.5rem + env(safe-area-inset-bottom))',
            zIndex: 40,
            boxShadow: '0 -4px 16px rgba(0,0,0,0.08)',
          }}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                  padding: '0.4rem 0.75rem',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: isActive || item.active ? '#1E6DE8' : '#94A3B8',
                  fontWeight: isActive || item.active ? 700 : 500,
                  fontSize: '0.7rem',
                  minWidth: '56px',
                  background: isActive || item.active ? '#EBF3FE' : 'transparent',
                  transition: 'all 0.15s ease',
                })}
              >
                <span style={{ fontSize: '1.3rem', lineHeight: 1 }}>{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setShowAboutModal(true)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', padding: '0.4rem 0.75rem', borderRadius: '12px', border: 'none', background: 'transparent', color: '#94A3B8', fontSize: '0.7rem', cursor: 'pointer', minWidth: '56px' }}
            >
              <span style={{ fontSize: '1.3rem', lineHeight: 1 }}>ℹ️</span>
              <span>Tentang</span>
            </button>
          </nav>
        )}
      </div>

      {/* ── MODAL TENTANG ── */}
      {showAboutModal && (
        <div style={styles.modalOverlay} onClick={() => setShowAboutModal(false)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FarhanMotorLogo size={36} />
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#0F172A', fontWeight: 700 }}>Tentang Farhan Motor</h3>
              </div>
              <button type="button" style={styles.modalCloseBtn} onClick={() => setShowAboutModal(false)}>✕</button>
            </div>
            <div style={styles.modalBody}>
              <p style={{ margin: '0 0 1rem', lineHeight: 1.6, color: '#334155', fontSize: '0.9rem' }}>
                <strong>Sistem Pakar Diagnosis Kerusakan Sepeda Motor (MIL)</strong> dirancang untuk bengkel <strong>Farhan Motor</strong> guna membantu mendeteksi kerusakan Honda &amp; Yamaha berbasis pola kedipan <em>Malfunction Indicator Lamp</em> (MIL).
              </p>
              <div style={styles.modalFeatureBox}>
                <div style={{ fontWeight: 600, color: '#1E6DE8', marginBottom: '4px' }}>🧠 Metode Forward Chaining</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B' }}>Inferensi runut maju yang menganalisis kode MIL dan mencocokkannya dengan basis pengetahuan untuk menyimpulkan kerusakan dan langkah perbaikan.</div>
              </div>
              <div style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '1.25rem', textAlign: 'center' }}>
                Versi 1.0.0 &bull; &copy; {new Date().getFullYear()} Farhan Motor
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-in animation */}
      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const styles = {
  sidebar: {
    background: 'linear-gradient(180deg, #094799 0%, #063777 100%)',
    color: '#ffffff',
    display: 'flex',
    flexDirection: 'column' as const,
    position: 'relative' as const,
    zIndex: 10,
    boxShadow: '4px 0 20px rgba(9,71,153,0.15)',
    overflow: 'hidden',
  },
  logoContainer: {
    padding: '2rem 1.5rem 1.5rem',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    cursor: 'pointer',
    textAlign: 'center' as const,
  },
  logoText: {
    margin: '0.75rem 0 0',
    fontSize: '1.2rem',
    fontWeight: 800,
    letterSpacing: '-0.01em',
    color: '#ffffff',
  },
  navList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.4rem',
    padding: '0.75rem 1rem',
    flex: 1,
    zIndex: 2,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.75rem 1.15rem',
    borderRadius: '9999px',
    color: 'rgba(255,255,255,0.82)',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: 500,
    transition: 'all 0.2s ease',
  },
  navItemActive: {
    backgroundColor: '#1E6DE8',
    color: '#ffffff',
    fontWeight: 700,
    boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
  },
  navIcon: { fontSize: '1.15rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' },
  navLabel: { letterSpacing: '0.01em' },
  sidebarWaveBg: { position: 'absolute' as const, bottom: 0, left: 0, right: 0, height: '140px', pointerEvents: 'none' as const, zIndex: 1 },
  waveSvg: { width: '100%', height: '100%', objectFit: 'cover' as const },
  sidebarFooter: { padding: '1.5rem', zIndex: 2, marginTop: 'auto' },
  footerQuote: { margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', fontStyle: 'italic', lineHeight: 1.4 },
  modalOverlay: { position: 'fixed' as const, top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' },
  modalCard: { background: '#FFFFFF', borderRadius: '16px', maxWidth: '480px', width: '100%', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)', overflow: 'hidden' },
  modalHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid #F1F5F9' },
  modalCloseBtn: { background: 'none', border: 'none', fontSize: '1.1rem', color: '#64748B', cursor: 'pointer', padding: '4px' },
  modalBody: { padding: '1.5rem' },
  modalFeatureBox: { background: '#F0F6FE', border: '1px solid #DCE9FC', borderRadius: '10px', padding: '0.85rem 1rem' },
};
