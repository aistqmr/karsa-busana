# UTS Pemrograman Web 1 - Karsa Busana

Repositori ini dibuat untuk memenuhi tugas Ujian Tengah Semester (UTS) mata kuliah **Pemrograman Web 1** yang terdiri dari dua proyek utama dalam satu repositori (`karsa-busana`):
1. **Project 1 (`project1-web/`)**: Website Informasi Perusahaan **Karsa Busana** berbasis HTML5, CSS3, Bootstrap 5, dan JavaScript.
2. **Project 2 (`project2-api/`)**: RESTful CRUD API sederhana menggunakan Node.js dan Express.

---

## Identitas Mahasiswa
- **Nama**: Ai Siti Qomariah
- **NPM**: 24552011276
- **Kelas**: TIF RP 24 CID B
- **Tema**: Karsa Busana (Fashion & Busana Harian)

---

## Struktur Repositori

```text
karsa-busana/
├── project1-web/
│   ├── js/
│   │   └── data.js
│   ├── css/
│   │   └── style.css
│   ├── index.html
│   ├── detail.html
│   ├── register.html
│   ├── login.html
│   └── menu-utama.html
├── project2-api/
│   ├── package.json
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

---

## Project 1: Website Informasi Perusahaan (`project1-web/`)

### Fitur & Halaman

* **Halaman Utama (`index.html`)**: Menampilkan profil perusahaan Karsa Busana serta daftar kartu informasi perusahaan dari `js/data.js`.
* **Halaman Detail (`detail.html`)**: Menampilkan rincian informasi perusahaan berdasarkan parameter ID (`detail.html?id=...`).
* **Halaman Registrasi (`register.html`)**: Form pendaftaran akun baru dengan penyimpanan sementara menggunakan `localStorage`.
* **Halaman Login (`login.html`)**: Validasi kredensial menggunakan percabangan JavaScript (`if`) dengan akun demo (`admin@karsabusana.id` / `karsa123`) maupun akun hasil registrasi.
* **Halaman Menu Utama (`menu-utama.html`)**: Halaman utama pengguna setelah berhasil login beserta ringkasan informasi perusahaan dan tombol keluar.
* **Footer**: Seluruh halaman memuat identitas `@Copyright by 24552011276_Ai Siti Qomariah_TIF RP 24 CID B`.

### Cara Menjalankan Project 1

1. Buka folder `project1-web/` di VS Code.
2. Klik kanan `index.html` lalu pilih **Open with Live Server** (atau buka langsung file `index.html` di browser).

---

## Project 2: CRUD API (`project2-api/`)

### Daftar Endpoint

Base URL: `http://localhost:3000`

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/` | Cek status API aktif dan daftar endpoint |
| `GET` | `/api/informasi` | Menampilkan seluruh data informasi perusahaan |
| `GET` | `/api/informasi/:id` | Menampilkan detail informasi berdasarkan ID |
| `POST` | `/api/informasi` | Menambahkan data informasi baru |
| `PUT` | `/api/informasi/:id` | Memperbarui data informasi berdasarkan ID |
| `DELETE` | `/api/informasi/:id` | Menghapus data informasi berdasarkan ID |

### Contoh Body JSON (`POST` / `PUT`)

```json
{
  "judul": "Peluncuran Katalog Akhir Tahun Karsa Busana",
  "kategori": "Koleksi Baru",
  "tanggal": "30 November 2026",
  "ringkasan": "Katalog terbaru menghadirkan pilihan busana kasual untuk akhir tahun.",
  "konten": "Detail lengkap koleksi akhir tahun Karsa Busana tersedia di seluruh gerai dan kanal pemesanan resmi."
}

```

### Cara Menjalankan Project 2

1. Masuk ke folder `project2-api`:
```bash
cd project2-api

```


2. Install dependensi:
```bash
npm install

```


3. Jalankan server:
```bash
npm start

```


4. Akses `http://localhost:3000/api/informasi` melalui browser, Postman, atau Thunder Client.

---

## Dokumentasi Tangkapan Layar (`screenshots/`)

### Tampilan Web (`project1-web`)
![Halaman Utama](screenshots/home.png)
![Halaman Registrasi](screenshots/regist.png)
![Halaman Login](screenshots/login.png)
![Dashboar Admin](screenshots/dash_admin.png)

### Pengujian API (`project2-api`)
![Pengujian POST](screenshots/post.png)
![Pengujian PUT](screenshots/put.png)
![Pengujian DELETE](screenshots/delete.png)

---

@Copyright by 24552011276_Ai Siti Qomariah_TIF RP 24 CID B


---
