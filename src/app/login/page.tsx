import Link from 'next/link';
import { AuthForm } from '@/components/auth-form';

export const metadata = { title: 'Masuk' };
export default function LoginPage() {
  return <main className="auth-page"><section className="auth-card"><Link href="/" className="brand"><span className="brand-mark">M</span> MrMarket</Link><h1>Selamat datang kembali</h1><p>Masuk untuk melanjutkan ke akun marketplace Anda.</p><AuthForm submitLabel="Masuk" mode="login"/><div className="auth-foot">Belum punya akun? <Link href="/daftar">Daftar gratis</Link></div><Link className="auth-back" href="/">Kembali ke beranda</Link></section></main>;
}
