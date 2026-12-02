// Light and Dark Theme slider switcher

const root = document.documentElement;
const themeSwitch = document.getElementById('theme-toggle');

if (!root.dataset.theme) {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    root.dataset.theme = saved || 'dark';
}

function updateThemeSwitch() {
    themeSwitch.setAttribute('aria-checked', root.dataset.theme === 'dark');
}

themeSwitch.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    updateThemeSwitch();
});

updateThemeSwitch();