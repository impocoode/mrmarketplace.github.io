import Link from 'next/link';

export default function SupportPage() {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Dukungan</h1>
        <p>Ajukan tiket dukungan atau lihat riwayat tiket Anda.</p>
      </header>

      <div className="settings-form">
        <div className="settings-section">
          <h3>Buat Tiket Baru</h3>
          <p>Butuh bantuan? Ajukan tiket dukungan kepada tim kami.</p>
          <a href="/dukungan" className="button button-primary">Ajukan Tiket</a>
        </div>
        <div className="settings-section">
          <h3>Tiket Terbaru</h3>
          <p>Belum ada tiket dukungan.</p>
        </div>
      </div>
    </div>
  );
}
