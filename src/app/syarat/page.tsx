export const metadata = { title: 'Syarat & Ketentuan' };

export default function TermsPage() {
  const lastUpdated = '1 Januari 2025';

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Syarat & Ketentuan Layanan</h1>
        <p>Terakhir diperbarui: {lastUpdated}</p>
      </section>

      <section className="section legal-content">
        <article>
          <section>
            <h2>1. Penerimaan Syarat</h2>
            <p>
              Dengan mengakses dan menggunakan MrMarket ("Platform"), Anda setuju terikat oleh Syarat & Ketentuan ini
              ("Syarat"). Jika Anda tidak setuju, harap tidak menggunakan Platform ini.
            </p>
          </section>

          <section>
            <h2>2. Definisi</h2>
            <dl>
              <dt>"Platform"</dt><dd>MrMarket, situs web dan layanan terkait.</dd>
              <dt>"Penjual"</dt><dd>Pengguna yang menawarkan produk digital di Platform.</dd>
              <dt>"Pembeli"</dt><dd>Pengguna yang membeli produk digital di Platform.</dd>
              <dt>"Produk Digital"</dt><dd>Barang tidak berwujud yang dijual melalui Platform (template, UI kit, e-book, software, dll).</dd>
              <dt>"Konten"</dt><dd>Semua informasi, data, teks, gambar, file, dan materi lain di Platform.</dd>
            </dl>
          </section>

          <section>
            <h2>3. Akun Pengguna</h2>
            <ul>
              <li>Anda harus berusia minimal 17 tahun atau memiliki persetujuan orang tua/wali untuk mendaftar.</li>
              <li>Anda bertanggung jawab menjaga kerahasiaan kredensial akun.</li>
              <li>Satu orang/entitas hanya boleh memiliki satu akun, kecuali ditunjuk otherwise.</li>
              <li>Kami berhak menonaktifkan akun yang melanggar Syarat ini.</li>
            </ul>
          </section>

          <section>
            <h2>4. Peran Penjual</h2>
            <ul>
              <li>Penjual harus lulus verifikasi identitas dan kelayakan toko.</li>
              <li>Penjual menjamin memiliki hak penuh atas Produk Digital yang dijual.</li>
              <li>Penjual bertanggung jawab atas keakuratan deskripsi, harga, dan file produk.</li>
              <li>Produk yang melanggar HAKI, hukum, atau kebijakan Platform akan dihapus.</li>
              <li>Penjual wajib memberikan dukungan dasar bagi produk yang dijual.</li>
            </ul>
          </section>

          <section>
            <h2>5. Pembelian & Lisensi</h2>
            <ul>
              <li>Pembelian memberikan lisensi non-eksklusif, tidak transferable untuk menggunakan Produk Digital sesuai ketentuan lisensi yang tercantum di halaman produk.</li>
              <li>Lisensi standar: penggunaan pribadi/komersial untuk proyek tak terbatas, tidak untuk menjual ulang file asli.</li>
              <li>Lisensi extended (jika tersedia): hak yang lebih luas, lihat detail produk.</li>
              <li>Pembeli tidak boleh mendistribusikan, menyewakan, atau mensublisensikan Produk Digital sebagai file mentah.</li>
            </ul>
          </section>

          <section>
            <h2>6. Pembayaran & Komisi</h2>
            <ul>
              <li>Pembayaran diproses melalui payment gateway mitra (Midtrans/Xendit).</li>
              <li>Platform memotong komisi (standar 10%) + biaya payment gateway sebelum mencairkan ke Penjual.</li>
              <li>Dana Penjual tersedia untuk penarikan setelah periode pending 7 hari.</li>
              <li>Semua nominal dalam Rupiah Indonesia (IDR).</li>
            </ul>
          </section>

          <section>
            <h2>7. Refund & Dispute</h2>
            <ul>
              <li>Refund mengikuti Kebijakan Refund terpisah.</li>
              <li>Dispute diselesaikan melalui sistem tiket dukungan Platform.</li>
              <li>Keputusan Platform bersifat final dan mengikat.</li>
            </ul>
          </section>

          <section>
            <h2>8. Properti Intelektual</h2>
            <ul>
              <li>Konten Platform (kecuali Produk Digital Penjual) dimiliki oleh MrMarket.</li>
              <li>Penjual mempertahankan hak cipta atas Produk Digital mereka.</li>
              <li>Dengan mengunggah produk, Penjual memberikan lisensi kepada Platform untuk menampilkan, memasarkan, dan mendistribusikan produk.</li>
            </ul>
          </section>

          <section>
            <h2>9. Larangan</h2>
            <p>Dilarang keras:</p>
            <ul>
              <li>Menggunakan Platform untuk aktivitas ilegal, penipuan, atau pelanggaran HAKI.</li>
              <li>Mencoba mengakses data pengguna lain tanpa izin.</li>
              <li>Mengganggu keamanan, kestabilan, atau performa Platform.</li>
              <li>Menggunakan bot, scraper, atau alat otomatis tanpa izin tertulis.</li>
              <li>Menyalahgunakan sistem referral, promo, atau voucher.</li>
            </ul>
          </section>

          <section>
            <h2>10. Pembatasan Tanggung Jawab</h2>
            <p>
              Platform disediakan "sebagaimana adanya" tanpa jaminan apapun. MrMarket tidak bertanggung jawab atas:
            </p>
            <ul>
              <li>Kerusakan tidak langsung, insidental, atau konsekuensial.</li>
              <li>Kehilangan data, keuntungan, atau peluang bisnis.</li>
              <li>Tindakan pihak ketiga (payment gateway, hosting, dll).</li>
              <li>Ketidaktersediaan Platform karena pemeliharaan atau force majeure.</li>
            </ul>
          </section>

          <section>
            <h2>11. Indemnifikasi</h2>
            <p>
              Anda setuju mengindemnifikasi dan membebaskan MrMarket, afiliasi, karyawan, dan mitra dari klaim, kerugian,
              dan biaya (termasuk biaya hukum) yang timbul dari pelanggaran Syarat ini oleh Anda.
            </p>
          </section>

          <section>
            <h2>12. Perubahan Syarat</h2>
            <p>
              Kami dapat memperbarui Syarat ini kapan saja. Perubahan material akan diberitahukan via email atau notifikasi
              Platform 30 hari sebelum berlaku. Penggunaan berkelanjutan berarti penerimaan Syarat baru.
            </p>
          </section>

          <section>
            <h2>13. Hukum Berlaku & Yurisdiksi</h2>
            <p>
              Syarat ini diatur oleh hukum Republik Indonesia. Sengketa diselesaikan melalui musyawarah, dan jika gagal,
              melalui Pengadilan Negeri Jakarta Pusat.
            </p>
          </section>

          <section>
            <h2>14. Kontak</h2>
            <p>Pertanyaan tentang Syarat ini: <a href="mailto:legal@mrmarket.id">legal@mrmarket.id</a></p>
          </section>
        </article>
      </section>
    </main>
  );
}