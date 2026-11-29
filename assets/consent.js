/* Crea8Hub cookie consent.
   Analytics runs unless the visitor declines. The banner shows until they choose; the choice
   is stored in this browser and can be changed at any time from the "Cookie settings" link
   in the footer. Declining switches analytics off and removes its cookies. */
(function () {
  var KEY = 'c8-consent';
  var GA = 'G-7112L7QDDS';
  var loaded = false;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
    }
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }

  function clearAnalyticsCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^_ga/.test(name)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var css = '' +
    '.c8c{position:fixed;left:16px;bottom:16px;z-index:120;max-width:420px;background:#0d0d0d;color:#e9e9e6;' +
    'border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:20px 20px 18px;box-shadow:0 18px 50px rgba(0,0,0,.45);' +
    'font:15px/1.55 Lato,"Helvetica Neue",Arial,sans-serif}' +
    '.c8c h2{margin:0 0 6px;font:800 13px/1.3 Raleway,"Helvetica Neue",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#84c226}' +
    '.c8c p{margin:0 0 14px}' +
    '.c8c a{color:#fff;text-decoration:underline}' +
    '.c8c-btns{display:flex;gap:10px;flex-wrap:wrap}' +
    '.c8c button{flex:1 1 140px;cursor:pointer;border-radius:999px;padding:12px 18px;font:700 12px/1 Raleway,"Helvetica Neue",Arial,sans-serif;' +
    'letter-spacing:.12em;text-transform:uppercase;border:1.5px solid #84c226}' +
    '.c8c .c8c-yes{background:#84c226;color:#0a0a0a}' +
    '.c8c .c8c-no{background:transparent;color:#fff}' +
    '.c8c button:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.c8c-link{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:inherit;cursor:pointer}' +
    '.c8c-link:hover{color:#84c226}' +
    '@media (max-width:560px){.c8c{left:10px;right:10px;bottom:10px;max-width:none}}';

  var box, styled = false;
  function addStyle() {
    if (styled) return;
    styled = true;
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }
  function show() {
    addStyle();
    if (box) { box.hidden = false; box.querySelector('.c8c-yes').focus(); return; }
    box = document.createElement('section');
    box.className = 'c8c';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-labelledby', 'c8c-title');
    box.innerHTML =
      '<h2 id="c8c-title">Cookies on this site</h2>' +
      '<p>We use analytics cookies to see which pages people find useful, so we can improve the site. ' +
      'You can accept them or turn them off. <a href="/privacy-policy/#s3">Read our privacy policy</a>.</p>' +
      '<div class="c8c-btns"><button type="button" class="c8c-yes">Accept</button>' +
      '<button type="button" class="c8c-no">Decline</button></div>';
    document.body.appendChild(box);
    box.querySelector('.c8c-yes').onclick = function () {
      setChoice('granted');
      box.hidden = true;
      loadAnalytics();
    };
    box.querySelector('.c8c-no').onclick = function () {
      var was = getChoice();
      setChoice('denied');
      window['ga-disable-' + GA] = true;
      box.hidden = true;
      clearAnalyticsCookies();
      if (was === 'granted' || loaded) location.reload();
    };
  }

  function addSettingsLink() {
    var ft = document.querySelector('footer');
    if (!ft) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'c8c-link';
    b.textContent = 'Cookie settings';
    b.onclick = show;
    var pp = ft.querySelector('a[href^="/privacy-policy"]');
    if (pp && pp.parentNode) {
      pp.parentNode.insertBefore(document.createTextNode(' · '), pp.nextSibling);
      pp.parentNode.insertBefore(b, pp.nextSibling.nextSibling);
    } else {
      var p = document.createElement('p');
      p.appendChild(b);
      ft.appendChild(p);
    }
  }

  window.c8Consent = { open: show };

  function init() {
    addStyle();
    addSettingsLink();
    var c = getChoice();
    if (c === 'denied') {
      window['ga-disable-' + GA] = true;
      clearAnalyticsCookies();
    } else {
      loadAnalytics();
      if (c !== 'granted') show();
    }
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); show(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
