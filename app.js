// Back-to-top button
const toTop = document.getElementById('toTop');
function onScroll() {
  if (window.scrollY > 300) toTop.classList.add('show');
  else toTop.classList.remove('show');
}
window.addEventListener('scroll', onScroll);

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Simple form handlers
document.getElementById('bookForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! We will contact you shortly.');
});
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent!');
});
