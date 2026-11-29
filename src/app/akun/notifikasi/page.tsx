import Link from 'next/link';

export default function NotificationsPage() {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Notifikasi</h1>
        <p>Kelola pemberitahuan dari MrMarket.</p>
      </header>

      <div className="settings-form">
        <div className="settings-section">
          <h3>Notifikasi Pesanan</h3>
          <p>Terima pemberitahuan saat status pesanan berubah.</p>
        </div>
        <div className="settings-section">
          <h3>Notifikasi Pembayaran</h3>
          <p>Terima pemberitahuan saat pembayaran dikonfirmasi atau gagal.</p>
        </div>
        <div className="settings-section">
          <h3>Notifikasi Promosi</h3>
          <p>Terima informasi tentang produk dan penawaran baru.</p>
        </div>
      </div>
    </div>
  );
}
