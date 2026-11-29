import Link from 'next/link';
import { formatRupiah } from '@/lib/format';
import { Star, ShoppingBag } from 'lucide-react';
import type { ProductCard } from '@/lib/schemas/catalog';

interface ProductGridProps {
  products: ProductCard[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="product-grid" role="list">
      {products.map((product) => (
        <article key={product.id} className="product-card" role="listitem">
          <Link href={`/produk/${product.slug}`} className="product-link" aria-label={`${product.name}, ${formatRupiah(product.discount_price ?? product.price)}`}>
            <div className="product-thumb">
              {product.thumbnail_url ? (
                <img src={product.thumbnail_url} alt="" loading="lazy" />
              ) : (
                <div className="thumb-placeholder" aria-hidden="true" />
              )}
              {product.discount_price && (
                <span className="product-badge">Diskon</span>
              )}
            </div>
            <div className="product-info">
              <div className="product-seller">
                <span className="avatar">{product.seller_name.charAt(0).toUpperCase()}</span>
                <span>{product.seller_name}</span>
              </div>
              <h3>{product.name}</h3>
              <div className="product-meta">
                <span className="stars" aria-label={`Rating ${product.rating_avg ?? 0} dari 5`}>
                  <Star className="star-icon" fill="currentColor" />
                  {product.rating_avg ? product.rating_avg.toFixed(1) : '-'}
                  <span className="reviews-count">({product.reviews_count})</span>
                </span>
                <span className="sales-count">
                  <ShoppingBag className="sales-icon" />
                  {product.sales_count} terjual
                </span>
              </div>
              <div className="product-price">
                {product.discount_price ? (
                  <>
                    {formatRupiah(product.discount_price)}
                    <small>{formatRupiah(product.price)}</small>
                  </>
                ) : (
                  formatRupiah(product.price)
                )}
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProductSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="product-grid" role="list" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <article key={i} className="product-card skeleton-card">
          <div className="product-thumb skeleton" />
          <div className="product-info">
            <div className="skeleton" style={{ height: 16, width: '40%' }} />
            <div className="skeleton" style={{ height: 18, width: '80%' }} />
            <div className="skeleton" style={{ height: 18, width: '60%' }} />
            <div className="skeleton" style={{ height: 12, width: '100%' }} />
            <div className="skeleton" style={{ height: 20, width: '50%' }} />
          </div>
        </article>
      ))}
    </div>
  );
}