import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { AuthProvider } from '../components/AuthContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'MarketLens',
  description: 'Catálogo de productos de DummyJSON',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <header className="header">
            <nav className="container header-inner" aria-label="Navegación principal">
              <Link className="brand" href="/">MarketLens</Link>
            </nav>
          </header>
          <main className="container">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
