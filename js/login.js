document.addEventListener('DOMContentLoaded', () => {
const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');

  // Példafelhasználó (frontend demo)
const demoUser = {
    username: 'gergo',
    password: '1234'
};

  // Ha már be van jelentkezve, átirányítás főoldalra
if (localStorage.getItem('loggedIn') === 'true') {
    window.location.href = 'index.html';
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === demoUser.username && password === demoUser.password) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', username);
    window.location.href = 'index.html';
    } else {
    errorMsg.textContent = 'Hibás felhasználónév vagy jelszó!';
    }
});
});
