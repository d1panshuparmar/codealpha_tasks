const gallery = document.getElementById('gallery');
const filters = document.querySelectorAll('.filter');
const lightbox = document.getElementById('lightbox');
const largeImage = document.getElementById('largeImage');
const counter = document.getElementById('counter');
let visibleImages = [];
let currentIndex = 0;

function updateImages() {
  visibleImages = [...gallery.querySelectorAll('img')].filter(img => img.style.display !== 'none');
}
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.category;
  gallery.querySelectorAll('img').forEach(img => {
    img.style.display = category === 'all' || img.dataset.category === category ? 'block' : 'none';
  });
  updateImages();
}));

function showImage(index) {
  if (!visibleImages.length) return;
  currentIndex = (index + visibleImages.length) % visibleImages.length;
  largeImage.src = visibleImages[currentIndex].src;
  largeImage.alt = visibleImages[currentIndex].alt;
  counter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;
}
gallery.addEventListener('click', event => {
  if (event.target.tagName !== 'IMG') return;
  updateImages();
  currentIndex = visibleImages.indexOf(event.target);
  showImage(currentIndex);
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden', 'false');
});
document.getElementById('next').addEventListener('click', () => showImage(currentIndex + 1));
document.getElementById('prev').addEventListener('click', () => showImage(currentIndex - 1));
function closeLightbox() {
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('show')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
});
updateImages();
