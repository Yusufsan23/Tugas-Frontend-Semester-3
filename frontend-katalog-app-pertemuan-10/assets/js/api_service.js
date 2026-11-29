const API_BASE_URL = 'http://127.0.0.1:5000/api/v1';

// Helper untuk mengekstrak pesan error dari format Response Envelope backend
const parseErrorMessage = async (response, fallbackMessage) => {
    try {
        const errBody = await response.json();
        if (errBody.message) return errBody.message;
        if (errBody.errors) {
            return Object.values(errBody.errors).join(', ');
        }
    } catch (_) {
        // Abaikan jika body bukan JSON
    }
    return `${fallbackMessage} (Status: ${response.status})`;
};

// 1. HTTP GET: Ambil Produk dengan Pagination & Search
export const fetchPaginatedProducts = async (page = 1, perPage = 5, search = '') => {
    const params = new URLSearchParams({
        page: page,
        per_page: perPage,
        search: search.trim()
    });

    const response = await fetch(`${API_BASE_URL}/products?${params.toString()}`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) {
        throw new Error(await parseErrorMessage(response, 'Gagal memuat produk'));
    }
    return response.json(); // { status, data, pagination }
};

// 2. HTTP POST: Transaksi Atomik Multi-Tabel (Kategori + Produk)
export const createProductTransaction = async (transactionPayload) => {
    // Pastikan key sesuai backend: { category_name, name, price, stock }
    const payload = {
        category_name: transactionPayload.category_name,
        name: transactionPayload.name ?? transactionPayload.product_name,
        price: Number(transactionPayload.price),
        stock: Number(transactionPayload.stock ?? 0)
    };

    const response = await fetch(`${API_BASE_URL}/products/transaction-demo`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(await parseErrorMessage(response, 'Gagal menyimpan transaksi produk'));
    }
    return response.json(); // { status, message, data }
};

// 3. HTTP PUT: Update Produk Berdasarkan ID
export const updateProductById = async (productId, updatePayload) => {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(updatePayload)
    });

    if (!response.ok) {
        throw new Error(await parseErrorMessage(response, 'Gagal memperbarui produk'));
    }
    return response.json();
};

// 4. HTTP DELETE: Hapus Produk Berdasarkan ID
export const deleteProductById = async (productId) => {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) {
        throw new Error(await parseErrorMessage(response, 'Gagal menghapus produk'));
    }
    return response.json(); // { status, message }
};

// 5. Tambahan untuk Categories & UMKMs (sesuai categories_routes.py & umkm_routes.py)
export const fetchCategories = async () => {
    const response = await fetch(`${API_BASE_URL}/categories`, {
        headers: { 'Accept': 'application/json' }
    });
    if (!response.ok) throw new Error(await parseErrorMessage(response, 'Gagal memuat kategori'));
    return response.json();
};

export const fetchUmkms = async () => {
    const response = await fetch(`${API_BASE_URL}/umkms`, {
        headers: { 'Accept': 'application/json' }
    });
    if (!response.ok) throw new Error(await parseErrorMessage(response, 'Gagal memuat UMKM'));
    return response.json();
};