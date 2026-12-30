# Petunjuk Website SD Negeri Dampit

## Mengedit konten
- Buka `data.js` dengan Notepad untuk mengubah nomor WhatsApp, email, tautan PPDB, berita, dan galeri.
- Ganti teks bertanda `[ISI ...]` pada file HTML sesuai data resmi sekolah.
- Foto contoh memakai gambar stok dari Unsplash. Ganti dengan foto kegiatan sekolah yang sudah mendapat izin publikasi. Simpan foto di folder `assets`, lalu tulis alamat relatif seperti `assets/upacara.jpg` pada data.js.
- Berita baru: salin satu objek di bagian `news`, lalu ubah `date` (format YYYY-MM-DD), `category`, `title`, `excerpt`, dan `image`.
- Foto baru: salin satu objek di bagian `gallery`, lalu ubah `category`, `title`, dan `image`.

## Menjalankan
Klik dua kali `index.html`. Beberapa foto, font, dan peta memerlukan internet.

## Publikasi gratis dengan GitHub Pages
1. Buat akun gratis di https://github.com.
2. Klik `+` lalu `New repository`. Beri nama `sd-negeri-dampit`, pilih `Public`, lalu buat.
3. Klik `Add file` → `Upload files`. Unggah semua isi folder website; pastikan `index.html` berada di root repositori.
4. Klik `Commit changes`.
5. Buka `Settings` → `Pages`.
6. Pada `Build and deployment`, pilih `Deploy from a branch`, branch `main`, folder `/(root)`, lalu `Save`.
7. Tunggu proses selesai. Alamat situs biasanya `https://USERNAME.github.io/sd-negeri-dampit/`. Domain bawaan github.io gratis.
8. Tes semua menu dari HP dan komputer.

## Catatan
- Hosting statis GitHub Pages gratis; domain khusus `.sch.id` dapat memiliki biaya/ketentuan tersendiri.
- Form kontak membuka aplikasi email melalui `mailto`; tidak menyimpan pesan ke server. Untuk formulir online, tautkan Google Forms.
- Lengkapi data sekolah, jadwal, PPDB, kontak, dan sosial media sebelum rilis.
- Jangan publikasikan data pribadi siswa atau nomor pribadi tanpa persetujuan.
- Pastikan lokasi pin Google Maps benar.
- Setelah online, daftarkan situs ke Google Search Console untuk pemantauan indeks Google.

## Struktur
`index.html`, `profil.html`, `akademik.html`, `berita.html`, `galeri.html`, `data-sekolah.html`, `ppdb.html`, `kontak.html`, `style.css`, `script.js`, `data.js`, `assets/`.
