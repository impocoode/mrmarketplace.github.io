import { getDownloads } from '@/app/actions/buyer';
import { formatRupiah } from '@/lib/format';
import { Download } from 'lucide-react';

export default async function DownloadsPage() {
  const { downloads, error } = await getDownloads();

  if (error) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header"><h1>Unduhan</h1></header>
        <div className="error-state"><h2>Gagal memuat unduhan</h2><p>{error}</p></div>
      </div>
    );
  }

  const availableDownloads = downloads.filter((d: any) => d.orders?.payment_status === 'paid' && d.orders?.status === 'completed');

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Pusat Unduhan</h1>
        <p>Unduh file digital yang telah Anda beli.</p>
      </header>

      {availableDownloads.length > 0 ? (
        <table className="downloads-table">
          <thead>
            <tr>
              <th>Produk</th>
              <th className="text-center">Pesanan</th>
              <th className="text-center">Tanggal</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {availableDownloads.map((item: any) => (
              <tr key={item.id}>
                <td>{item.products?.name}</td>
                <td className="text-center">{item.orders?.order_number}</td>
                <td className="text-center">{item.downloaded_at ? formatRupiah(0) : '-'}</td>
                <td className="text-center">
                  <a href={item.products?.file_url || '#'} className="button button-secondary button-sm" download>Unduh</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-state">
          <div className="empty-icon"><Download aria-hidden="true" /></div>
          <h2>Belum ada unduhan</h2>
          <p>File digital akan tersedia setelah pesanan selesai dan pembayaran dikonfirmasi.</p>
          <a href="/akun/pesanan" className="button button-primary">Lihat Pesanan</a>
        </div>
      )}
    </div>
  );
}
