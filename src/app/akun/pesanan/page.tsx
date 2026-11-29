import { getOrders } from '@/app/actions/buyer';
import { formatRupiah, formatDate } from '@/lib/format';
import { Package } from 'lucide-react';

export default async function OrdersPage() {
  const { orders, error } = await getOrders();

  if (error) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header"><h1>Pesanan</h1></header>
        <div className="error-state"><h2>Gagal memuat pesanan</h2><p>{error}</p></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Pesanan Saya</h1>
        <p>Riwayat semua transaksi Anda di MrMarket.</p>
      </header>

      {orders.length > 0 ? (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Nomor Pesanan</th>
              <th className="text-center">Tanggal</th>
              <th className="text-center">Total</th>
              <th className="text-center">Status Pembayaran</th>
              <th className="text-center">Status Pesanan</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: any) => (
              <tr key={order.id}>
                <td>{order.order_number}</td>
                <td className="text-center">{formatDate(new Date(order.created_at))}</td>
                <td className="text-center">{formatRupiah(order.total_amount)}</td>
                <td className="text-center"><span className={`badge badge-${order.payment_status}`}>{order.payment_status}</span></td>
                <td className="text-center"><span className={`badge badge-${order.status}`}>{order.status}</span></td>
                <td className="text-center"><a href={`/akun/pesanan/${order.id}`} className="button button-outline button-sm">Detail</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-state">
          <div className="empty-icon"><Package aria-hidden="true" /></div>
          <h2>Belum ada pesanan</h2>
          <p>Mulai berbelanja di MrMarket.</p>
          <a href="/jelajah" className="button button-primary">Jelajahi Produk</a>
        </div>
      )}
    </div>
  );
}
