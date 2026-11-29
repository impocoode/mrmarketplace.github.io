export const metadata = { title: 'Kebijakan Privasi' };

export default function PrivacyPage() {
  const lastUpdated = '1 Januari 2025';

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Kebijakan Privasi</h1>
        <p>Terakhir diperbarui: {lastUpdated}</p>
      </section>

      <section className="section legal-content">
        <article>
          <section>
            <h2>1. Pengantar</h2>
            <p>
              MrMarket ("kami", "kita", "Platform") berkomitmen melindungi privasi Anda. Kebijakan ini menjelaskan
              data apa yang kami kumpulkan, bagaimana kami menggunakannya, dan hak Anda atas data tersebut.
            </p>
          </section>

          <section>
            <h2>2. Data yang Kami Kumpulkan</h2>
            <h3>Data Akun</h3>
            <ul>
              <li>Nama lengkap, alamat email, nomor telepon (opsional).</li>
              <li>Kata sandi (disimpan sebagai hash bcrypt, tidak pernah dilihat staf).</li>
              <li>Foto profil (opsional).</li>
            </ul>
            <h3>Data Penjual</h3>
            <ul>
              <li>Identitas (KTP/NIK untuk verifikasi), NPWP (opsional).</li>
              <li>Data rekening bank untuk pencairan dana.</li>
              <li>Informasi toko (nama, deskripsi, logo, banner).</li>
            </ul>
            <h3>Data Transaksi</h3>
            <ul>
              <li>Riwayat pembelian/penjualan, item, jumlah, status pembayaran.</li>
              <li>Data pembayaran (tokenisasi oleh payment gateway, tidak disimpan nomor kartu/rekening penuh).</li>
            </ul>
            <h3>Data Teknis & Penggunaan</h3>
            <ul>
              <li>Alamat IP, tipe browser, sistem operasi, halaman yang dikunjungi, timestamp.</li>
              <li>Cookie dan teknologi serupa untuk analitik, keamanan, dan preferensi.</li>
            </ul>
          </section>

          <section>
            <h2>3. Tujuan Penggunaan Data</h2>
            <ul>
              <li>Menyediakan dan mengoperasikan Platform (autentikasi, transaksi, unduh produk).</li>
              <li>Memproses pembayaran dan pencairan dana melalui payment gateway.</li>
              <li>Verifikasi identitas dan pencegahan penipuan (KYC/AML).</li>
              <li>Mengirim notifikasi transaksi, keamanan, dan promosi (dengan consent).</li>
              <li>Meningkatkan Platform melalui analitik anonim.</li>
              <li>Memenuhi kewajiban hukum (pajak, laporan keuangan, permintaan otoritas).</li>
            </ul>
          </section>

          <section>
            <h2>4. Berbagi Data</h2>
            <p>Kami tidak menjual data pribadi. Data dibagi hanya dengan:</p>
            <ul>
              <li><strong>Payment Gateway (Midtrans/Xendit):</strong> untuk memproses pembayaran.</li>
              <li><strong>Email Provider (Resend):</strong> untuk mengirim email transaksional.</li>
              <li><strong>Supabase:</strong> sebagai infrastruktur database dan auth (processor).</li>
              <li><strong>Otoritas Hukum:</strong> jika diwajibkan oleh hukum atau proses hukum.</li>
              <li><strong>Penjual/Pembeli:</strong> data minimal yang diperlukan untuk transaksi (nama, email, detail pesanan).</li>
            </ul>
          </section>

          <section>
            <h2>5. Keamanan Data</h2>
            <ul>
              <li>Enkripsi TLS 1.2+ untuk data dalam transit.</li>
              <li>Enkripsi AES-256 untuk data sensitif di database (Supabase).</li>
              <li>Hash bcrypt untuk kata sandi.</li>
              <li>Row Level Security (RLS) memastikan isolasi data antar pengguna.</li>
              <li>Audit log untuk akses administratif sensitif.</li>
            </ul>
          </section>

          <section>
            <h2>6. Retensi Data</h2>
            <ul>
              <li>Data akun: selama akun aktif + 5 tahun setelah penghapusan (kewajiban hukum).</li>
              <li>Data transaksi: 10 tahun (kewajiban perpajakan dan keuangan Indonesia).</li>
              <li>Log keamanan: 2 tahun.</li>
              <li>Data analitik anonim: tidak terbatas.</li>
            </ul>
          </section>

          <section>
            <h2>7. Hak Anda (PDPA Indonesia / UU PDP)</h2>
            <p>Anda berhak:</p>
            <ul>
              <li>Mengakses dan memperbaiki data pribadi Anda.</li>
              <li>Menghapus data (kecuali yang wajib dipertahankan hukum).</li>
              <li>Membatasi atau menolak pemrosesan tertentu.</li>
              <li>Meminta portabilitas data dalam format standar.</li>
              <li>Menarik consent untuk pemrosesan berbasis consent.</li>
              <li>Mengajukan keluhan ke Kominfo jika hak Anda dilanggar.</li>
            </ul>
            <p>Ajukan permintaan via <a href="mailto:privacy@mrmarket.id">privacy@mrmarket.id</a>.</p>
          </section>

          <section>
            <h2>8. Cookie & Teknologi Serupa</h2>
            <ul>
              <li><strong>Esensial:</strong> sesi, keamanan, preferensi bahasa/mata uang (tidak bisa dinonaktifkan).</li>
              <li><strong>Analitik:</strong> pengukuran penggunaan anonim (opt-in).</li>
              <li><strong>Fungsional:</strong> keranjang, wishlist, recently viewed.</li>
            </ul>
            <p>Kelola preferensi di pengaturan browser atau banner cookie.</p>
          </section>

          <section>
            <h2>9. Transfer Data Internasional</h2>
            <p>
              Server utama di Singapura (Supabase/Vercel). Transfer dilindungi oleh klausul standar dan keputusan
              adekuasi yang berlaku. Data tidak dipindahkan ke negara tanpa perlindungan yang memadai.
            </p>
          </section>

          <section>
            <h2>10. Privasi Anak</h2>
            <p>Platform tidak ditujukan untuk anak di bawah 17 tahun. Kami tidak sengaja mengumpulkan data anak.
              Jika Anda percaya kami memiliki data anak, hubungi kami untuk penghapusan segera.
            </p>
          </section>

          <section>
            <h2>11. Perubahan Kebijakan</h2>
            <p>Perubahan material diberitahukan 30 hari sebelumnya via email/notifikasi. Penggunaan berkelanjutan = penerimaan.</p>
          </section>

          <section>
            <h2>12. Kontak DPO</h2>
            <p>Data Protection Officer: <a href="mailto:dpo@mrmarket.id">dpo@mrmarket.id</a></p>
          </section>
        </article>
      </section>
    </main>
  );
}