import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AuthProvider } from '../components/AuthContext';
import Header from '../components/Header';
import { ProductChangesProvider } from '../components/ProductChangesContext';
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
          <ProductChangesProvider>
            <main className="container">{children}</main>
          </ProductChangesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
