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

document.getElementById('restart').addEventListener('click', () => showScreen('welcome'));
