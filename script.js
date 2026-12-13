const screens = [...document.querySelectorAll('.screen')];
const dots = [...document.querySelectorAll('.dot')];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  dots.forEach(dot => dot.classList.toggle('active', dot.dataset.go === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.go));
});

const restart = document.getElementById('restart');
if (restart) restart.addEventListener('click', () => showScreen('welcome'));

// Accessible four-photo lightbox
const viewer = document.getElementById('photoViewer');
const viewerImage = document.getElementById('viewerImage');
const viewerCaption = document.getElementById('viewerCaption');
const cards = [...document.querySelectorAll('#memories .memory-card')];
const closeButton = viewer?.querySelector('.viewer-close');
const prevButton = viewer?.querySelector('.viewer-prev');
const nextButton = viewer?.querySelector('.viewer-next');
let currentPhoto = 0;
let lastFocusedElement = null;

function showPhoto(index) {
  if (!cards.length || !viewer || !viewerImage) return;
  currentPhoto = (index + cards.length) % cards.length;
  const card = cards[currentPhoto];
  const image = card.querySelector('img');
  const caption = card.querySelector('figcaption p')?.textContent?.trim() || image?.alt || '';
  if (!image) return;
  viewerImage.src = image.currentSrc || image.src;
  viewerImage.alt = image.alt || 'Team memory';
  if (viewerCaption) viewerCaption.textContent = caption;
}

function openViewer(index) {
  if (!viewer) return;
  lastFocusedElement = document.activeElement;
  showPhoto(index);
  viewer.classList.add('open');
  viewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('viewer-open');
  closeButton?.focus();
}

function closeViewer() {
  if (!viewer) return;
  viewer.classList.remove('open');
  viewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('viewer-open');
  viewerImage?.removeAttribute('src');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

cards.forEach((card, index) => {
  card.addEventListener('click', () => openViewer(index));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openViewer(index);
    }
  });
});

closeButton?.addEventListener('click', closeViewer);
prevButton?.addEventListener('click', () => showPhoto(currentPhoto - 1));
nextButton?.addEventListener('click', () => showPhoto(currentPhoto + 1));
viewer?.addEventListener('click', event => {
  if (event.target === viewer) closeViewer();
});

document.addEventListener('keydown', event => {
  if (!viewer?.classList.contains('open')) return;
  if (event.key === 'Escape') closeViewer();
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
