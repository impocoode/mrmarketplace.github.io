import { getCartItems, updateCartItemAction, removeFromCartAction } from '@/app/actions/buyer';
import { formatRupiah } from '@/lib/format';
import { ShoppingCart } from 'lucide-react';

export default async function CartPage() {
  const { items, total, error } = await getCartItems();

  if (error) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header"><h1>Keranjang</h1></header>
        <div className="error-state"><h2>Gagal memuat keranjang</h2><p>{error}</p></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Keranjang Belanja</h1>
        <p>Review item yang ingin Anda beli.</p>
      </header>

      {items.length > 0 ? (
        <form action={updateCartItemAction} className="cart-form" noValidate>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th className="text-center">Harga</th>
                <th className="text-center">Kuantitas</th>
                <th className="text-center">Subtotal</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item: any) => {
                const product = item.products as any;
                const price = product.discount_price ?? product.price;
                const subtotal = price * item.quantity;
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="cart-row-product">
                        <div className="cart-thumb">
                          {product.thumbnail_url ? <img src={product.thumbnail_url} alt="" loading="lazy" /> : <div className="thumb-placeholder" aria-hidden="true" />}
                        </div>
                        <div>
                          <p>{product.name}</p>
                          <small>{product.category_name}</small>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">{formatRupiah(price)}</td>
                    <td className="text-center">
                      <input
                        name="quantity"
                        type="number"
                        defaultValue={item.quantity}
                        min="1"
                        max="99"
                        className="quantity-input"
                      />
                      <input name="cartItemId" type="hidden" defaultValue={item.id} />
                    </td>
                    <td className="text-center">{formatRupiah(subtotal)}</td>
                    <td className="text-center">
                      <button type="submit" className="button button-secondary button-sm">Update</button>
                      <form action={removeFromCartAction} method="post" style={{ display: 'inline', marginLeft: 8 }}>
                        <input name="cartItemId" type="hidden" defaultValue={item.id} />
                        <button type="submit" className="button button-outline button-sm">Hapus</button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="cart-summary">
            <div className="summary-row"><span>Total</span><span>{formatRupiah(total)}</span></div>
            <a href="/checkout" className="button button-primary button-block">Checkout Sekarang</a>
          </div>
        </form>
      ) : (
        <div className="empty-state">
          <div className="empty-icon"><ShoppingCart aria-hidden="true" /></div>
          <h2>Keranjang kosong</h2>
          <p>Belum ada item di keranjang belanja Anda.</p>
          <a href="/jelajah" className="button button-primary">Mulai Belanja</a>
        </div>
      )}
    </div>
  );
}
