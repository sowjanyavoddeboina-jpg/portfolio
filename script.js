const links = document.querySelectorAll('a[href^="#"]');
links.forEach((link) => link.addEventListener('click', (event) => {
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: 'smooth' });
}));
const moreButton = document.querySelector('.view-more');
moreButton?.addEventListener('click', () => {
  document.querySelectorAll('.extra-project').forEach((card) => { card.style.display = 'block'; });
  moreButton.remove();
});
