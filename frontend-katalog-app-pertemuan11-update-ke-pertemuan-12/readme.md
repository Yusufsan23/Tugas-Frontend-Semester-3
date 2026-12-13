# Frontend Katalog Produk UMKM — Fullstack JWT & Async UI Management

Aplikasi antarmuka web modular berbasis **Vanilla JavaScript (ES6+)** yang terintegrasi dengan **Flask REST API** dan **MySQL**. Proyek ini mengimplementasikan autentikasi *stateless* berbasis **JSON Web Token (JWT)**, proteksi mutasi data melalui *wrapper* `authFetch()`, manajemen siklus *UI States* asinkron, validasi sisi klien, persistensi `localStorage`, serta optimasi pencarian *real-time* dengan teknik *debouncing*.

---

## Fitur Utama
1. **Autentikasi JWT & Auth Guard (`login.html`, `login.js`, `main.js`)**
   * Halaman terpadu untuk registrasi akun baru (`POST /api/v1/auth/register`) dan login pengguna (`POST /api/v1/auth/login`).
   * Penyimpanan `access_token` ke `localStorage` dan pengalihan otomatis ke `login.html` jika pengguna mengakses `index.html` tanpa sesi aktif.
2. **Proteksi Operasi Mutasi via `authFetch()` (`api_service.js`)**
   * Menyisipkan header `Authorization: Bearer <token>` secara otomatis pada seluruh permintaan API (`GET`, `POST`, `PUT`, `DELETE`).
   * Menangani respons `401 Unauthorized` secara otomatis dengan membersihkan `access_token` dan mengarahkan pengguna kembali ke `./login.html`.
3. **Manajemen Siklus UI States Asinkron (`state_ui.js`)**
   * Menampilkan 4 kondisi antarmuka secara dinamis: **Loading State** (*spinner*), **Success State** (tabel data), **Empty State** (data tidak ditemukan), dan **Error State** (banner gagal koneksi lengkap dengan tombol *Retry*).
4. **Validasi Client-Side, Web Storage & Debouncing (`storage_validator.js`)**
   * Validasi masukan formulir di sisi klien sebelum mengirim permintaan `POST` ke server.
   * Persistensi kata kunci pencarian terakhir dan jumlah item per halaman (`5`, `10`, `20`) di `localStorage` agar tetap bertahan saat halaman di-*refresh*.
   * Optimasi *live search* dengan jeda **400 ms (`debounce`)** untuk mencegah lonjakan *request* `GET` ke backend.

---

## Struktur Direktori Proyek
```text
frontend-katalog-app/
├── index.html                   # Halaman utama Dashboard Katalog Produk (terproteksi Auth Guard)
├── login.html                   # Halaman terpadu Form Login & Form Register
├── README.md                    # Dokumentasi proyek
└── assets/
    ├── css/
    │   └── style.css            # Styling Glassmorphism, validasi form, tabel, dan animasi spinner
    └── js/
        ├── api_service.js       # Layer komunikasi Fetch API & wrapper authFetch()
        ├── login.js             # Controller perpindahan tampilan Login/Register & penyimpanan token
        ├── main.js              # Orkestrasi dashboard, Auth Guard, CRUD, Debounce, & UI States
        ├── state_ui.js          # Komponen visual Loading Spinner, Empty State, & Error Banner
        └── storage_validator.js # Validasi client-side, persistensi localStorage, & debounce()