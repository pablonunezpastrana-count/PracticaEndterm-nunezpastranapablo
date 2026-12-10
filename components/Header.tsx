'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';
import { AuthContext } from './AuthContext';

export default function Header() {
  const { state, dispatch } = useContext(AuthContext);
  const router = useRouter();

  function logout() {
    dispatch({ type: 'LOGOUT' });
    router.replace('/login');
  }

  return (
    <header className="header">
      <nav className="container header-inner" aria-label="Navegación principal">
        <Link className="brand" href="/">MarketLens</Link>
        <div className="header-actions">
          {state.isAuthenticated ? (
            <>
              <span className="username">{state.user?.username}</span>
              <button className="button secondary" type="button" onClick={logout}>Cerrar sesión</button>
            </>
          ) : (
            <Link className="button secondary" href="/login">Iniciar sesión</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
