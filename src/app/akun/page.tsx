import { getOrders, getCartItems } from '@/app/actions/buyer';
import { formatRupiah } from '@/lib/format';
import { Package, ShoppingCart, CheckCircle, Clock } from 'lucide-react';

export default async function DashboardPage() {
  const [ordersResult, cartResult] = await Promise.all([getOrders(), getCartItems()]);

  const recentOrders = ordersResult.orders?.slice(0, 5) ?? [];
  const cartItems = cartResult.items ?? [];
  const cartTotal = cartResult.total ?? 0;

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Dashboard Pembeli</h1>
        <p>Selamat datang kembali di MrMarket.</p>
      </header>

      <div className="dashboard-grid stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><Package aria-hidden="true" /></div>
          <h3>Pesanan</h3>
          <p className="stat-value">{ordersResult.orders?.length ?? 0}</p>
          <p className="stat-sub">Total pesanan Anda</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><ShoppingCart aria-hidden="true" /></div>
          <h3>Di Keranjang</h3>
          <p className="stat-value">{cartItems.length}</p>
          <p className="stat-sub">{formatRupiah(cartTotal)}</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><CheckCircle aria-hidden="true" /></div>
          <h3>Selesai</h3>
          <p className="stat-value">
            {recentOrders.filter((o: any) => o.status === 'completed').length}
          </p>
          <p className="stat-sub">Pesanan selesai</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><Clock aria-hidden="true" /></div>
          <h3>Pending</h3>
          <p className="stat-value">
            {recentOrders.filter((o: any) => o.payment_status === 'pending').length}
          </p>
          <p className="stat-sub">Menunggu pembayaran</p>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-head">
          <h2>Pesanan Terbaru</h2>
          <a href="/akun/pesanan" className="text-link">Lihat semua</a>
        </div>
        {recentOrders.length > 0 ? (
          <div className="order-list">
            {recentOrders.map((order: any) => (
              <article key={order.id} className="order-card">
                <div className="order-meta">
                  <span className="order-number">{order.order_number}</span>
                  <span className="order-date">{new Date(order.created_at).toLocaleDateString('id-ID', { dateStyle: 'medium' })}</span>
                </div>
                <div className="order-items">
                  {order.order_items?.slice(0, 2).map((item: any) => (
                    <span key={item.id} className="item-chip">{item.products?.name}</span>
                  ))}
                  {order.order_items?.length > 2 && <span className="item-chip">+{order.order_items.length - 2} lainnya</span>}
                </div>
                <div className="order-total">{formatRupiah(order.total_amount)}</div>
                <span className={`order-status order-status-${order.status}`}>{order.status}</span>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><Package aria-hidden="true" /></div>
            <h2>Belum ada pesanan</h2>
            <p>Mulai berbelanja di MrMarket.</p>
            <a href="/jelajah" className="button button-primary">Jelajahi Produk</a>
          </div>
        )}
      </section>

      {cartItems.length > 0 && (
        <section className="dashboard-section">
          <div className="section-head">
            <h2>Keranjang Belanja</h2>
            <a href="/akun/keranjang" className="text-link">Lihat keranjang</a>
          </div>
          <div className="cart-preview">
            {cartItems.slice(0, 3).map((item: any) => {
              const product = item.products as any;
              const price = product.discount_price ?? product.price;
              return (
                <article key={item.id} className="cart-item">
                  <div className="cart-thumb">
                    {product.thumbnail_url ? <img src={product.thumbnail_url} alt="" loading="lazy" /> : <div className="thumb-placeholder" aria-hidden="true" />}
                  </div>
                  <div className="cart-info">
                    <h4>{product.name}</h4>
                    <p>x{item.quantity}</p>
                  </div>
                  <div className="cart-price">{formatRupiah(price * item.quantity)}</div>
                </article>
              );
            })}
            <div className="cart-footer">
              <span>Total</span>
              <span>{formatRupiah(cartTotal)}</span>
            </div>
            <a href="/akun/keranjang" className="button button-primary button-block">Lanjutkan Checkout</a>
          </div>
        </section>
      )}
    </div>
  );
}
