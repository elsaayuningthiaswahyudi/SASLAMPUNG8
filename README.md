# Aplikasi Ujian Anti-Curang — Sumatif Akhir Semester (SAS) Bahasa Lampung Kelas 8

Aplikasi ujian berbasis web untuk pelaksanaan **Sumatif Akhir Semester (SAS) Bahasa Lampung Kelas 8 SMP/MTs** dengan sistem pengawasan kamera, alarm suara alami otomatis saat keluar aplikasi, dan pengiriman jawaban otomatis pada pelanggaran ke-3.

## Fitur Utama

1. **Tampilan Login Siswa (`index.html`)**
   - Input **Nama Lengkap**, **Kelas** (`8A`–`8F`), dan **Kode Masuk** (default: `SASLAMPUNG8`).
   - Cek **Kamera Pengawas** dan tombol **Tes Alarm Alami** sebelum memulai ujian.
2. **50 Soal Pilihan Ganda + Gambar Sesuai Nomor (`js/questions.js`)**
   - Materi **Pepaccogh, Lamban, & Unsur Kebahasaan** lengkap 50 soal (A, B, C, D) sesuai naskah Word dan kunci jawaban.
   - Soal bernomor **3, 6, 7, 9, dan 10** menampilkan gambar aksara Lampung asli dari dokumen soal (`assets/images/soal-3.png`, `soal-6.png`, `soal-7.png`, `soal-9.png`, `soal-10.png`) lengkap dengan fitur perbesar gambar (*zoom*).
   - Penilaian otomatis: 2 poin per jawaban benar (skor maksimal 100).
3. **Kamera Pengawas Anti-Curang (`js/proctor.js`)**
   - Menampilkan video kamera siswa secara *live* di pojok kanan selama ujian.
   - Mendeteksi kamera ditutup/gelap total, pergerakan ekstrem, kamera dimatikan, serta deteksi wajah (`FaceDetector` jika didukung browser).
   - Mengambil foto bukti snapshot otomatis saat mulai ujian, secara berkala, saat peringatan kamera, saat pelanggaran keluar aplikasi, dan saat pengiriman jawaban.
4. **Suara Alarm Alami Otomatis (`js/alarm.js`)**
   - Menggunakan Web Audio API (nada lonceng akustik harmonik alami) + peringatan suara Bahasa Indonesia (*Speech Synthesis*) yang berbunyi otomatis ketika siswa berpindah tab, meminimalkan jendela, membuka aplikasi lain, atau keluar dari mode layar penuh (*fullscreen*).
5. **Aturan 3x Keluar = Auto-Submit**
   - Pelanggaran 1/3: Alarm alami berbunyi + modal peringatan.
   - Pelanggaran 2/3: Alarm alami berbunyi + modal peringatan terakhir.
   - **Pelanggaran 3/3**: Alarm berbunyi + **jawaban otomatis terkirim** dan ujian terkunci.
6. **Panel Pengawas / Guru (`pengawas.html`) & Google Spreadsheet**
   - Dilindungi PIN pengawas (default: `GURU2026`).
   - Mengubah **Kode Masuk**, **Durasi Ujian**, visibilitas skor siswa, dan **URL Web App Google Spreadsheet** (`google-apps-script/Code.gs`).
   - Auto-sinkronisasi setiap 15 detik antara penyimpanan lokal, server lokal, dan Google Spreadsheet.
   - **Bukti foto kamera siswa hanya tampil di Portal Pengawas / Guru** (tidak masuk ke Google Drive maupun Google Spreadsheet).
   - Melihat rekap nilai, rincian 50 jawaban siswa, riwayat pelanggaran, tangkapan foto kamera pengawas, ekspor **CSV (Excel)**, serta pratinjau seluruh **50 soal + gambar + kunci & pembahasan**.

## Cara Menjalankan

Klik dua kali file `Jalankan_Aplikasi.command` atau jalankan di terminal:

```bash
cd /Users/elsaayuningthiaswahyudi/.gemini/antigravity/scratch/sas-bahasa-lampung-kelas8
python3 server.py 8078
```

Kemudian buka di browser (Chrome/Edge/Safari):
- **Halaman Ujian Siswa**: `http://localhost:8078/index.html` (Kode Masuk default: `SASLAMPUNG8`)
- **Panel Pengawas / Guru**: `http://localhost:8078/pengawas.html` (PIN default: `GURU2026`)
