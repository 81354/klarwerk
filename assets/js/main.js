/* Main JS for Klarwerk demo site: mobile nav, mockup messages, contact form, cookie banner */
(function(){
  'use strict';

  // Helper: show toast
  function showToast(message){
  var toast = document.getElementById('toast');
  if(!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.setAttribute('aria-hidden','false');
  setTimeout(function(){
    toast.hidden = true;
    toast.setAttribute('aria-hidden','true');
  },4000);
}

  // Mobile nav toggle — support new markup (class .nav-toggle and id primary-navigation)
  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-navigation') || document.getElementById('primary-nav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', function(){
      var open = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Set aria-current based on pathname (degrades gracefully)
  try{
    var links = document.querySelectorAll('.primary-nav a');
    var currentPage = window.location.pathname.split('/').pop();
    if(!currentPage) currentPage = 'index.html';
    links.forEach(function(a){
      var href = a.getAttribute('href');
      if(href && href === currentPage){
        a.setAttribute('aria-current','page');
      }
    });
  }catch(e){}

 

  // Contact form mock
  var contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      // Simple validation
      var name = contactForm.querySelector('#name').value.trim();
      var email = contactForm.querySelector('#email').value.trim();
      var consent = contactForm.querySelector('#consent').checked;
      if(!name || !email || !consent){
        return;
      }
      contactForm.reset();
    });
  }

  // Cookie banner (optional)
  function initCookieBanner(){
    if(document.getElementById('cookie-banner')) return;
    var consent = localStorage.getItem('klarwerk_cookie_choice');
    if(consent) return;
    var banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.setAttribute('role','region');
    banner.setAttribute('aria-label','Cookie Hinweise');
    banner.tabIndex = 0;
    banner.className = 'cookie-banner';
    banner.innerHTML = '<div><strong>Cookie‑Präferenz</strong><div style="color:#666;margin-top:.25rem"> Wählen Sie Ihre Präferenz. <a href="datenschutz.html">Datenschutzerklärung</a></div></div><div class="cookie-actions"><button id="cookie-accept" class="btn btn-primary">Alle akzeptieren</button><button id="cookie-necessary" class="btn btn-ghost">Nur notwendige Cookies</button></div>';
    document.body.appendChild(banner);
    // avoid covering content: add bottom padding to body while banner visible
    var adjustPadding = function(){
      var h = banner.getBoundingClientRect().height + 16; // extra
      document.body.style.paddingBottom = h + 'px';
    };
    adjustPadding();
    window.addEventListener('resize', adjustPadding);
    document.getElementById('cookie-accept').addEventListener('click', function(){
      localStorage.setItem('klarwerk_cookie_choice','all');
      banner.remove();
      document.body.style.paddingBottom = '';
    });
    document.getElementById('cookie-necessary').addEventListener('click', function(){
      localStorage.setItem('klarwerk_cookie_choice','necessary');
      banner.remove();
      document.body.style.paddingBottom = '';
    });
  }
  // Delay to avoid interrupting keyboard users immediately
  setTimeout(initCookieBanner,1200);

})();
