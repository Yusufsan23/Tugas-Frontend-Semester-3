# Sistem Katalog Produk UMKM Pertanian 🌾

Proyek Ujian Tengah Semester (UTS) mata kuliah Dasar Pemrograman Frontend STIKOM PGRI Banyuwangi[cite: 6, 15]. Dibangun secara murni menggunakan Vanilla JS (ES6+), HTML5 Semantic, dan CSS Modern tanpa framework eksternal[cite: 6, 15].

## 🌟 Fitur Utama

1. **Arsitektur Modular (ES Modules)**: Kode dipisah secara terstruktur menjadi `service.js`, `validator.js`, `ui-renderer.js`, dan `main.js`[cite: 6, 15].
2. **Manipulasi Data Dinamis (CRUD)**: Mendukung penambahan, pembacaan, pembaruan (Edit), dan penghapusan produk secara langsung (*DOM Manipulation*)[cite: 15].
3. **Data Agregasi HOF**: Menggunakan `Array.prototype.reduce()` untuk menghitung total valuasi aset secara *real-time*[cite: 15].
4. **Validasi Form Client-Side**: Mencegah input kosong atau harga tidak valid dengan pesan peringatan di bawah input (*Error State*)[cite: 15].
5. **Interactive UI (Toast)**: Memberikan umpan balik visual (notifikasi melayang) saat aksi berhasil dilakukan[cite: 15].
6. **Mobile-First CSS**: Layout responsif dari layar *smartphone* hingga *desktop* layar lebar[cite: 15].

## 📁 Struktur Direktori

```text
katalog-umkm-pertanian/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── modules/
        │   ├── service.js
        │   ├── ui-renderer.js
        │   └── validator.js
        └── main.js

## 📸 Tangkapan layar

![Tampilan Web Katalog Dengan Inspect Console](assets/images/image.png)