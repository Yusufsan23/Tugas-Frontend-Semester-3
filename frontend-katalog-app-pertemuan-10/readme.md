```
frontend-katalog-umkm/
├── index.html              # Halaman Katalog User (terhubung ke main.js & style.css)
├── admin.html              # Halaman Dashboard Admin (terhubung ke admin.js & style_dashboard.css)
├── README.md
└── assets/
    ├── css/
    │   ├── style.css       # Styling khusus halaman User
    │   └── style_dashboard.css # Styling khusus Dashboard Admin
    └── js/
        ├── api_service.js  # Layer komunikasi Fetch API ke Backend Flask
        ├── main.js         # Controller utama halaman User (index.html)
        └── admin.js        # Controller utama halaman Dashboard Admin (admin.html)
```