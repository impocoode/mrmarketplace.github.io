import { getCurrentUser } from '@/lib/auth/authorization';

export default async function ProfilePage() {
  const { user, error } = await getCurrentUser();

  if (error) {
    return (
      <div className="dashboard-page">
        <header className="dashboard-header"><h1>Profil</h1></header>
        <div className="error-state"><h2>Gagal memuat profil</h2><p>{error}</p></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Pengaturan Profil</h1>
        <p>Kelola informasi akun Anda.</p>
      </header>

      <div className="settings-form">
        <div className="settings-section">
          <h3>Informasi Akun</h3>
          <div className="field">
            <label>Nama lengkap</label>
            <p>{user?.user_metadata?.full_name ?? '-'}</p>
          </div>
          <div className="field">
            <label>Email</label>
            <p>{user?.email ?? '-'}</p>
          </div>
          <div className="field">
            <label>Role</label>
            <p>Pembeli</p>
          </div>
        </div>
        <div className="settings-section">
          <h3>Preferensi</h3>
          <div className="field">
            <label>Bahasa</label>
            <p>Indonesia</p>
          </div>
          <div className="field">
            <label>Mata uang</label>
            <p>IDR (Rupiah)</p>
          </div>
          <div className="field">
            <label>Zona waktu</label>
            <p>Asia/Jakarta</p>
          </div>
        </div>
      </div>
    </div>
  );
}
