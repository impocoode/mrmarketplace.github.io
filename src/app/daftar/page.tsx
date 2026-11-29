import Link from 'next/link';
import { AuthForm } from '@/components/auth-form';

export const metadata = { title: 'Buat akun' };
export default function RegisterPage() {
  return <main className="auth-page"><section className="auth-card"><Link href="/" className="brand"><span className="brand-mark">M</span> MrMarket</Link><h1>Bergabung dengan MrMarket</h1><p>Buat akun untuk menemukan atau menjual produk digital.</p><AuthForm submitLabel="Buat akun" mode="register"/><div className="auth-foot">Sudah punya akun? <Link href="/login">Masuk</Link></div><Link className="auth-back" href="/">Kembali ke beranda</Link></section></main>;
}
