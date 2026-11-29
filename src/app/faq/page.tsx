export const metadata = { title: 'Pertanyaan Umum (FAQ)' };

const faqs = [
  {
    q: 'Apa itu MrMarket?',
    a: 'MrMarket adalah marketplace digital multi-vendor yang menghubungkan kreator independen Indonesia dengan pembeli yang mencari aset digital berkualitas seperti template, UI kits, e-book, software, dan layanan digital.',
  },
  {
    q: 'Bagaimana cara membeli produk?',
    a: 'Temukan produk yang diinginkan, klik "Beli Sekarang", lengkapi pembayaran melalui metode yang tersedia (QRIS, Virtual Account, E-wallet, Transfer Bank), dan unduh produk secara instan setelah pembayaran dikonfirmasi.',
  },
  {
    q: 'Metode pembayaran apa yang didukung?',
    a: 'Kami mendukung QRIS, Virtual Account (BCA, BNI, BRI, Mandiri, dll), E-wallet (GoPay, ShopeePay, Dana, OVO), dan Transfer Bank melalui integrasi dengan Midtrans dan Xendit.',
  },
  {
    q: 'Apakah pembayaran aman?',
    a: 'Ya. Kami menggunakan payment gateway terpercaya (Midtrans/Xendit) yang bersertifikasi PCI-DSS. Data kartu dan rekening Anda tidak pernah menyentuh server kami. Transaksi dilindungi enkripsi TLS 1.2+.',
  },
  {
    q: 'Bagaimana cara mengunduh produk yang sudah dibeli?',
    a: 'Setelah pembayaran terverifikasi, produk tersedia di "Pusat Unduh" di dashboard pembeli. Anda dapat mengunduh kapan saja selama produk masih aktif.',
  },
  {
    q: 'Apa kebijakan refund MrMarket?',
    a: 'Refund tersedia untuk produk yang rusak, tidak sesuai deskripsi, atau lisensi tidak valid. Ajukan melalui tiket dukungan dalam 7 hari setelah pembelian. Kebijakan lengkap di halaman Kebijakan Refund.',
  },
  {
    q: 'Bagaimana cara menjadi penjual?',
    a: 'Daftar akun, ajukan verifikasi penjual di "Seller Center", lengkapi data toko dan verifikasi identitas. Setelah disetujui, Anda dapat menambahkan produk dan mulai menjual.',
  },
  {
    q: 'Berapa komisi platform?',
    a: 'Komisi standar 10% dari harga jual (belum termasuk biaya payment gateway). Komisi dapat bervariasi untuk kategori tertentu atau program promosi. Detail di Pengaturan Komisi.',
  },
  {
    q: 'Kapan dana penjual dicairkan?',
    a: 'Dana dapat ditarik setelah periode pending 7 hari sejak pesanan selesai (untuk mengantisipasi dispute). Penarikan diproses dalam 1–3 hari kerja ke rekening bank terverifikasi.',
  },
  {
    q: 'Apakah produk di MrMarket legal?',
    a: 'Kami mengharuskan penjual hanya menawarkan produk yang mereka hakimi atau berhak menjual kembali. Produk pelanggaran hak cipta akan dihapus dan akun penjual dapat diblokir permanen.',
  },
];

export default function FAQPage() {
  return (
    <main className="shell">
      <section className="page-header">
        <h1>Pertanyaan Umum</h1>
        <p>Temukan jawaban cepat untuk pertanyaan yang sering diajukan.</p>
      </section>

      <section className="section faq-section">
        <div className="faq-grid">
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="faq-cta">
          <p>Tidak menemukan jawaban yang Anda cari?</p>
          <a href="/kontak" className="button button-primary">Hubungi Dukungan</a>
        </div>
      </section>
    </main>
  );
}