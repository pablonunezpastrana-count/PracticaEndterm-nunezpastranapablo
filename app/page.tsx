import ProductsListClient from '../components/ProductsListClient';
import { API_URL } from '../lib/products';
import type { ProductsResponse } from '../lib/products';

export const revalidate = 60;

export default async function CataloguePage() {
  const response = await fetch(`${API_URL}/products?limit=30`);

  if (!response.ok) {
    throw new Error('No se ha podido cargar el catálogo.');
  }

  const { products }: ProductsResponse = await response.json();

  return (
    <>
      <h1>Catálogo</h1>
      <ProductsListClient initialProducts={products} />
    </>
  );
}
