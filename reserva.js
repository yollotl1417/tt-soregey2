(() => {
  // =========================
  // 1) MENÚ HAMBURGUESA
  // =========================
  const toggle   = document.querySelector('.menu-toggle');
  const nav      = document.querySelector('.nav-menu');
  const dropRoot = document.querySelector('.dropdown');      // contenedor
  const dropLink = dropRoot ? dropRoot.querySelector('a') : null; // el <a> "SERVICIOS"

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(opened));
    });

    // Abrir/cerrar submenú sólo en móvil
    if (dropLink && dropRoot) {
      dropLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          dropRoot.classList.toggle('open');
        }
      });
    }

    // Si pasa a desktop, cerramos paneles
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        nav.classList.remove('open');
        dropRoot && dropRoot.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // =========================
  // 2) FORMULARIO DE RESERVA
  // =========================
  const form        = document.getElementById('form-reserva');
  const origenSel   = document.getElementById('origen');
  const destinoSel  = document.getElementById('destino');

  // helper: tipo (aeropuerto/hotel) según data-tipo del option seleccionado
  const tipoDe = (selectEl) =>
    selectEl?.selectedOptions?.[0]?.dataset?.tipo?.toLowerCase() || '';

  if (form && origenSel && destinoSel) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // 2.1 Validación Aeropuerto ↔ Hotel
      const tO = tipoDe(origenSel);   // 'aeropuerto' o 'hotel'
      const tD = tipoDe(destinoSel);  // 'aeropuerto' o 'hotel'

      // Debe ser uno aeropuerto y el otro hotel
      if (!tO || !tD || tO === tD) {
        alert('Regla: debe ser Aeropuerto ↔ Hotel (una de las dos opciones debe ser Aeropuerto y la otra Hotel).');
        return;
      }

      // 2.2 Tomar datos del formulario
      const datos = Object.fromEntries(new FormData(form).entries());

      // Normalizaciones útiles
      if (datos.personas) datos.personas = parseInt(datos.personas, 10) || 0;

      // 2.3 Guardar para la página de resultados
      sessionStorage.setItem('reserva', JSON.stringify(datos));

      // 2.4 Ir a resultados
      window.location.href = 'resultadoreserva.html';
    });
  }
})();

// resultados.js
document.addEventListener('DOMContentLoaded', async () => {
  // 1) Recuperar datos del formulario
  const reserva = JSON.parse(sessionStorage.getItem('reserva') || '{}');

  // Si en el select usaste "uno, dos, tres...", conviértelo a número:
  const mapaNums = { uno:1, dos:2, tres:3, cuatro:4, cinco:5, seis:6, siete:7, ocho:8 };
  const personas = Number(reserva.personas) || mapaNums[reserva.personas] || 1;

  // 2) Cargar tabla de precios
  let tabla = [];
  try {
    const res = await fetch('precios.json');         // o 'data/precios.json'
    tabla = await res.json();
  } catch (e) {
    console.error('No pude cargar precios.json', e);
  }

  // 3) Buscar coincidencia origen+destino+rango
  const fila = tabla.find(f =>
    f.origen === reserva.origen &&
    f.destino === reserva.destino &&
    personas >= f.rango.min &&
    personas <= f.rango.max
  );

  // 4) Calcular total (si no hay fila, deja 0 o muestra mensaje)
  const total = fila ? fila.precio : 0;

  // 5) Pintar en tu HTML de resultados (ajusta los IDs a los que uses)
  const $ = (id) => document.getElementById(id);
  $('r-nombre').textContent   = reserva.nombre || '';
  $('r-telefono').textContent = reserva.numtel || '';
  $('r-correo').textContent   = reserva.correo || '';
  $('r-origen').textContent   = document.querySelector('#origen option[value="${reserva.origen}"]')?.textContent || reserva.origen;
  $('r-destino').textContent  = document.querySelector('#destino option[value="${reserva.destino}"]')?.textContent || reserva.destino;
  $('r-fecha').textContent    = reserva.fecha || '';
  $('r-hora').textContent     = reserva.hora || '';
  $('r-vuelo').textContent    = reserva.vuelo || '';
  $('r-personas').textContent = personas.toString();
  $('r-peticiones').textContent = reserva.peticiones || '';
  $('r-total').textContent    = '$${total.toFixed(2)} MXN';
});

