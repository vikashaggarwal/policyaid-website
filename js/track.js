// Policy Aid conversion tracking. Sends no names, numbers or message text.
(function () {
  var ID = 'G-1M6BFS5WBG';
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(g);
    gtag('js', new Date());
    gtag('config', ID);
  }

  var landing = location.pathname;
  try {
    landing = sessionStorage.getItem('pa_landing') || landing;
    sessionStorage.setItem('pa_landing', landing);
  } catch (e) {}

  function send(name, extra) {
    var p = { landing_page: landing, page_path: location.pathname };
    try { var v = localStorage.getItem('pa_hero'); if (v) p.hero_variant = v; } catch (e) {}
    for (var k in extra) p[k] = extra[k];
    gtag('event', name, p);
  }
  window.paTrack = send;

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href], button.q-btn');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me/') > -1) send('whatsapp_click');
    else if (h.indexOf('tel:') === 0) send('call_click');
    else if (a.className && String(a.className).indexOf('q-btn') > -1) send('quote_click');
  }, true);

  var started = [];
  document.addEventListener('focusin', function (e) {
    var f = e.target.closest && e.target.closest('form, #quoteForm');
    if (!f || started.indexOf(f) > -1) return;
    started.push(f);
    send('form_start', { form_id: f.id || 'form' });
  });
  document.addEventListener('submit', function (e) {
    send('generate_lead', { form_id: e.target.id || 'form' });
  }, true);
})();
