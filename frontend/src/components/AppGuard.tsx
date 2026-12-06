import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SplashScreen } from './SplashScreen';

function isCapacitor(): boolean {
  return (
    typeof (window as any).Capacitor !== 'undefined' ||
    window.location.protocol === 'capacitor:' ||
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
  const inAPK = isCapacitor();

  const [splashDone, setSplashDone] = useState(!inAPK); // web: langsung done
  const [checked, setChecked] = useState(!inAPK);       // web: langsung checked

  useEffect(() => {
    if (!inAPK || !splashDone) return;

    const token = localStorage.getItem('admin_token');
    const isAdmin = isTokenValid(token);
    const isLoginPage = location.pathname === '/admin/login';

    if (!isAdmin && !isLoginPage) {
      navigate('/admin/login', { replace: true });
    }

    setChecked(true);
  }, [splashDone, inAPK, navigate, location.pathname]);

  // APK: tampil splash dulu
  if (inAPK && !splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  if (!checked) return null;

  return <>{children}</>;
};
