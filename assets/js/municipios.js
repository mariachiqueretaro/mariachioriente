window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, {passive: true});

// Native fragment navigation works with CSS scroll-padding and updates the URL.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function () {
    if (this.getAttribute('href') !== '#') closeMobileMenu();
  });
});

// Fecha mínima en hora LOCAL (no UTC)
const dateInput = document.getElementById('date');
function todayLocal() {
  const t = new Date();
  t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
  return t.toISOString().split('T')[0];
}
if (dateInput) dateInput.min = todayLocal();

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this));

  // Comparación de strings YYYY-MM-DD: evita problemas de zona horaria
  if (data.date < todayLocal()) {
    alert('Por favor selecciona una fecha válida (hoy o futura) para tu evento con mariachi.');
    return;
  }

  const eventLabel = this.eventType.selectedOptions[0].text;
  const contacto = [data.phone, data.email].filter(Boolean).join(' | ');
  const text =
    '🎺 *Solicitud de Mariachi - ' + document.body.dataset.municipio + '*\n\n' +
    '*Nombre:* ' + data.name + '\n' +
    '*Evento:* ' + eventLabel + '\n' +
    '*Ubicación:* ' + (data.location || 'Por definir') + '\n' +
    '*Fecha:* ' + data.date + '\n' +
    '*Contacto:* ' + contacto + '\n\n' +
    '*Mensaje:* ' + data.message + '\n\n' +
    'Quedo atento a su respuesta. ¡Gracias!';

  // Conversión: envío del formulario
  if (typeof gtag === 'function') {
    gtag('event', 'whatsapp_click', {
      'event_category': 'conversion',
      'event_label': 'formulario_mariachi',
      'value': 1
    });
    if (typeof loadGoogleAnalytics === 'function') loadGoogleAnalytics();
  }

  window.open('https://wa.me/573012710046?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  this.reset();
  alert('¡Gracias por contactar a Mariachi Querétaro! Te redirigiremos a WhatsApp para completar tu solicitud.');
});

const mobileMenu = document.querySelector('.mobile-menu');
function closeMobileMenu() {
  document.querySelector('.nav-links').classList.remove('active');
  mobileMenu.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-label', 'Abrir menú');
}
mobileMenu.addEventListener('click', function () {
  const navLinks = document.querySelector('.nav-links');
  const isOpen = navLinks.classList.toggle('active');
  this.setAttribute('aria-expanded', String(isOpen));
  this.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeMobileMenu();
  }
});

// Cerrar banner de Google Reviews
const closeBtn = document.getElementById('closeReviewBanner');
const banner = document.getElementById('googleReviewBanner');
if (closeBtn && banner) {
  closeBtn.addEventListener('click', () => {
    banner.classList.add('hidden');
  });
}

// Preferencias de privacidad para Google Analytics
const cookieBanner = document.getElementById('cookieBanner');
let savedConsent = null;
try {
  savedConsent = localStorage.getItem('analyticsConsent');
} catch {
  // Local storage may be unavailable in private/restricted browsers.
}
function saveConsent(status) {
  try {
    localStorage.setItem('analyticsConsent', status);
  } catch {
    // Apply consent for the current page even when it cannot be persisted.
  }
}

function updateAnalyticsConsent(status) {
  if (typeof gtag !== 'function') return;
  gtag('consent', 'update', {
    'analytics_storage': status === 'granted' ? 'granted' : 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied'
  });
}

if (savedConsent) {
  cookieBanner.classList.add('hidden');
  updateAnalyticsConsent(savedConsent);
}

document.getElementById('acceptCookies').addEventListener('click', function () {
  saveConsent('granted');
  updateAnalyticsConsent('granted');
  if (typeof loadGoogleAnalytics === 'function') loadGoogleAnalytics();
  cookieBanner.classList.add('hidden');
});

document.getElementById('rejectCookies').addEventListener('click', function () {
  saveConsent('denied');
  updateAnalyticsConsent('denied');
  cookieBanner.classList.add('hidden');
});
