// fab.js
(function () {
  // No mostrar el botón en la página de reserva para no duplicar CTA
  if (location.pathname.toLowerCase().includes('reserva')) return;

  const a = document.createElement('a');
  a.href = 'reserva.html';                   // destino del botón
  a.className = 'fab-reserva';
  a.setAttribute('aria-label', 'Reservar ahora');

  // Ícono (SVG liviano) + texto
  a.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 2v3M17 2v3M3.5 9.5h17M5 5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
    <span class="fab-label">RESERVA AHORA</span>
  `;

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(a);
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.hero-carousel');
  if (!root) return;

  const track = root.querySelector('.hc-track');
  const slides = root.querySelectorAll('.hc-slide');
  const dotsContainer = root.querySelector('.hc-dots');
  if (!track || slides.length === 0 || !dotsContainer) return;

  let index = 0;
  const total = slides.length;

  // Crear puntos
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      index = i;
      updateCarousel();
      restartAuto();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('button');

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  function nextSlide() {
    index = (index + 1) % total;
    updateCarousel();
  }

  let autoPlay = setInterval(nextSlide, 4000);

  function restartAuto() {
    clearInterval(autoPlay);
    autoPlay = setInterval(nextSlide, 4000);
  }

  // Opcional: pausar al pasar el mouse en desktop
  root.addEventListener('mouseenter', () => clearInterval(autoPlay));
  root.addEventListener('mouseleave', restartAuto);

  updateCarousel();
});