'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useContext } from 'react';
import { formatCategory, formatPrice } from '../lib/products';
import type { Product } from '../lib/products';
import { ProductChangesContext } from './ProductChangesContext';

export default function ProductDetail({ initialProduct }: { initialProduct: Product }) {
  const { changes } = useContext(ProductChangesContext);
  const change = changes[initialProduct.id];
  const product = change ?? initialProduct;

  const backLink = <Link className="back-link" href="/">Volver al catálogo</Link>;

  if (change === null) {
    return (
      <>
        {backLink}
        <h1>Producto eliminado</h1>
      </>
    );
  }

  return (
    <>
      {backLink}

      <article className="detail panel">
        <div className="detail-photo">
          <Image
            src={product.images[0] || product.thumbnail}
            alt={product.title}
            width={420}
            height={360}
            unoptimized
          />
        </div>

        <div>
          <p className="category">{formatCategory(product.category)}</p>
          <h1>{product.title}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <dl className="product-data">
            <div>
              <dt>Valoración</dt>
              <dd>{product.rating.toFixed(1)} / 5</dd>
            </div>
            <div>
              <dt>Stock</dt>
              <dd>{product.stock} unidades</dd>
            </div>
          </dl>
        </div>
      </article>
    </>
  );
}
