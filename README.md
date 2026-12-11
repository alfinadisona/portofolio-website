# Personal Portfolio Website - Alfin Adisona

Portofolio pribadi untuk mendokumentasikan pengalaman kerja, keahlian teknis, sertifikasi, dan proyek di bidang **IT Support & ERP System Support**.

## Fitur Utama

- Tampilan responsif dengan mode terang dan gelap (`light` / `dark`)
- Dukungan dwi-bahasa penuh (Bahasa Indonesia & Inggris)
- Daftar proyek dinamis terhubung ke PostgreSQL dengan filter kategori serta state loading, empty, dan error
- Panel admin (`admin.html`) untuk menambah dan menghapus proyek

## Teknologi

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (`pg`)

## Menjalankan Secara Lokal

1. Salin konfigurasi environment backend dan sesuaikan kredensial PostgreSQL Anda:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Pastikan tabel `projects` tersedia di database PostgreSQL Anda:
   ```sql
   CREATE TABLE IF NOT EXISTS projects (
       id SERIAL PRIMARY KEY,
       title TEXT NOT NULL,
       category TEXT,
       problem TEXT,
       solution TEXT,
       technologies TEXT,
       result TEXT
   );
   ```
3. Jalankan server backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
4. Buka `index.html` di browser (atau `admin.html` untuk mengelola daftar proyek).
