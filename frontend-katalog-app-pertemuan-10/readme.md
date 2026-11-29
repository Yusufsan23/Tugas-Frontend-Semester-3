# Sistem Katalog Produk UMKM Pertanian (Fullstack) 🌾

Aplikasi web *fullstack* dinamis untuk pengelolaan dan eksplorasi katalog produk UMKM Pertanian. Dibangun menggunakan arsitektur **Frontend Modular** (Vanilla JS ES6+, HTML5 Semantik, dan CSS terpisah) yang terintegrasi secara asinkron dengan **RESTful API Flask & MySQL** melalui **Fetch API**.

## 🌟 Fitur Utama

1. **Pemisahan Halaman Berbasis Peran (Role Views)**:
   * **Halaman User (`index.html`)**: Antarmuka katalog publik berbentuk *grid card* dengan fitur pencarian produk dan navigasi halaman.
   * **Dashboard Admin (`admin.html`)**: Panel manajemen inventaris lengkap dengan ringkasan statistik database, formulir transaksi multi-tabel, serta tabel kontrol data.
2. **Integrasi RESTful API & CRUD Lengkap**:
   * **Create (`POST`)**: Transaksi atomik multi-tabel (`/products/transaction-demo`) untuk menyimpan kategori baru sekaligus produk dalam satu eksekusi database.
   * **Read (`GET`)**: Pengambilan data dengan *server-side pagination* dan *filtering* menggunakan *query parameters* (`?page=...&per_page=...&search=...`).
   * **Update (`PUT`)**: Pembaruan data nama, harga, dan stok produk secara *real-time*.
   * **Delete (`DELETE`)**: Penghapusan data produk berdasarkan ID dengan konfirmasi pengguna.
3. **Arsitektur Frontend Modular**:
   * Pemisahan *layer* komunikasi API (`api_service.js`) dari *controller* antarmuka (`main.js` & `admin.js`).
   * Pemisahan *stylesheet* antara halaman pengguna (`style.css`) dan halaman admin (`style_admin.css`).
4. **HTML5 Semantik & Aksesibilitas**: Menggunakan elemen struktural `<nav>`, `<header>`, `<main>`, `<section>`, `<article>`, dan `<footer>` beserta atribut `aria-label`.

---

## 📁 Struktur Direktori Frontend

```
frontend-katalog-app/
├── index.html                  # Halaman Katalog User (terhubung ke main.js & style.css)
├── admin.html                  # Halaman Dashboard Admin (terhubung ke admin.js & style_dashboard.css)
├── README.md
└── assets/
    ├── css/
    │   ├── style.css           # Styling khusus halaman User (Hero, Product Grid, Card)
    │   └── style_dashboard.css     # Styling khusus Dashboard Admin (Stats Box, Form, Table)
    └── js/
        ├── api_service.js      # Layer komunikasi Fetch API & parsing JSON Envelope
        ├── main.js             # Controller utama halaman User (index.html)
        └── admin.js            # Controller utama Dashboard Admin (admin.html)
```

## 🔗 Integrasi Endpoint REST API

Aplikasi frontend terhubung ke backend Flask (`http://127.0.0.1:5000/api/v1`) pada endpoint berikut:

| Method | Endpoint | Fungsi |
| :--- | :--- | :--- |
| `GET` | `/products?page=1&per_page=5&search=` | Mengambil daftar produk dengan paginasi & pencarian *server-side* |
| `POST` | `/products/transaction-demo` | Transaksi atomik multi-tabel (Kategori + Produk) |
| `PUT` | `/products/<id>` | Memperbarui data produk berdasarkan ID |
| `DELETE` | `/products/<id>` | Menghapus data produk berdasarkan ID |
| `GET` | `/categories` | Mengambil data master kategori untuk statistik relasi |
| `GET` | `/umkms` | Mengambil data master mitra UMKM |

---

## 🚀 Cara Menjalankan Proyek

### 1. Menjalankan Server Backend (Flask & MySQL)
Pastikan layanan MySQL aktif dan repositori backend ([Backend-Katalog-UMKM-Pertanian](https://github.com/Yusufsan23/Backend-Katalog-UMKM-Pertanian)) sudah berjalan:

```bash
# Aktifkan virtual environment dan jalankan server Flask
python run.py
```

Server API akan aktif di `http://127.0.0.1:5000`.

### 2. Menjalankan Frontend (Live Server)
Karena menggunakan **ES Modules** (`type="module"`), jalankan frontend melalui server lokal agar tidak terblokir kebijakan CORS peramban:
1. Buka folder proyek frontend di **Visual Studio Code**.
2. Klik kanan pada `index.html` lalu pilih **"Open with Live Server"** (biasanya berjalan di `http://127.0.0.1:5500`).
3. Gunakan menu navigasi di bagian atas halaman untuk berpindah antara **Katalog User** (`index.html`) dan **Dashboard Admin** (`admin.html`).

---

## 📸 Tangkapan Layar (Screenshots)

*(Sesuaikan path file gambar di bawah ini dengan folder gambar tangkapan layar Anda)*

### 1. Halaman Katalog User (`index.html`)
![Halaman Katalog User](assets/images/screenshot-user.png)

### 2. Halaman Dashboard Admin (`admin.html`)
![Halaman Dashboard Admin](assets/images/screenshot-admin.png)