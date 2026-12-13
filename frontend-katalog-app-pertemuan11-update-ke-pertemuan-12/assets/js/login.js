import { loginUser, registerUser } from './api_service.js';

// Jika sudah memiliki token valid, langsung masuk ke dashboard
if (localStorage.getItem('access_token')) {
    window.location.replace('index.html');
}

const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

const authTitle = document.getElementById('auth-title');
const authSubtitle = document.getElementById('auth-subtitle');
const alertBox = document.getElementById('auth-alert');

const showAlert = (message, type = 'error') => {
    alertBox.textContent = message;
    alertBox.className = `alert-box ${type === 'success' ? 'alert-success' : 'alert-error'}`;
    alertBox.style.display = 'block';
};

const hideAlert = () => {
    alertBox.style.display = 'none';
};

// Fungsi Beralih Tampilan antara Login dan Register
const showLoginView = () => {
    hideAlert();
    registerSection.classList.add('hidden');
    loginSection.classList.remove('hidden');
    document.title = 'Masuk — Katalog Produk UMKM';
    authTitle.textContent = 'Selamat Datang';
    authSubtitle.textContent = 'Silakan masuk ke akun Anda untuk mengelola katalog produk.';
};

const showRegisterView = () => {
    hideAlert();
    loginSection.classList.add('hidden');
    registerSection.classList.remove('hidden');
    document.title = 'Daftar Akun — Katalog Produk UMKM';
    authTitle.textContent = 'Buat Akun Baru';
    authSubtitle.textContent = 'Lengkapi data di bawah untuk mendaftarkan akun baru.';
    document.getElementById('reg-username').focus();
};

document.getElementById('go-to-register').addEventListener('click', showRegisterView);
document.getElementById('go-to-login').addEventListener('click', showLoginView);

// 1. Proses Submit LOGIN
loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideAlert();

    const btnLogin = document.getElementById('btn-login');
    btnLogin.disabled = true;
    btnLogin.textContent = 'Memproses...';

    const payload = {
        username: document.getElementById('login-username').value.trim(),
        password: document.getElementById('login-password').value
    };

    try {
        const res = await loginUser(payload);
        const token = res.access_token || res.data?.access_token;

        if (!token) {
            throw new Error('Token autentikasi tidak ditemukan pada respons server.');
        }

        localStorage.setItem('access_token', token);
        window.location.replace('index.html');
    } catch (err) {
        showAlert(err.message, 'error');
    } finally {
        btnLogin.disabled = false;
        btnLogin.textContent = 'Masuk ke Dashboard';
    }
});

// 2. Proses Submit REGISTER
registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideAlert();

    const btnRegister = document.getElementById('btn-register');
    btnRegister.disabled = true;
    btnRegister.textContent = 'Mendaftarkan...';

    const usernameVal = document.getElementById('reg-username').value.trim();
    const payload = {
        username: usernameVal,
        email: document.getElementById('reg-email').value.trim(),
        password: document.getElementById('reg-password').value
    };

    try {
        const res = await registerUser(payload);
        registerForm.reset();

        // Otomatis kembali ke form Login dan isi username yang baru dibuat
        showLoginView();
        document.getElementById('login-username').value = usernameVal;
        document.getElementById('login-password').focus();
        showAlert(res.message || 'Akun berhasil dibuat! Silakan masukkan password untuk masuk.', 'success');
    } catch (err) {
        showAlert(err.message, 'error');
    } finally {
        btnRegister.disabled = false;
        btnRegister.textContent = 'Buat Akun Baru';
    }
});