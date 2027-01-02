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

// 🔹 Track de clics en WhatsApp (CONVERSIÓN IMPORTANTE)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href*="wa.me/573012710046"]').forEach(function (link) {
    link.addEventListener('click', function () {
      gtag('event', 'whatsapp_click', {
        'event_category': 'conversion',
        'event_label': 'solicitud_mariachi',
        'value': 1
      });
    });
  });
});
