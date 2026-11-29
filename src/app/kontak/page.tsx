'use client';

import { useActionState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import { contactSchema } from '@/lib/schemas/contact';

export const metadata = { title: 'Hubungi Kami' };

interface ContactState {
  error?: string;
  success?: string;
}

async function submitContactAction(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  };
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }
  // In production, this would call an API route to send email via Resend
  // For now, simulate success
  await new Promise((r) => setTimeout(r, 1000));
  return { success: 'Pesan Anda telah terkirim. Tim kami akan merespons dalam 1×24 jam.' };
}

export default function ContactPage() {
  const [state, formAction] = useActionState(submitContactAction, { error: undefined, success: undefined });
  const isPending = typeof state === 'object' && state !== null && 'pending' in state;

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Hubungi Kami</h1>
        <p>Butuh bantuan? Tim dukungan kami siap membantu Anda.</p>
      </section>

      <section className="section contact-layout">
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon"><Mail className="icon" /></div>
            <h3>Email</h3>
            <p>support@mrmarket.id</p>
            <p className="muted">Balasan dalam 1×24 jam kerja</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><Phone className="icon" /></div>
            <h3>Telepon</h3>
            <p>+62 21 1234 5678</p>
            <p className="muted">Senin–Jumat, 09:00–17:00 WIB</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><MapPin className="icon" /></div>
            <h3>Kantor</h3>
            <p>Jl. Sudirman No. 123</p>
            <p className="muted">Jakarta Pusat, DKI Jakarta</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon"><Clock className="icon" /></div>
            <h3>Jam Operasional</h3>
            <p>Senin–Jumat: 09:00–17:00 WIB</p>
            <p className="muted">Sabtu–Minggu: Tutup</p>
          </div>
        </div>

        <form action={formAction} className="contact-form" noValidate>
          <h2>Kirim Pesan</h2>
          {state.error && <div className="alert alert-error" role="alert">{state.error}</div>}
          {state.success && <div className="alert alert-success" role="status">{state.success}</div>}

          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Nama Lengkap</label>
              <input id="name" name="name" type="text" required disabled={isPending} placeholder="Nama Anda" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required disabled={isPending} placeholder="email@contoh.com" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="subject">Subjek</label>
            <select id="subject" name="subject" required disabled={isPending}>
              <option value="">Pilih subjek</option>
              <option value="general">Pertanyaan Umum</option>
              <option value="technical">Masalah Teknis</option>
              <option value="billing">Pembayaran & Tagihan</option>
              <option value="seller">Menjadi Penjual</option>
              <option value="partnership">Kerjasama</option>
              <option value="other">Lainnya</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">Pesan</label>
            <textarea id="message" name="message" rows={5} required disabled={isPending} placeholder="Tulis pesan Anda di sini..." />
          </div>

          <button type="submit" className="button button-primary button-block" disabled={isPending}>
            {isPending ? <Loader2 className="spinner" /> : <>Kirim Pesan <Send className="icon" /></>}
          </button>
        </form>
      </section>
    </main>
  );
}