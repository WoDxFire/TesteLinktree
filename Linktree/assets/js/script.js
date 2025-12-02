document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        body.className = savedTheme;
    } else if (systemPrefersDark) {
        body.className = 'dark-theme';
    } else {
        body.className = 'light-theme';
    }

    function updateButtonText() {
        if (body.classList.contains('dark-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i> <span>Modo Claro</span>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i> <span>Modo Escuro</span>';
        }
    }


    updateButtonText();

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
        updateButtonText();
    });
});