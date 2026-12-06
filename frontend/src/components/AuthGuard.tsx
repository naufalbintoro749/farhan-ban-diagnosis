import { Navigate, Outlet } from 'react-router-dom';

/**
 * AuthGuard — protects all admin routes.
 * Reads `admin_token` from localStorage; if absent or expired, redirects to /admin/login.
 * Decodes JWT payload locally to check expiry without a network call.
 */
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    // exp is in seconds, Date.now() in ms
    return typeof payload.exp === 'number' && payload.exp * 1000 < Date.now();
  } catch {
    return true; // malformed token → treat as expired
  }
}

export default function AuthGuard() {
  const token = localStorage.getItem('admin_token');

  if (!token || isTokenExpired(token)) {
    // Clear stale token so the login page starts clean
    localStorage.removeItem('admin_token');
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
