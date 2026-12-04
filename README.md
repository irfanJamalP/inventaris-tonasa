# Inventaris Tonasa

Aplikasi portofolio untuk mencatat aset, meninjau pengajuan perubahan, dan melihat riwayat audit. Dibangun dengan **Next.js**, **Express**, dan **PostgreSQL**.

**[Buka demo online](https://inventaris-tonasa-irfan.muhghaza439.chatgpt.site/login/)** · [Panduan penggunaan](#panduan-penggunaan) · [Jalankan lokal](#jalankan-lokal-dengan-postgresql) · [Deploy ke cloud](#deploy-ke-cloud)

## Mulai dari sini

1. Buka demo dan klik **Coba Demo**. Kamu akan masuk sebagai **Admin Demo** tanpa membuat akun.
2. Di **Dashboard**, lihat ringkasan kondisi aset, jumlah pengajuan menunggu, dan aktivitas terkini.
3. Buka **Aset** dan cari `Monitor 24 Inci` (kode `DEMO-004`). Pada data awal, aset ini berstatus **Pending**. Buka **Persetujuan** untuk meninjaunya.

Demo memakai data fiktif dan menyimpan perubahan di browser yang sedang digunakan. Gunakan data contoh saat mengisi formulir, mengimpor Excel, atau mengunggah foto.

![Dashboard demo dengan ringkasan kondisi aset, pengajuan menunggu, dan aktivitas terkini](docs/screenshots/dashboard.jpg)

## Panduan penggunaan

### 1. Cari, tambah, atau impor aset

| Tujuan | Langkah di website |
| --- | --- |
| Cari atau lihat detail | Buka **Aset**, ketik nama, kode, atau lokasi pada kolom pencarian. Gunakan filter **Kondisi**, **Grup Aset**, atau **Status Approval**, lalu klik nama aset untuk melihat detail dan riwayatnya. |
| Tambah satu aset | Klik **Tambah Aset**, isi **Nama Aset** dan **Grup of Aset (Kategori)**, sertakan **Bukti Foto Aset**, lalu klik **Tambah Aset** di formulir. Isi lokasi dan kondisi jika datanya tersedia. |
| Ubah aset | Klik ikon pensil pada baris aset yang dapat kamu edit, ubah data yang diperlukan, lalu simpan. Cek status aset setelah perubahan. |
| Impor beberapa aset | Klik **Impor Excel**, pilih berkas `.xlsx`, lalu konfirmasi jumlah baris yang terbaca. Gunakan header **Nama Aset** atau **Asset description** pada lembar pertama. Kolom seperti **Kategori** dan **Lokasi** bersifat opsional. |
| Unduh daftar aset | Sebagai Admin, atur filter di **Aset** lalu pilih **Excel** atau **PDF**. |

![Menu Aset dengan pencarian, filter, tombol Tambah Aset, serta opsi impor dan ekspor](docs/screenshots/aset.jpg)

### 2. Tinjau pengajuan

```mermaid
flowchart TD
    A["Aset diajukan oleh User"] --> B["Menunggu di menu Persetujuan"]
    B --> C{"Keputusan Admin"}
    C -->|Setuju| D["Disetujui"]
    C -->|Tolak| E["Ditolak dengan alasan"]
```

1. Sebagai **Admin** atau **Admin Utama**, buka **Persetujuan** dan cari pengajuan yang berstatus **Menunggu**.
2. Klik nama aset untuk memeriksa detail dan bukti foto yang tersedia. Pilih **Setuju**, atau pilih **Tolak** lalu isi alasan penolakan.
3. Kembali ke **Aset** dan lihat hasilnya di kolom **Status**. Jika kamu menambah aset langsung sebagai **Admin Demo**, aset baru langsung berstatus **Disetujui**. Gunakan contoh `DEMO-004` untuk mencoba antrean persetujuan.

![Menu Persetujuan menampilkan pengajuan yang menunggu serta tombol Setuju dan Tolak](docs/screenshots/persetujuan.jpg)

### 3. Lihat audit dan pulihkan data

- **Laporan** menampilkan perubahan aset, nilai lama dan baru, pelaku, serta waktunya. Cari aktivitas atau pelaku, lalu filter berdasarkan kategori dan rentang tanggal. Admin bisa mengekspor hasil ke **Excel** atau **PDF**.
- **Histori** memungkinkan Admin melihat catatan aktivitas dan memulihkan aset. Pada bagian **Aset Terhapus (Soft-Delete)**, klik **Pulihkan** pada aset yang ingin dikembalikan, lalu konfirmasi.
- **Pengguna** tersedia untuk **Admin Utama** untuk menambah akun atau mengubah peran. **Edit Profil** digunakan untuk mengelola profil akun sendiri.

<details>
<summary>Lihat tampilan Laporan Audit</summary>

![Laporan Audit dengan filter kategori dan tanggal serta kolom Nilai Lama, Nilai Baru, dan Pelaku](docs/screenshots/laporan.jpg)

</details>

## Jalankan lokal dengan PostgreSQL

Butuh **Node.js 22 atau 24** dan **PostgreSQL**.

```bash
git clone https://github.com/irfanJamalP/inventaris-tonasa.git
cd inventaris-tonasa
npm ci
cp .env.example .env.local
```

Isi `.env.local` berdasarkan [`.env.example`](.env.example).

| Variabel | Isi |
| --- | --- |
| `DATABASE_URL` | URL koneksi ke database PostgreSQL yang sudah dibuat. |
| `SECRET_KEY` | Kunci acak minimal 32 karakter untuk sesi login. Cara membuatnya tersedia di `.env.example`. |
| `ADMIN_EMAIL` | Email admin pertama pada database baru. |
| `ADMIN_PASSWORD` | Kata sandi admin pertama, minimal 12 karakter. |

Jalankan `npm run dev`, buka [http://localhost:3001](http://localhost:3001), lalu klik **Login** dan gunakan akun admin awal. Aplikasi menyiapkan tabel dan akun admin saat permintaan API pertama ke database kosong. Untuk mengisi kategori dan aset fiktif sebelum mencoba formulir, jalankan `npm run seed:demo`.

## Deploy ke cloud

1. Buat database PostgreSQL di penyedia hosting dan hubungkan repositori ini ke layanan web **Node.js**.
2. Gunakan `npm ci && npm run build` untuk build dan `npm start` untuk menjalankan aplikasi. Next.js memakai `PORT` dari hosting.
3. Masukkan `DATABASE_URL`, `SECRET_KEY`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` di pengaturan environment hosting. Simpan kunci dan kata sandi sebagai secret.
4. Deploy, buka URL hosting, lalu uji login, penambahan aset, dan tampilan foto. Versi ini menyimpan data bersama dan foto baru di PostgreSQL.

Pendaftaran mandiri dinonaktifkan secara bawaan. Untuk mengaktifkannya, set `ALLOW_PUBLIC_REGISTRATION=true` dan deploy ulang. Untuk membangun versi demo browser secara terpisah, jalankan `npm run build:demo`. Hasilnya tersedia di `out/`.
