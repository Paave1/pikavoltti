/* Language toggle, intersection animations, simple form handler, PWA */
const translations = {
  fi: {
    meta_title: 'Pikavoltti Oy – Sähköpalvelut Uudellamaalla',
    meta_desc: 'Nopeat ja luotettavat sähkötyöt: asennukset, vikakorjaukset, latauspisteet. Palvelemme Helsingissä, Espoossa, Vantaalla ja koko Uudellamaalla.',
    nav_services: 'Palvelut', nav_projects: 'Referenssit', nav_about: 'Meistä', nav_contact: 'Yhteys',
    cta_quote: 'Pyydä tarjous', cta_call: 'Soita nyt',
    hero_title: 'Sähköpalvelut – nopeasti ja luotettavasti',
    hero_subtitle: 'Asennukset, huollot ja vikakorjaukset. Yrityksille ja kotitalouksille. 24/7 hätäpäivystys.',
    trust1: 'Sertifioitu sähköurakoitsija', trust2: 'Työtakuu ja dokumentointi', trust3: 'Nopea vaste Uudellamaalla',
    services_title: 'Palvelut', services_sub: 'Kattavat ratkaisut yrityksille ja kotitalouksille',
    svc1_title: 'Sähköasennukset', svc1_desc: 'Uudisrakennus ja saneeraus, keskukset, kaapelointi, valaistus.',
    svc2_title: 'Vikakorjaukset', svc2_desc: 'Nopea vianhaku ja korjaus. 24/7 hätäpäivystys.',
    svc3_title: 'EV-lataus', svc3_desc: 'Sähköauton latausasemien suunnittelu ja asennus.',
    svc4_title: 'Sähkötarkastus', svc4_desc: 'Mittaustulokset ja dokumentointi määräysten mukaan.',
    svc5_title: 'Aurinkosähkö', svc5_desc: 'Paneelien ja inverttereiden asennus ja käyttöönotto.',
    svc6_title: 'Älykoti', svc6_desc: 'KNX, Zigbee, Wi‑Fi – automaatio ja ohjausratkaisut.',
    projects_title: 'Referenssit', projects_sub: 'Viimeisimpiä toteutuksia',
    prj1: 'Toimiston valaistusuudistus, Helsinki', prj2: 'EV-latausratkaisut taloyhtiölle, Espoo', prj3: 'Aurinkosähköjärjestelmä omakotitaloon, Vantaa',
    about_title: 'Meistä', about_p1: 'PikaVoltti on ketterä sähköalan kumppani. Teemme laadukkaat sähkötyöt turvallisesti ja sovitussa aikataulussa. Asiakkaamme ovat yrityksiä, taloyhtiöitä ja kotitalouksia.',
    about_p2: 'Noudatamme Suomen SFS-standardeja ja viranomaismääräyksiä. Kaikki työt dokumentoidaan.',
    about_y: 'vuotta kokemusta', about_247: 'päivystys', about_jobs: 'toteutettua kohdetta',
    contact_title: 'Ota yhteyttä', contact_sub: 'Tarjoamme nopean arvion ja selkeän urakkatarjouksen',
    form_name: 'Nimi', form_email: 'Sähköposti', form_msg: 'Viesti', form_send: 'Lähetä',
    addr: 'Loimitie 18 A 2, 01260 Vantaa',
    copyright: '© 2025 Pikavoltti Oy. Kaikki oikeudet pidätetään.'
  },
  en: {
    meta_title: 'Pikavoltti Oy – Electrical Services in Uusimaa',
    meta_desc: 'Fast and reliable electrical work: installations, fault repair, EV charging. Serving Helsinki, Espoo, Vantaa and greater Uusimaa.',
    nav_services: 'Services', nav_projects: 'Projects', nav_about: 'About', nav_contact: 'Contact',
    cta_quote: 'Get a quote', cta_call: 'Call now',
    hero_title: 'Electrical services – fast and reliable',
    hero_subtitle: 'Installations, maintenance and fault repair. For businesses and households. 24/7 emergency.',
    trust1: 'Certified electrical contractor', trust2: 'Work warranty and documentation', trust3: 'Fast response in Uusimaa',
    services_title: 'Services', services_sub: 'Comprehensive solutions for businesses and homes',
    svc1_title: 'Installations', svc1_desc: 'New build and renovation, panels, cabling, lighting.',
    svc2_title: 'Fault repair', svc2_desc: 'Rapid diagnostics and repair. 24/7 emergency.',
    svc3_title: 'EV charging', svc3_desc: 'Design and installation of EV charging stations.',
    svc4_title: 'Electrical inspection', svc4_desc: 'Measurements and documentation per Finnish regulations.',
    svc5_title: 'Solar PV', svc5_desc: 'Panels and inverters installation and commissioning.',
    svc6_title: 'Smart home', svc6_desc: 'KNX, Zigbee, Wi‑Fi – automation and control.',
    projects_title: 'Projects', projects_sub: 'Recent work',
    prj1: 'Office lighting upgrade, Helsinki', prj2: 'EV charging for housing company, Espoo', prj3: 'Solar PV for a house, Vantaa',
    about_title: 'About', about_p1: 'PikaVoltti is an agile electrical partner. We deliver quality electrical work safely and on schedule. Our clients are businesses, housing companies and households.',
    about_p2: 'We comply with Finnish SFS standards and authority regulations. All work is documented.',
    about_y: 'years of experience', about_247: 'emergency', about_jobs: 'completed projects',
    contact_title: 'Contact us', contact_sub: 'We provide a quick estimate and a clear proposal',
    form_name: 'Name', form_email: 'Email', form_msg: 'Message', form_send: 'Send',
    addr: 'Loimitie 18 A 2, 01260 Vantaa',
    copyright: '© 2025 Pikavoltti Oy. All rights reserved.'
  }
};

const preferred = (() => localStorage.getItem('lang') || (navigator.language?.startsWith('fi') ? 'fi' : 'en'))();

function setLanguage(lang) {
  const dict = translations[lang] || translations.fi;
  document.documentElement.lang = lang;
  document.title = dict.meta_title;
  // content texts
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  // meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.meta_desc) metaDesc.setAttribute('content', dict.meta_desc);
  // attribute translations
  document.querySelectorAll('[data-i18n-attr]')?.forEach(el => {
    const attr = el.getAttribute('data-i18n-attr');
    const key = el.getAttribute('data-i18n');
    if (attr && key && dict[key]) el.setAttribute(attr, dict[key]);
  });
  // toggle buttons
  document.querySelectorAll('.actions .lang').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
  localStorage.setItem('lang', lang);
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches?.('.actions .lang')) {
    setLanguage(t.dataset.lang);
  }
});

// reveal-on-scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.setAttribute('data-show', '');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// very basic carousel auto-advance
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % carousel.children.length;
    carousel.scrollTo({ left: carousel.clientWidth * idx, behavior: 'smooth' });
  }, 4200);
}

// contact form – fake submission with minimal validation
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) {
      status.textContent = document.documentElement.lang === 'fi' ? 'Täytä kaikki kentät' : 'Please fill all fields';
      return;
    }
    status.textContent = document.documentElement.lang === 'fi' ? 'Lähetetään…' : 'Sending…';
    await new Promise(r => setTimeout(r, 700));
    status.textContent = document.documentElement.lang === 'fi' ? 'Kiitos! Otamme yhteyttä pian.' : 'Thanks! We will contact you soon.';
    form.reset();
  });
}

// set initial language
setLanguage(preferred);

// register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// compute header height to offset body padding when fixed
const header = document.querySelector('.site-header');
const setHeaderSpace = () => {
  if (!header) return;
  const h = Math.ceil(header.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--header-h', h + 'px');
};
setHeaderSpace();
window.addEventListener('resize', setHeaderSpace);


