import { fetchPaginatedProducts } from './api_service.js';

let currentPage = 1;
const perPage = 6;
let currentSearch = '';

const gridEl = document.getElementById('user-catalog-grid');
const pageInfoEl = document.getElementById('user-pagination-info');
const btnPrev = document.getElementById('btn-user-prev');
const btnNext = document.getElementById('btn-user-next');

const renderUserCatalog = () => {
    fetchPaginatedProducts(currentPage, perPage, currentSearch)
        .then((envelope) => {
            const items = envelope.data || [];
            const meta = envelope.pagination;
            gridEl.innerHTML = '';

            if (items.length === 0) {
                gridEl.innerHTML = '<div class="card"><p>Produk tidak ditemukan.</p></div>';
            } else {
                items.forEach((item) => {
                    const card = document.createElement('article');
                    card.className = 'product-card';
                    card.innerHTML = `
                        <span class="badge">${item.category || 'Umum'}</span>
                        <h3>${item.name}</h3>
                        <p class="price">Rp ${Number(item.price).toLocaleString('id-ID')}</p>
                        <small class="stock">Stok: ${item.stock ?? 'Tersedia'}</small>
                    `;
                    gridEl.appendChild(card);
                });
            }

            if (meta) {
                pageInfoEl.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} produk)`;
                btnPrev.disabled = meta.current_page <= 1;
                btnNext.disabled = meta.current_page >= meta.total_pages;
            }
        })
        .catch((err) => {
            gridEl.innerHTML = `<div class="card" style="color:#dc2626;">Gagal terhubung ke server Flask: ${err.message}</div>`;
        });
};

document.getElementById('btn-user-search').addEventListener('click', () => {
    currentSearch = document.getElementById('user-search-input').value;
    currentPage = 1;
    renderUserCatalog();
});

document.getElementById('btn-user-reset').addEventListener('click', () => {
    document.getElementById('user-search-input').value = '';
    currentSearch = '';
    currentPage = 1;
    renderUserCatalog();
});

btnPrev.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderUserCatalog();
    }
});

btnNext.addEventListener('click', () => {
    currentPage++;
    renderUserCatalog();
});

document.addEventListener('DOMContentLoaded', renderUserCatalog);