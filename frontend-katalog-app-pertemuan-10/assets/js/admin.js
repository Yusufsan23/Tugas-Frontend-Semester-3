import {
    fetchPaginatedProducts,
    createProductTransaction,
    updateProductById,
    deleteProductById,
    fetchCategories
} from './api_service.js';

let currentPage = 1;
const perPage = 5;
let currentSearch = '';
let editingProductId = null;

const tbodyEl = document.getElementById('product-tbody');
const formEl = document.getElementById('transaction-form');
const feedbackEl = document.getElementById('feedback-msg');
const pageInfoEl = document.getElementById('pagination-info');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const formHeading = document.getElementById('form-heading');
const btnSubmit = document.getElementById('btn-submit');
const btnCancelEdit = document.getElementById('btn-cancel-edit');
const categoryInput = document.getElementById('category_name');

const loadStats = () => {
    fetchCategories()
        .then((res) => {
            const cats = res.data || res || [];
            document.getElementById('stat-total-categories').textContent = Array.isArray(cats) ? cats.length : '-';
        })
        .catch(() => {
            document.getElementById('stat-total-categories').textContent = '-';
        });
};

const loadCatalog = () => {
    fetchPaginatedProducts(currentPage, perPage, currentSearch)
        .then((envelope) => {
            const items = envelope.data || [];
            const meta = envelope.pagination;
            tbodyEl.innerHTML = '';

            if (items.length === 0) {
                tbodyEl.innerHTML = '<tr><td colspan="6">Tidak ada data produk ditemukan.</td></tr>';
            } else {
                items.forEach((item) => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>#${item.id}</td>
                        <td>${item.name}</td>
                        <td><span class="badge">${item.category || 'Tanpa Kategori'}</span></td>
                        <td>Rp ${Number(item.price).toLocaleString('id-ID')}</td>
                        <td>${item.stock ?? 0}</td>
                        <td>
                            <button class="btn-edit" 
                                data-id="${item.id}" 
                                data-name="${item.name}" 
                                data-category="${item.category || ''}" 
                                data-price="${item.price}"
                                data-stock="${item.stock ?? 0}">Edit</button>
                            <button class="btn-del" data-id="${item.id}">Hapus</button>
                        </td>
                    `;
                    tbodyEl.appendChild(tr);
                });
            }

            if (meta) {
                document.getElementById('stat-total-products').textContent = meta.total_items ?? items.length;
                pageInfoEl.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} item)`;
                btnPrev.disabled = meta.current_page <= 1;
                btnNext.disabled = meta.current_page >= meta.total_pages;
            }
            loadStats();
        })
        .catch((err) => {
            tbodyEl.innerHTML = `<tr><td colspan="6" style="color:red;">Gagal terhubung ke API: ${err.message}</td></tr>`;
        });
};

const resetEditMode = () => {
    editingProductId = null;
    formEl.reset();
    categoryInput.disabled = false;
    formHeading.textContent = '1. Tambah Transaksi Multi-Tabel (Kategori + Produk)';
    btnSubmit.textContent = 'Simpan (POST)';
    btnCancelEdit.style.display = 'none';
};

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = document.getElementById('product_name').value.trim();
    const priceVal = Number(document.getElementById('price').value);
    const stockVal = Number(document.getElementById('stock').value);

    if (editingProductId) {
        updateProductById(editingProductId, { name: nameVal, price: priceVal, stock: stockVal })
            .then((res) => {
                feedbackEl.style.color = '#15803d';
                feedbackEl.textContent = `✔ ${res.message || 'Produk berhasil diperbarui'}`;
                resetEditMode();
                loadCatalog();
            })
            .catch((err) => {
                feedbackEl.style.color = '#dc2626';
                feedbackEl.textContent = `✖ Error Update: ${err.message}`;
            });
    } else {
        const payload = {
            category_name: categoryInput.value.trim(),
            product_name: nameVal,
            price: priceVal,
            stock: stockVal
        };
        createProductTransaction(payload)
            .then((res) => {
                feedbackEl.style.color = '#15803d';
                feedbackEl.textContent = `✔ ${res.message} (ID Produk: #${res.data.id})`;
                formEl.reset();
                currentPage = 1;
                loadCatalog();
            })
            .catch((err) => {
                feedbackEl.style.color = '#dc2626';
                feedbackEl.textContent = `✖ Error Transaksi: ${err.message}`;
            });
    }
});

btnCancelEdit.addEventListener('click', resetEditMode);

tbodyEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-del')) {
        const id = e.target.getAttribute('data-id');
        if (confirm(`Yakin ingin menghapus produk ID #${id}?`)) {
            deleteProductById(id)
                .then(() => {
                    if (editingProductId === id) resetEditMode();
                    loadCatalog();
                })
                .catch((err) => alert(err.message));
        }
    } else if (e.target.classList.contains('btn-edit')) {
        editingProductId = e.target.getAttribute('data-id');
        document.getElementById('product_name').value = e.target.getAttribute('data-name');
        categoryInput.value = e.target.getAttribute('data-category');
        categoryInput.disabled = true; // Kategori induk tetap, update fokus ke detail produk
        document.getElementById('price').value = e.target.getAttribute('data-price');
        document.getElementById('stock').value = e.target.getAttribute('data-stock');

        formHeading.textContent = `Edit Produk #${editingProductId} (PUT)`;
        btnSubmit.textContent = 'Update (PUT)';
        btnCancelEdit.style.display = 'inline-block';
        formEl.scrollIntoView({ behavior: 'smooth' });
    }
});

document.getElementById('btn-search').addEventListener('click', () => {
    currentSearch = document.getElementById('search-input').value;
    currentPage = 1;
    loadCatalog();
});

document.getElementById('btn-reset').addEventListener('click', () => {
    document.getElementById('search-input').value = '';
    currentSearch = '';
    currentPage = 1;
    loadCatalog();
});

btnPrev.addEventListener('click', () => {
    if (currentPage > 1) { currentPage--; loadCatalog(); }
});
btnNext.addEventListener('click', () => { currentPage++; loadCatalog(); });

document.addEventListener('DOMContentLoaded', loadCatalog);