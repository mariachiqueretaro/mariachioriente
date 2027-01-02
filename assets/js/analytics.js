window.dataLayer = window.dataLayer || [];
function gtag() {dataLayer.push(arguments);}
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied'
});

gtag('js', new Date());
gtag('config', 'G-RZECG7MLFJ', {
  'send_page_view': true,
  'page_title': document.title
});

// Do not compete with critical first-paint resources. Preserve the event queue
// and all consent defaults; request the tag immediately for a conversion.
let googleAnalyticsLoaded = false;
function loadGoogleAnalytics() {
  if (googleAnalyticsLoaded) return;
  googleAnalyticsLoaded = true;
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-RZECG7MLFJ';
  document.head.appendChild(tag);
}
window.addEventListener('load', loadGoogleAnalytics, {once: true});
setTimeout(loadGoogleAnalytics, 1800);

// 🔹 Track de clics en WhatsApp (CONVERSIÓN IMPORTANTE)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href*="wa.me/573012710046"]').forEach(function (link) {
    link.addEventListener('click', function () {
      gtag('event', 'whatsapp_click', {
        'event_category': 'conversion',
        'event_label': 'solicitud_mariachi',
        'value': 1
      });
      loadGoogleAnalytics();
    });
  });
});
