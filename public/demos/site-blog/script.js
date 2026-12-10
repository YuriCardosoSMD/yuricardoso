let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');
let searchIcon = document.querySelector('#search-icon');
let searchForm = document.querySelector('.search-form');
let themeToggle = document.querySelector('#theme-toggle');

function applyBlogTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-sun', isDark);
      icon.classList.toggle('fa-moon', !isDark);
    }
  }
}

const storedTheme = localStorage.getItem('site-blog-theme');
const initialDark = storedTheme
  ? storedTheme === 'dark'
  : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyBlogTheme(initialDark);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark-mode');
    applyBlogTheme(nextDark);
    localStorage.setItem('site-blog-theme', nextDark ? 'dark' : 'light');
  });
}

menu.onclick = () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');
  searchIcon.classList.remove('fa-times');
  searchForm.classList.remove('active');
};

searchIcon.onclick = () => {
  searchIcon.classList.toggle('fa-times');
  searchForm.classList.toggle('active');
  menu.classList.remove('fa-times');
  navbar.classList.remove('active');
};

window.onscroll = () => {
  menu.classList.remove('fa-times');
  navbar.classList.remove('active');
  searchIcon.classList.remove('fa-times');
  searchForm.classList.remove('active');
};
