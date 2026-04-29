const BASE_URL = 'http://localhost:5000';

// ELEMENTS

const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

const loading = document.getElementById('loading');

const profileBox = document.getElementById('profileBox');

const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const profileRole = document.getElementById('profileRole');

const toast = document.getElementById('toast');

const themeToggle = document.getElementById('themeToggle');


// =========================
// TAB SWITCHING
// =========================

loginTab.addEventListener('click', () => {

    loginTab.classList.add('active');
    registerTab.classList.remove('active');

    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTab.addEventListener('click', () => {

    registerTab.classList.add('active');
    loginTab.classList.remove('active');

    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});


// =========================
// REGISTER
// =========================

registerForm.addEventListener('submit', async(e) => {

    e.preventDefault();

    loading.style.display = 'block';

    const name =
        document.getElementById('registerName').value;

    const email =
        document.getElementById('registerEmail').value;

    const password =
        document.getElementById('registerPassword').value;

    try {

        const response =
            await fetch(`${BASE_URL}/api/auth/register`, {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

        const data = await response.json();

        loading.style.display = 'none';

        if (response.ok) {

            showToast('Registration Successful');

            localStorage.setItem('token', data.token);

            getProfile(data.token);

        } else {

            showToast(data.message, true);
        }

    } catch (error) {

        loading.style.display = 'none';

        showToast('Server Error', true);

        console.log(error);
    }
});


// =========================
// LOGIN
// =========================

loginForm.addEventListener('submit', async(e) => {

    e.preventDefault();

    loading.style.display = 'block';

    const email =
        document.getElementById('loginEmail').value;

    const password =
        document.getElementById('loginPassword').value;

    try {

        const response =
            await fetch(`${BASE_URL}/api/auth/login`, {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    email,
                    password
                })
            });

        const data = await response.json();

        loading.style.display = 'none';

        if (response.ok) {

            showToast('Login Successful');

            localStorage.setItem('token', data.token);

            getProfile(data.token);

        } else {

            showToast(data.message, true);
        }

    } catch (error) {

        loading.style.display = 'none';

        showToast('Server Error', true);

        console.log(error);
    }
});


// =========================
// GET PROFILE
// =========================

async function getProfile(token) {

    try {

        const response =
            await fetch(`${BASE_URL}/api/user/profile`, {

                method: 'GET',

                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

        const data = await response.json();

        if (response.ok) {

            profileBox.style.display = 'block';

            profileName.innerText = data.name;
            profileEmail.innerText = data.email;
            profileRole.innerText = data.role;

        } else {

            showToast('Unauthorized', true);
        }

    } catch (error) {

        console.log(error);
    }
}


// =========================
// AUTO LOGIN
// =========================

window.addEventListener('DOMContentLoaded', () => {

    const token = localStorage.getItem('token');

    if (token) {

        getProfile(token);
    }

    // LOAD THEME

    const savedTheme =
        localStorage.getItem('theme');

    if (savedTheme === 'light') {

        document.body.classList.add('light-mode');

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';
    }
});


// =========================
// LOGOUT
// =========================

document
    .getElementById('logoutBtn')

.addEventListener('click', () => {

    localStorage.removeItem('token');

    profileBox.style.display = 'none';

    showToast('Logged Out');
});


// =========================
// PASSWORD TOGGLE
// =========================

const loginPassword =
    document.getElementById('loginPassword');

const loginEye =
    document.getElementById('loginEye');

loginEye.addEventListener('click', () => {

    if (loginPassword.type === 'password') {

        loginPassword.type = 'text';

        loginEye.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        loginPassword.type = 'password';

        loginEye.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    }
});


const registerPassword =
    document.getElementById('registerPassword');

const registerEye =
    document.getElementById('registerEye');

registerEye.addEventListener('click', () => {

    if (registerPassword.type === 'password') {

        registerPassword.type = 'text';

        registerEye.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>';

    } else {

        registerPassword.type = 'password';

        registerEye.innerHTML =
            '<i class="fa-solid fa-eye"></i>';
    }
});


// =========================
// TOAST NOTIFICATION
// =========================

function showToast(message, error = false) {

    toast.innerText = message;

    toast.classList.add('show');

    if (error) {

        toast.classList.add('error');

    } else {

        toast.classList.remove('error');
    }

    setTimeout(() => {

        toast.classList.remove('show');

    }, 3000);
}


// =========================
// DARK / LIGHT MODE
// =========================

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('light-mode');

    const isLight =
        document.body.classList.contains('light-mode');

    if (isLight) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem('theme', 'light');

    } else {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem('theme', 'dark');
    }
});