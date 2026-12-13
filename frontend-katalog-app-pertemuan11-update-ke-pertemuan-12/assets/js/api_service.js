const API_BASE_URL = 'http://127.0.0.1:5000/api/v1';

// Helper membaca JSON secara aman (mencegah crash jika server mengirim HTML error)
const parseJsonSafe = async (response) => {
    try {
        return await response.json();
    } catch {
        return {};
    }
};

// Wrapper authFetch() untuk menyisipkan Bearer Token & menangani 401 otomatis
export const authFetch = async (url, options = {}) => {
    const token = localStorage.getItem('access_token');
    const headers = {
        'Accept': 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers
    };

    const response = await fetch(url, { ...options, headers });

    if (response.status === 401) {
        localStorage.removeItem('access_token');
        window.location.replace('./login.html');
        throw new Error('Sesi berakhir atau tidak terotorisasi (401). Mengalihkan ke login...');
    }

    return response;
};

// ==========================================
// 0. AUTHENTICATION (Login & Register)
// ==========================================
export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(credentials)
    });

    const result = await parseJsonSafe(response);
    if (!response.ok) {
        throw new Error(result.message || 'Username atau password salah.');
    }
    return result;
};

export const registerUser = async (registerPayload) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(registerPayload)
    });

    const result = await parseJsonSafe(response);
    if (!response.ok) {
        const validationMsg = result.errors ? Object.values(result.errors).flat().join(', ') : '';
        throw new Error(result.message || validationMsg || 'Gagal mendaftarkan akun.');
    }
    return result;
};

// ==========================================
// 1. HTTP GET (Pagination & Search Server-Side)
// ==========================================
export const fetchPaginatedProducts = async (page = 1, perPage = 5, search = '') => {
    const params = new URLSearchParams({
        page: page,
        per_page: perPage,
        search: search.trim()
    });

    const response = await authFetch(`${API_BASE_URL}/products?${params.toString()}`, {
        method: 'GET'
    });

    if (!response.ok) {
        throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
    }

    return await response.json();
};

// ==========================================
// 2. HTTP POST (Transaksi Atomik Multi-Tabel 1:N)
// ==========================================
export const createProductTransaction = async (transactionPayload) => {
    const response = await authFetch(`${API_BASE_URL}/products/transaction-demo`, {
        method: 'POST',
        body: JSON.stringify(transactionPayload)
    });

    const result = await parseJsonSafe(response);

    if (!response.ok) {
        throw new Error(result.message || `Gagal menyimpan transaksi (Status: ${response.status})`);
    }

    return result;
};

// ==========================================
// 3. HTTP PUT (Update Data Produk)
// ==========================================
export const updateProductById = async (productId, updatePayload) => {
    const response = await authFetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'PUT',
        body: JSON.stringify(updatePayload)
    });

    const result = await parseJsonSafe(response);

    if (!response.ok) {
        throw new Error(result.message || `Gagal memperbarui produk (Status: ${response.status})`);
    }

    return result;
};

// ==========================================
// 4. HTTP DELETE (Hapus Produk Berdasarkan ID)
// ==========================================
export const deleteProductById = async (productId) => {
    const response = await authFetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'DELETE'
    });

    const result = await parseJsonSafe(response);

    if (!response.ok) {
        throw new Error(result.message || `Gagal menghapus produk (Status: ${response.status})`);
    }

    return result;
};