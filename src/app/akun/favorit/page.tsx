import { getWishlistItems, toggleWishlistAction } from '@/app/actions/buyer';
import { formatRupiah } from '@/lib/format';
import { Star, ShoppingBag } from 'lucide-react';

export default async function WishlistPage() {
  const { items, error } = await getWishlistItems();

  if (error) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header"><h1>Favorit</h1></header>
        <div className="error-state"><h2>Gagal memuat favorit</h2><p>{error}</p></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Daftar Favorit</h1>
        <p>Produk yang Anda simpan untuk nanti.</p>
      </header>

      {items.length > 0 ? (
        <div className="product-grid">
          {items.map((item: any) => {
            const product = item.products as any;
            const price = product.discount_price ?? product.price;
            return (
              <article key={item.id} className="product-card">
                <form action={toggleWishlistAction} method="post" style={{ display: 'inline' }}>
                  <input name="productId" type="hidden" defaultValue={product.id} />
                  <button type="submit" className="remove-wishlist" aria-label="Hapus dari favorit"><Star size={14} fill="currentColor" /></button>
                </form>
                <a href={`/produk/${product.slug}`} className="product-link">
                  <div className="product-thumb">
                    {product.thumbnail_url ? <img src={product.thumbnail_url} alt="" loading="lazy" /> : <div className="thumb-placeholder" aria-hidden="true" />}
                  </div>
                  <div className="product-info">
                    <div className="product-seller">
                      <span className="avatar">{product.seller_name?.charAt(0).toUpperCase() ?? '?'}</span>
                      <span>{product.seller_name}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <div className="product-price">{formatRupiah(price)}</div>
                  </div>
                </a>
                <a href="/akun/keranjang" className="button button-outline button-sm button-block">Masukkan ke Keranjang</a>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon"><Star aria-hidden="true" /></div>
          <h2>Belum ada favorit</h2>
          <p>Simpan produk yang Anda sukai untuk ditemukan nanti.</p>
          <a href="/jelajah" className="button button-primary">Jelajahi Produk</a>
        </div>
      )}
    </div>
  );
}
