import Link from 'next/link';

export default function NotFound() {
  return <main className="shell" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}><div><p style={{ color: '#2563eb', fontWeight: 700 }}>404 · Halaman tidak ditemukan</p><h1 style={{ fontSize: 34, letterSpacing: -1 }}>Sepertinya halaman ini belum ada.</h1><p style={{ color: '#6b7280' }}>Periksa kembali alamat atau kembali ke halaman utama MrMarket.</p><Link href="/" className="button button-primary">Kembali ke beranda</Link></div></main>;
}
