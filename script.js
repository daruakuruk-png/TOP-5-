const body = document.body;
const themeBtn = document.getElementById('themeBtn');

function setTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        localStorage.setItem('site-theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('site-theme', 'light');
    }
}

if (localStorage.getItem('site-theme') === 'dark') {
    setTheme(true);
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark-mode');
        setTheme(!isCurrentlyDark); 
    });
}

window.addEventListener('storage', (event) => {
    if (event.key === 'site-theme') {
        setTheme(event.newValue === 'dark');
    }
});

// Burger menu functionality
const burgerCheck = document.getElementById('burger-check');
const navLinks = document.querySelector('.nav-links');

if (burgerCheck && navLinks) {
    burgerCheck.addEventListener('change', () => {
        if (burgerCheck.checked) {
            navLinks.style.left = '0';
        } else {
            navLinks.style.left = '-100%';
        }
    });
}

function setTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        localStorage.setItem('site-theme', 'dark');
        if(themeBtn) themeBtn.checked = true; 
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('site-theme', 'light');
        if(themeBtn) themeBtn.checked = false; 
    }
}


