export const metadata = { title: 'Kebijakan Refund' };

export default function RefundPage() {
  const lastUpdated = '1 Januari 2025';

  return (
    <main className="shell">
      <section className="page-header">
        <h1>Kebijakan Refund</h1>
        <p>Terakhir diperbarui: {lastUpdated}</p>
      </section>

      <section className="section legal-content">
        <article>
          <section>
            <h2>1. Prinsip Umum</h2>
            <p>
              MrMarket bertindak sebagai marketplace yang menghubungkan Penjual dan Pembeli. Refund diproses berdasarkan
              kebijakan ini untuk melindungi kedua belah pihak. Keputusan refund final berada di tangan Tim Dukungan MrMarket
              berdasarkan bukti yang disediakan.
            </p>
          </section>

          <section>
            <h2>2. Alasan Refund yang Dapat Diajukan</h2>
            <ul>
              <li><strong>Produk rusak/korup:</strong> File tidak dapat dibuka, diekstrak, atau digunakan sesuai deskripsi.</li>
              <li><strong>Tidak sesuai deskripsi:</strong> Fitur, format, atau konten produk berbeda material dari yang diiklankan.</li>
              <li><strong>Lisensi tidak valid:</strong> Produk menggunakan aset bajakan, lisensi palsu, atau melanggar HAKI.</li>
              <li><strong>Duplikasi pesanan:</strong> Pembayaran ganda untuk pesanan yang sama akibat error sistem.</li>
              <li><strong>Produk dihapus:</strong> Penjual menghapus produk sebelum Pembeli mengunduh (dalam 30 hari).</li>
            </ul>
          </section>

          <section>
            <h2>3. Alasan yang TIDAK Memenuhi Syarat Refund</h2>
            <ul>
              <li>Berubah pikiran / tidak lagi butuh produk.</li>
              <li>Kesalahan memilih produk (versi salah, format salah) yang sudah tercantum jelas di deskripsi.</li>
              <li>Ketidakcocokan preferensi desain/subjektif.</li>
              <li>Ketidakmampuan menggunakan produk karena keterbatasan skill Pembeli.</li>
              <li>Produk sudah diunduh dan digunakan (kecuali alasan di poin 2).</li>
              <li>Permintaan refund melebihi batas waktu.</li>
            </ul>
          </section>

          <section>
            <h2>4. Batas Waktu Pengajuan</h2>
            <ul>
              <li><strong>Produk rusak/tidak sesuai:</strong> Maksimal 7 hari kalender sejak pembayaran terverifikasi.</li>
              <li><strong>Lisensi tidak valid:</strong> Maksimal 30 hari kalender (butuh investigasi).</li>
              <li><strong>Duplikasi pesanan:</strong> Maksimal 3 hari kerja.</li>
            </ul>
          </section>

          <section>
            <h2>5. Proses Pengajuan Refund</h2>
            <ol>
              <li>Buka tiket dukungan di Dashboard → Dukungan dengan kategori "Refund".</li>
              <li>Isi formulir: ID Pesanan, alasan, bukti (screenshot error, video, log, dsb).</li>
              <li>Tim Dukungan meninjau dalam 1–3 hari kerja.</li>
              <li>Jika perlu, Penjual diminta tanggapan dalam 2 hari kerja.</li>
              <li>Keputusan dikomunikasikan via email dan notifikasi Platform.</li>
            </ol>
          </section>

          <section>
            <h2>6. Hasil Refund</h2>
            <ul>
              <li><strong>Disetujui penuh:</strong> Dana dikembalikan ke sumber pembayaran asli (5–14 hari kerja tergantung bank/e-wallet).</li>
              <li><strong>Disetujui parsial:</strong> Sebagian dana dikembalikan (mis. produk bundle, hanya item bermasalah).</li>
              <li><strong>Ditolak:</strong> Alasan penolakan dijelaskan. Dapat diajukan banding 1 kali dalam 7 hari.</li>
            </ul>
          </section>

          <section>
            <h2>7. Refund untuk Penjual</h2>
            <p>
              Jika refund disetujui karena kesalahan Penjual (produk rusak, deskripsi menyesatkan, lisensi tidak valid),
              komisi platform dan biaya payment gateway <strong>tidak dikembalikan</strong> ke Penjual. Dana dikurangi dari
              saldo Penjual. Pelanggaran berulang dapat mengakibatkan penangguhan akun Penjual.
            </p>
          </section>

          <section>
            <h2>8. Chargeback</h2>
            <p>
              Chargeback via bank/ewallet tanpa melalui proses refund Platform dilarang. Jika chargeback terjadi:
            </p>
            <ul>
              <li>Akses produk dicabut segera.</li>
              <li>Akun Pembeli diblokir sementara pending investigasi.</li>
              <li>Biaya chargeback ditanggung Pembeli.</li>
              <li>Penyalahgunaan chargeback berulang = banned permanen.</li>
            </ul>
          </section>

          <section>
            <h2>9. Produk Gratis & Promo</h2>
            <p>Produk gratis, hadiah, atau promosi "beli 1 gratis 1" tidak eligible untuk refund uang.</p>
          </section>

          <section>
            <h2>10. Kontak</h2>
            <p>Pertanyaan refund: <a href="mailto:refund@mrmarket.id">refund@mrmarket.id</a> atau buka tiket di Dashboard.</p>
          </section>
        </article>
      </section>
    </main>
  );
}