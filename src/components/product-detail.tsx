import { formatRupiah } from '@/lib/format';
import { Star, ShoppingBag, Tag, FileText, Download, Shield } from 'lucide-react';
import Link from 'next/link';
import type { ProductCard } from '@/lib/schemas/catalog';

interface ProductDetailProps {
  product: ProductCard;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const currentPrice = product.discount_price ?? product.price;
  const hasDiscount = product.discount_price !== null && product.discount_price < product.price;
  const discountPercent = hasDiscount ? Math.round((1 - product.discount_price! / product.price) * 100) : 0;

  return (
    <article className="product-detail">
      <div className="product-gallery">
        {product.thumbnail_url ? (
          <img src={product.thumbnail_url} alt={product.name} className="main-image" />
        ) : (
          <div className="main-image placeholder" aria-hidden="true" />
        )}
      </div>

      <div className="product-summary">
        <div className="product-meta-top">
          <Link href={`/kategori/${product.category_slug}`} className="category-tag">
            <Tag className="icon" /> {product.category_name}
          </Link>
          {product.is_featured && <span className="featured-badge">Unggulan</span>}
        </div>

        <h1>{product.name}</h1>

        <div className="product-rating">
          <div className="rating-score">
            <Star className="star-filled" fill="currentColor" />
            <span className="score">{product.rating_avg ? product.rating_avg.toFixed(1) : '—'}</span>
            <span className="count">({product.reviews_count} ulasan)</span>
          </div>
          <div className="sales-count">
            <ShoppingBag className="icon" /> {product.sales_count} terjual
          </div>
        </div>

        <div className="product-price-block">
          {hasDiscount ? (
            <>
              <span className="current-price">{formatRupiah(currentPrice)}</span>
              <span className="original-price">{formatRupiah(product.price)}</span>
              <span className="discount-badge">-{discountPercent}%</span>
            </>
          ) : (
            <span className="current-price">{formatRupiah(currentPrice)}</span>
          )}
        </div>

        <div className="seller-info">
          <Link href={`/toko/${product.seller_slug}`} className="seller-link">
            <span className="seller-avatar">{product.seller_name.charAt(0).toUpperCase()}</span>
            <div>
              <span className="seller-label">Dijual oleh</span>
              <span className="seller-name">{product.seller_name}</span>
            </div>
          </Link>
          <Link href={`/toko/${product.seller_slug}`} className="button button-secondary">Lihat Toko</Link>
        </div>

        <div className="product-actions">
          <button className="button button-primary button-lg" disabled>
            <Download className="icon" /> Beli Sekarang
          </button>
          <button className="button button-secondary button-lg" disabled>
            <FileText className="icon" /> Tambah ke Keranjang
          </button>
        </div>

        <div className="product-guarantees">
          <div className="guarantee"><Shield className="icon" /><span>Transaksi Aman</span></div>
          <div className="guarantee"><Download className="icon" /><span>Unduh Instan</span></div>
          <div className="guarantee"><FileText className="icon" /><span>Lisensi Resmi</span></div>
        </div>

        <dl className="product-specs">
          <div><dt>Kategori</dt><dd>{product.category_name}</dd></div>
          <div><dt>Penjual</dt><dd><Link href={`/toko/${product.seller_slug}`}>{product.seller_name}</Link></dd></div>
          <div><dt>Terjual</dt><dd>{product.sales_count} kali</dd></div>
          <div><dt>Rating</dt><dd>{product.rating_avg ? product.rating_avg.toFixed(1) : 'Belum ada rating'} ({product.reviews_count} ulasan)</dd></div>
          <div><dt>Dibuat</dt><dd>{new Date(product.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</dd></div>
        </dl>
      </div>

      <div className="product-description">
        <h2>Deskripsi Produk</h2>
        <div className="description-content" dangerouslySetInnerHTML={{ __html: product.description.replace(/\n/g, '<br>') }} />
      </div>
    </article>
  );
}