import Link from 'next/link';

export default function SecurityPage() {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Pengaturan Keamanan</h1>
        <p>Kelola kata sandi dan sesi akun Anda.</p>
      </header>

      <div className="settings-form">
        <div className="settings-section">
          <h3>Kata Sandi</h3>
          <p>Ubah kata sandi secara berkala untuk menjaga keamanan akun.</p>
          <a href="#" className="button button-primary">Ubah Kata Sandi</a>
        </div>
        <div className="settings-section">
          <h3>Sesi Aktif</h3>
          <p>Tidak ada sesi aktif di perangkat lain.</p>
        </div>
        <div className="settings-section">
          <h3>Verifikasi Dua Langkah</h3>
          <p>Fitur verifikasi dua langkah akan segera hadir.</p>
        </div>
      </div>
    </div>
  );
}
