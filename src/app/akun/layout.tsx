import Link from 'next/link';
import { signOutAction } from '@/app/actions/auth';

export default function BuyerDashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar" aria-label="Navigasi dashboard pembeli">
        <Link href="/akun" className="sidebar-brand"><span className="brand-mark">M</span> MrMarket</Link>
        <nav className="sidebar-nav">
          <Link href="/akun" className="nav-link">Ringkasan</Link>
          <Link href="/akun/keranjang" className="nav-link">Keranjang</Link>
          <Link href="/akun/pesanan" className="nav-link">Pesanan</Link>
          <Link href="/akun/unduhan" className="nav-link">Unduhan</Link>
          <Link href="/akun/favorit" className="nav-link">Favorit</Link>
          <Link href="/akun/profil" className="nav-link">Profil</Link>
          <Link href="/akun/keamanan" className="nav-link">Keamanan</Link>
          <Link href="/akun/notifikasi" className="nav-link">Notifikasi</Link>
          <Link href="/akun/dukungan" className="nav-link">Dukungan</Link>
        </nav>
        <div className="sidebar-footer">
          <form action={signOutAction} method="post" className="logout-form">
            <button type="submit" className="nav-link nav-link-logout">Keluar</button>
          </form>
        </div>
      </aside>
      <div className="dashboard-content">{children}</div>
      <nav className="mobile-bottom-nav" aria-label="Navigasi seluler">
        <a href="/" className="nav-item"><span className="nav-icon">Beranda</span></a>
        <a href="/jelajah" className="nav-item"><span className="nav-icon">Jelajah</span></a>
        <a href="/akun/keranjang" className="nav-item"><span className="nav-icon">Keranjang</span></a>
        <a href="/akun" className="nav-item active"><span className="nav-icon">Akun</span></a>
      </nav>
    </div>
  );
}
