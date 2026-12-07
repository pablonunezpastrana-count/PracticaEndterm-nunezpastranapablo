import Image from 'next/image';
import Link from 'next/link';
import { formatCategory, formatPrice } from '../lib/products';
import type { Product } from '../lib/products';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const productUrl = `/products/${product.id}`;

  return (
    <article className="product-card panel">
      <Link className="product-photo" href={productUrl} tabIndex={-1} aria-hidden="true">
        <Image src={product.thumbnail} alt="" width={240} height={160} unoptimized />
      </Link>

      <div className="card-content">
        <p className="category">{formatCategory(product.category)}</p>
        <h2><Link href={productUrl}>{product.title}</Link></h2>
        <p className="card-stock muted">{product.stock} en stock · {product.rating.toFixed(1)} / 5</p>

        <div className="card-footer">
          <strong>{formatPrice(product.price)}</strong>
        </div>
      </div>
    </article>
  );
}
