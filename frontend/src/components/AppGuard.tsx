import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SplashScreen } from './SplashScreen';

// Deteksi apakah berjalan di dalam Capacitor (APK) atau browser biasa
function isCapacitor(): boolean {
  return (
    typeof (window as any).Capacitor !== 'undefined' ||
    (window.location.protocol === 'capacitor:') ||
    navigator.userAgent.includes('CapacitorBridge')
  );
}

function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

interface Props {
  children: React.ReactNode;
}

export const AppGuard: React.FC<Props> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [splashDone, setSplashDone] = useState(false);
  const [checked, setChecked] = useState(false);

  const inAPK = isCapacitor();

  useEffect(() => {
    if (!splashDone) return;

    // Hanya berlaku di APK
    if (!inAPK) {
      setChecked(true);
      return;
    }

    // Di APK: cek token admin
    const token = localStorage.getItem('admin_token');
    const isAdmin = isTokenValid(token);
    const isLoginPage = location.pathname === '/admin/login';

    if (!isAdmin && !isLoginPage) {
      navigate('/admin/login', { replace: true });
    }

    setChecked(true);
  }, [splashDone, inAPK, navigate, location.pathname]);

  // Tampilkan splash screen di APK
  if (inAPK && !splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  if (!checked) return null;

  return <>{children}</>;
};
