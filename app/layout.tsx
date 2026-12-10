import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AuthProvider } from '../components/AuthContext';
import Header from '../components/Header';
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
          <Header />
          <main className="container">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
