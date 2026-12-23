(function () {
  var PIXEL_ID = '3456202071242260';
  var KEY = 'kd_cookie_consent';

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function loadPixel() {
    if (window.fbq) { return; }
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  // Sends an event to Meta when a visitor clicks a booking, WhatsApp,
  // email or form link. Does nothing unless the pixel is running,
  // which only happens after the visitor has clicked Accept.
  function trackClick(e) {
    if (!window.fbq) { return; }
    var el = e.target;
    while (el && el.tagName !== 'A') { el = el.parentNode; }
    if (!el || !el.href) { return; }
    var href = el.href.toLowerCase();

    if (href.indexOf('setmore') > -1) {
      fbq('track', 'Schedule');
    } else if (href.indexOf('wa.me') > -1 || href.indexOf('whatsapp.com') > -1) {
      fbq('track', 'Contact');
    } else if (href.indexOf('mailto:') === 0) {
      fbq('track', 'Contact');
    } else if (href.indexOf('forms.gle') > -1 || href.indexOf('docs.google.com/forms') > -1) {
      fbq('track', 'Lead');
    }
  }

  function removeBanner() {
    var el = document.getElementById('kd-cookie-banner');
    if (el) { el.parentNode.removeChild(el); }
  }

  function showBanner() {
    if (document.getElementById('kd-cookie-banner')) { return; }

    var style = document.createElement('style');
    style.textContent =
      '#kd-cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;' +
      'background:#fff;color:#222;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);' +
      'padding:20px;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;z-index:99999;}' +
      '#kd-cookie-banner p{margin:0 0 14px;}' +
      '#kd-cookie-banner a{color:#222;text-decoration:underline;}' +
      '#kd-cookie-banner .kd-btns{display:flex;gap:10px;flex-wrap:wrap;}' +
      '#kd-cookie-banner button{flex:1 1 140px;padding:12px 16px;border-radius:8px;border:2px solid #222;' +
      'background:#222;color:#fff;font-size:15px;font-weight:700;cursor:pointer;}' +
      '#kd-cookie-banner button.kd-decline{background:#fff;color:#222;}';
    document.head.appendChild(style);

    var banner = document.createElement('div');
    banner.id = 'kd-cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie settings');
    banner.innerHTML =
      '<p>We use a Meta pixel cookie to understand how people find our site and to show our ads to the right people. ' +
      'It only runs if you accept. You can read more in our <a href="privacy-policy.html">privacy policy</a>.</p>' +
      '<div class="kd-btns">' +
      '<button type="button" class="kd-accept">Accept</button>' +
      '<button type="button" class="kd-decline">Decline</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.querySelector('.kd-accept').addEventListener('click', function () {
      setChoice('accepted');
      removeBanner();
      loadPixel();
    });
    banner.querySelector('.kd-decline').addEventListener('click', function () {
      setChoice('declined');
      removeBanner();
    });
  }

  window.openCookieSettings = showBanner;

  function init() {
    document.addEventListener('click', trackClick);
    var choice = getChoice();
    if (choice === 'accepted') {
      loadPixel();
    } else if (choice !== 'declined') {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
