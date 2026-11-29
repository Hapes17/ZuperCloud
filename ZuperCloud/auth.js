// =========================================
// KONSTANTA PENYIMPANAN USER (LOCALSTORAGE)
// =========================================
const USERS_KEY = "zupercloud_users";
const SESSION_KEY = "zupercloud_session";
const THEME_KEY = "zupercloud_theme";

// Jika sudah login, langsung arahkan ke dashboard
if (localStorage.getItem(SESSION_KEY)) {
    window.location.href = "index.html";
}

// Buat akun admin bawaan jika belum ada user sama sekali
function initDefaultUsers() {
    let users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.length === 0) {
        users = [
            {
                fullname: "Admin Cloud",
                username: "admin",
                password: btoa("123456"),
                role: "Storage Owner",
                quotaGB: 500,
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    return users;
}

// =========================================
// ELEMEN DOM
// =========================================
const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authAlert = document.getElementById("authAlert");
const btnThemeToggle = document.getElementById("btnThemeToggle");

// =========================================
// TEMA DARK / LIGHT (SINKRON DENGAN DASHBOARD)
// =========================================
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    btnThemeToggle.innerHTML = theme === "dark"
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;
}

applyTheme(localStorage.getItem(THEME_KEY) || "dark");

btnThemeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

// =========================================
// ALERT & TAB SWITCHING
// =========================================
function showAlert(message, type = "error") {
    const icon = type === "success" ? "fa-circle-check" : "fa-circle-exclamation";
    authAlert.className = `auth-alert ${type}`;
    authAlert.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    authAlert.classList.remove("hidden");
}

function clearAlert() {
    authAlert.classList.add("hidden");
}

tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    clearAlert();
});

tabRegister.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    clearAlert();
});

// Toggle Show/Hide Password
document.querySelectorAll(".toggle-pass").forEach(btn => {
    btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.target);
        const isPass = input.type === "password";
        input.type = isPass ? "text" : "password";
        btn.innerHTML = isPass
            ? `<i class="fa-regular fa-eye-slash"></i>`
            : `<i class="fa-regular fa-eye"></i>`;
    });
});

// =========================================
// PROSES LOGIN
// =========================================
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAlert();

    const username = document.getElementById("loginUsername").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = initDefaultUsers();

    const found = users.find(u => u.username === username && u.password === btoa(password));
    if (!found) {
        showAlert("Username atau password salah. Silakan periksa kembali.", "error");
        return;
    }

    const sessionData = {
        fullname: found.fullname,
        username: found.username,
        role: found.role,
        quotaGB: found.quotaGB
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));

    showAlert(`Selamat datang kembali, ${found.fullname}! Membuka ruang cloud...`, "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 650);
});

// =========================================
// PROSES REGISTER (RUANG BARU TERPISAH)
// =========================================
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAlert();

    const fullname = document.getElementById("regFullname").value.trim();
    const username = document.getElementById("regUsername").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (!/^[a-z0-9_.-]{3,20}$/.test(username)) {
        showAlert("Username harus 3–20 karakter (hanya huruf kecil, angka, titik, atau underscore).", "error");
        return;
    }

    const users = initDefaultUsers();
    if (users.some(u => u.username === username)) {
        showAlert(`Username "${username}" sudah digunakan. Pilih username lain.`, "error");
        return;
    }

    const newUser = {
        fullname,
        username,
        password: btoa(password),
        role: "Personal User",
        quotaGB: 50,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    localStorage.setItem(SESSION_KEY, JSON.stringify({
        fullname: newUser.fullname,
        username: newUser.username,
        role: newUser.role,
        quotaGB: newUser.quotaGB
    }));

    showAlert("Akun berhasil dibuat! Menyiapkan ruang penyimpanan pribadi Anda...", "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 800);
});

// Jalankan inisialisasi akun bawaan
initDefaultUsers();