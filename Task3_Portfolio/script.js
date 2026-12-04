document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.getElementById('menu');
const links = document.getElementById('navLinks');
menu.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => links.classList.remove('open')));
