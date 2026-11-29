import Link from 'next/link';

export const metadata = { title: 'Tentang MrMarket' };

export default function AboutPage() {
  return (
    <main className="shell">
      <section className="page-header">
        <h1>Tentang MrMarket</h1>
        <p>Everything Digital, One Marketplace.</p>
      </section>

      <section className="section about-content">
        <article>
          <h2>Misi Kami</h2>
          <p>
            MrMarket hadir untuk menghubungkan kreator digital Indonesia dengan pembeli yang mencari aset berkualitas.
            Kami percaya bahwa setiap kreator berhak mendapatkan penghargaan adil atas karya mereka, dan setiap pembeli
            berhak mendapatkan produk digital yang aman, terverifikasi, dan siap pakai.
          </p>

          <h2>Yang Kami Tawarkan</h2>
          <ul>
            <li><strong>Template Website</strong> — Siap pakai untuk bisnis, portfolio, e-commerce, dan lainnya.</li>
            <li><strong>UI Kits & Desain</strong> — Komponen, sistem desain, dan kit antarmuka untuk pengembang.</li>
            <li><strong>Digital Assets</strong> — Ikon, ilustrasi, foto stok, font, dan aset kreatif lainnya.</li>
            <li><strong>E-book & Dokumen</strong> — Panduan, template dokumen, dan materi pembelajaran digital.</li>
            <li><strong>Software & Lisensi</strong> — Aplikasi, plugin, skrip, dan lisensi resmi dari pengembang.</li>
            <li><strong>File Kreatif</strong> — Proyek desain, video, audio, dan file sumber yang dapat diedit.</li>
            <li><strong>Layanan Digital</strong> — Jasa desain, pengembangan, konsultasi, dan layanan kreatif lainnya.</li>
          </ul>

          <h2>Mengapa MrMarket?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Transaksi Aman</h3>
              <p>Sistem escrow dan verifikasi pembayaran melindungi pembeli dan penjual.</p>
            </div>
            <div className="feature-card">
              <h3>Unduh Instan</h3>
              <p>Produk digital tersedia segera setelah pembayaran dikonfirmasi.</p>
            </div>
            <div className="feature-card">
              <h3>Penjual Terverifikasi</h3>
              <p>Proses verifikasi ketat memastikan kredibilitas setiap toko.</p>
            </div>
            <div className="feature-card">
              <h3>Dukungan Lokal</h3>
              <p>Tim dukungan berbahasa Indonesia siap membantu kapan saja.</p>
            </div>
            <div className="feature-card">
              <h3>Komisi Adil</h3>
              <p>Struktur komisi transparan yang menguntungkan kreator.</p>
            </div>
            <div className="feature-card">
              <h3>Lisensi Jelas</h3>
              <p>Setiap produk menyertakan informasi lisensi yang mudah dipahami.</p>
            </div>
          </div>

          <h2>Komunitas Kami</h2>
          <p>
            MrMarket dibangun oleh dan untuk komunitas kreatif Indonesia. Kami berkomitmen untuk menciptakan ekosistem
            yang sehat, di mana kreator dapat berkembang dan pembeli mendapatkan nilai terbaik.
          </p>
        </article>

        <aside className="about-sidebar">
          <div className="sidebar-card">
            <h3>Statistik Platform</h3>
            <dl className="stats-list">
              <dt>Produk Aktif</dt><dd>0+</dd>
              <dt>Penjual Terverifikasi</dt><dd>0+</dd>
              <dt>Pembeli Puas</dt><dd>0+</dd>
              <dt>Transaksi Bulanan</dt><dd>0+</dd>
            </dl>
          </div>
          <div className="sidebar-card">
            <h3>Bergabung Sebagai Penjual</h3>
            <p>Mulailah menjual karya digital Anda hari ini.</p>
            <Link href="/daftar-penjual" className="button button-primary button-block">Daftar Sekarang</Link>
          </div>
        </aside>
      </section>
    </main>
  );
}