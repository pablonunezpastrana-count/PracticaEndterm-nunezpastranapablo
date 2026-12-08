import { notFound } from 'next/navigation';
import ProductDetail from '../../../components/ProductDetail';
import { API_URL } from '../../../lib/products';
import type { Product } from '../../../lib/products';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const response = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('No se ha podido cargar el producto.');

  const product: Product = await response.json();

  return <ProductDetail key={product.id} initialProduct={product} />;
}
