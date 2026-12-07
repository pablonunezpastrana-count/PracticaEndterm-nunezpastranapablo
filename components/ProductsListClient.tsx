'use client';

import ProductCard from './ProductCard';
import type { Product } from '../lib/products';

export default function ProductsListClient({ initialProducts }: { initialProducts: Product[] }) {
  return (
    <div className="product-grid">
      {initialProducts.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
