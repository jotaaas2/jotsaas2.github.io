const toggleBtn = document.getElementById('theme-toggle');

// Проверяем сохраненную тему при загрузке страницы
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
}

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
