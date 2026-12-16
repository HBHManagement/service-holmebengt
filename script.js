// ── THEME ──
var _storedTheme = localStorage.getItem('hb-theme');
var theme = (_storedTheme === 'dark' || _storedTheme === 'light') ? _storedTheme : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('hb-theme', t);
}
function toggleTheme() { applyTheme(theme === 'dark' ? 'light' : 'dark'); }

// ── LANGUAGE (data-i18n = text, data-i18n-html = markup) ──
var T = {
  de: {
    heroEyebrow: 'KI-Automatisierung für dein Business',
    heroTitle: '<span class="hero-line">Weniger Routine.</span><span class="hero-line">Mehr <em class="serif">Zeit</em> für das,</span><span class="hero-line">was zählt.</span>',
    heroSub: 'Ich automatisiere die Routine deines Business mit KI — damit du dich um Ergebnisse kümmerst statt um Prozesse.',
    heroPrimary: 'Erstgespräch buchen',
    heroGhost: 'So funktioniert’s',

    s1v: '+40%', s1l: 'mehr Produktivität',
    s2v: '−30%', s2l: 'Routine-Mitarbeiterkosten',
    s3v: '0', s3l: 'vergessene Aufgaben & Projekte',
    s4v: '5-stellig', s4l: 'zurückgeholter Umsatz',

    probEyebrow: 'Das Problem',
    probTitle: 'Deine Arbeit ist gut.<br>Dein <em class="serif">Prozess</em> ist es nicht.',
    probSub: 'Die meisten Unternehmen stecken in denselben vier Stellen fest.',
    pr1t: 'Handarbeit frisst Zeit',
    pr1d: 'Wiederkehrende Aufgaben werden manuell erledigt.',
    pr2t: 'Routine kostet Mitarbeiter',
    pr2d: 'Feste Lohnkosten für automatisierbare Arbeit.',
    pr3t: 'Wichtiges geht verloren',
    pr3d: 'Follow-ups, Fristen, nächste Schritte fallen durchs Raster.',
    pr4t: 'Umsatz bleibt liegen',
    pr4d: 'Unbeantwortete Anfragen und verpasste Chancen.',

    whatEyebrow: 'Was ich automatisiere',
    whatTitle: 'Weniger Routine. Mehr <em class="serif">Ergebnis</em>.',
    whatSub: 'Drei Hebel, an denen dein Business am meisten verliert — automatisiert statt verwaltet.',
    c1t: 'Produktivität',
    c1d: 'Wiederkehrende Prozesse laufen als KI-Workflows statt als Handarbeit. Dein Team arbeitet am Ergebnis — nicht an der Routine.',
    c2t: 'Nichts vergessen',
    c2d: 'Follow-ups, Deadlines, offene Fäden — ein System behält alles im Blick und erinnert, bevor etwas liegen bleibt.',
    c3t: 'Umsatz zurückholen',
    c3d: 'Unbeantwortete Anfragen, verpasste Chancen, verschenkter Umsatz — automatisch aufgespürt und zurückgeholt.',

    quote: 'Das ändert sich, wenn du ein System hast — nicht nur Inspiration.',

    sysEyebrow: 'Die Systeme',
    sysTitle: 'Eingebaute <em class="serif">Zuverlässigkeit</em>',
    sysSub: 'Keine isolierten Tools — vier Systeme, die ineinandergreifen und sich gegenseitig absichern.',
    sy1t: 'System 01', sy1h: 'Der Kern-Automat',
    sy1d: 'Ein KI-Assistent, der Server, Websites und Finanzen parallel betreut — auf deine Prozesse eingerichtet, nicht auf eine Demo.',
    sy2t: 'System 02', sy2h: 'KI, die mitdenkt',
    sy2d: 'Analyse statt Anweisungen: Das System erkennt Abweichungen, Kosten und Chancen — und handelt, bevor du fragen musst.',
    sy3t: 'System 03', sy3h: 'Backup & Redundanz',
    sy3d: 'Automatische Sicherung und Wiederherstellung. Jeder Stand ist dokumentiert, jeder Ausfall hat einen Rückweg.',
    sy4t: 'System 04', sy4h: 'Zahlen, die sich selbst rechnen',
    sy4d: 'Budget, Ausgaben und Entwicklung — ein Dashboard, das sich selbst pflegt und dir den Kopf freihält.',

    wayEyebrow: 'Der Weg',
    wayTitle: 'Drei Schritte zu <em class="serif">deinem</em> System',
    step1tag: 'Schritt 1', step1t: 'Analyse',
    step1d: 'Wir finden heraus, wo dein Business Zeit, Geld und Chancen liegen lässt — und was sich zuerst lohnt.',
    step2tag: 'Schritt 2', step2t: 'Automatisierung',
    step2d: 'Ich baue die KI-Workflows, die genau diese Stellen schließen — passend zu deinen Tools.',
    step3tag: 'Schritt 3', step3t: 'Betrieb',
    step3d: 'Dein System läuft, wird überwacht und verbessert. Du beobachtest nur noch, wie sich die Arbeit erledigt.',

    whoEyebrow: 'Wer ich bin',
    whoTitle: 'HBH Management',
    whoBody: 'Ich bin Holme Bengt. Seit 2023 führe ich HBH Management und arbeite täglich mit KI — nicht als Demo, sondern als echten Arbeitserlediger. Ich automatisiere meine eigenen Server, Websites und Finanzen und zeige auf YouTube und im Blog, was das wirklich kann und kostet. Genau diese Praxis bringe ich in dein Business.',
    resultsEyebrow: 'Echte Ergebnisse',
    resultsTitle: 'Echte <em class="serif">Ergebnisse</em>',
    resultsCap: 'Eine Website mit Online-Terminbuchung, die aus einer Anfrage einen Termin macht — gebaut, nicht nur beschrieben.',

    ctaTitle: 'Bereit, dein Business zu <em class="serif">automatisieren</em>?',
    ctaDesc: 'Lass uns herausfinden, wo dein Business am meisten Zeit und Umsatz liegen lässt — und wie deine Automatisierung aussähe.',
    ctaBtn: 'Kontakt aufnehmen',
    footerBrand: 'Holme Bengt',
    footerCopy: '© 2026 · HBH Management'
  },
  en: {
    heroEyebrow: 'AI automation for your business',
    heroTitle: '<span class="hero-line">Less busywork.</span><span class="hero-line">More <em class="serif">time</em> for what</span><span class="hero-line">actually matters.</span>',
    heroSub: 'I automate the routine in your business with AI — so you focus on outcomes instead of processes.',
    heroPrimary: 'Book an intro call',
    heroGhost: 'How it works',

    s1v: '+40%', s1l: 'more productivity',
    s2v: '−30%', s2l: 'routine labor costs',
    s3v: '0', s3l: 'forgotten tasks & projects',
    s4v: '5 figures', s4l: 'of recovered revenue',

    probEyebrow: 'The problem',
    probTitle: 'Your work is good.<br>Your <em class="serif">process</em> isn’t.',
    probSub: 'Most companies get stuck in the same four places.',
    pr1t: 'Manual work eats your time',
    pr1d: 'Recurring tasks get done by hand.',
    pr2t: 'Routine costs staff',
    pr2d: 'Fixed payroll for automatable work.',
    pr3t: 'What matters gets lost',
    pr3d: 'Follow-ups, deadlines and next steps slip through.',
    pr4t: 'Revenue stays on the table',
    pr4d: 'Unanswered inquiries and missed chances.',

    whatEyebrow: 'What I automate',
    whatTitle: 'Less routine. More <em class="serif">results</em>.',
    whatSub: 'Three levers where your business loses the most — automated instead of managed.',
    c1t: 'Productivity',
    c1d: 'Recurring processes run as AI workflows instead of manual work. Your team works on outcomes — not busywork.',
    c2t: 'Never forget',
    c2d: 'Follow-ups, deadlines, loose ends — one system keeps track of it all and reminds you before anything slips.',
    c3t: 'Recover revenue',
    c3d: 'Unanswered inquiries, missed chances, lost revenue — automatically surfaced and won back.',

    quote: 'Here’s what changes when you have a system, not just inspiration.',

    sysEyebrow: 'The systems',
    sysTitle: 'Built-in <em class="serif">reliability</em>',
    sysSub: 'No isolated tools — four systems that interlock and back each other up.',
    sy1t: 'System 01', sy1h: 'The core automation',
    sy1d: 'One AI assistant running servers, websites and finances in parallel — set up for your processes, not a demo.',
    sy2t: 'System 02', sy2h: 'AI that thinks along',
    sy2d: 'Analysis instead of instructions: the system spots discrepancies, costs and opportunities — and acts before you have to ask.',
    sy3t: 'System 03', sy3h: 'Backup & redundancy',
    sy3d: 'Automatic backup and recovery. Every state is documented, every failure has a way back.',
    sy4t: 'System 04', sy4h: 'Numbers that add up on their own',
    sy4d: 'Budget, spending and growth — a dashboard that maintains itself and frees your head.',

    wayEyebrow: 'The path',
    wayTitle: 'Three steps to <em class="serif">your</em> system',
    step1tag: 'Step 1', step1t: 'Analysis',
    step1d: 'We find where your business leaves time, money and chances on the table — and what pays off first.',
    step2tag: 'Step 2', step2t: 'Automation',
    step2d: 'I build the AI workflows that close exactly those gaps — tailored to your tools.',
    step3tag: 'Step 3', step3t: 'Operations',
    step3d: 'Your system runs, gets monitored and improves. You just watch the work get done.',

    whoEyebrow: 'Who I am',
    whoTitle: 'HBH Management',
    whoBody: 'I’m Holme Bengt. Since 2023 I have been running HBH Management and working with AI every day — not as a demo, but as a real workhorse. I automate my own servers, websites and finances and show on YouTube and my blog what that really achieves and costs. That exact practice is what I bring to your business.',
    resultsEyebrow: 'Real results',
    resultsTitle: 'Real <em class="serif">results</em>',
    resultsCap: 'A website with online booking that turns an inquiry into an appointment — built, not just described.',

    ctaTitle: 'Ready to <em class="serif">automate</em> your business?',
    ctaDesc: 'Let’s find out where your business loses the most time and revenue — and what your automation would look like.',
    ctaBtn: 'Get in touch',
    footerBrand: 'Holme Bengt',
    footerCopy: '© 2026 · HBH Management'
  }
};

var _storedLang = localStorage.getItem('hb-lang');
var lang = (_storedLang === 'de' || _storedLang === 'en') ? _storedLang : 'de';

// Flaggen als Inline-SVG (kein Emoji — Windows/Edge haben keine Flaggen-Glyphen).
var HB_FLAGS = {
  gb: '<svg viewBox="0 0 60 30" width="18" height="12" aria-hidden="true" focusable="false"><clipPath id="hb-uk-clip"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><rect width="60" height="30" fill="#00247d"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#hb-uk-clip)" stroke="#cf142b" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#cf142b" stroke-width="6"/></svg>',
  de: '<svg viewBox="0 0 5 3" width="18" height="12" aria-hidden="true" focusable="false"><rect width="5" height="1" y="0" fill="#000000"/><rect width="5" height="1" y="1" fill="#dd0000"/><rect width="5" height="1" y="2" fill="#ffce00"/></svg>'
};

function applyLang(l) {
  lang = l;
  var t = T[l];
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (t[k] !== undefined) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-html');
    if (t[k] !== undefined) el.innerHTML = t[k];
  });
  document.documentElement.lang = l;
  var flagEl = document.getElementById('lang-flag');
  if (flagEl) flagEl.innerHTML = l === 'de' ? HB_FLAGS.gb : HB_FLAGS.de;
  var labelEl = document.getElementById('lang-label');
  if (labelEl) labelEl.textContent = l === 'de' ? 'EN' : 'DE';
  localStorage.setItem('hb-lang', l);
  buildQuote();
}
function toggleLang() { applyLang(lang === 'de' ? 'en' : 'de'); }

// ── WORT-FÜR-WORT-QUOTE (blur → sharp beim Scrollen) ──
function buildQuote() {
  var textEl = document.getElementById('quoteText');
  if (!textEl) return;
  var words = textEl.textContent.trim().split(/\s+/);
  textEl.innerHTML = words.map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
}
(function initQuote() {
  var wrap = document.getElementById('quote');
  var textEl = document.getElementById('quoteText');
  if (!wrap || !textEl) return;
  function update() {
    var spans = Array.prototype.slice.call(textEl.querySelectorAll('span'));
    if (!spans.length) return;
    var total = wrap.offsetHeight - window.innerHeight;
    var scrolled = Math.min(Math.max(-wrap.getBoundingClientRect().top, 0), Math.max(total, 0));
    var progress = total > 0 ? scrolled / total : 1;
    var litCount = Math.round(progress * spans.length);
    spans.forEach(function (s, i) { s.classList.toggle('lit', i < litCount); });
  }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
})();

// ── SCROLL REVEAL (blur → sharp, NUR opacity + filter, kein translateY) ──
function initScrollReveal() {
  document.documentElement.classList.add('js');
  var targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('revealed'); clearDelay(el); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
        clearDelay(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  targets.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    var windowH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowH + 100) { el.classList.add('revealed'); clearDelay(el); }
    else { observer.observe(el); }
  });
}
function clearDelay(el) {
  if (!el.style.transitionDelay) return;
  el.addEventListener('transitionend', function onEnd(e) {
    if (e.propertyName === 'opacity') {
      el.style.transitionDelay = '';
      el.removeEventListener('transitionend', onEnd);
    }
  });
}

// ── SCROLL-FILL (Timeline-Linie füllt sich; dots färben sich) ──
function scrollFill(wrapId, fillId, itemSelector, itemFillClass) {
  var wrap = document.getElementById(wrapId);
  var fill = document.getElementById(fillId);
  var items = wrap ? Array.prototype.slice.call(wrap.querySelectorAll(itemSelector)) : [];
  if (!wrap || !fill) return;
  var ticking = false;
  function update() {
    ticking = false;
    var rect = wrap.getBoundingClientRect();
    var vh = window.innerHeight;
    var progressed = Math.min(1, Math.max(0, (vh * 0.6 - rect.top) / rect.height));
    fill.style.height = (progressed * 100) + '%';
    var activeCount = Math.round(progressed * items.length);
    items.forEach(function (it, i) { it.classList.toggle(itemFillClass, i < activeCount); });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
}

// ── PINNED CONVEYOR (Problem-Karten crawlen nacheinander) ──
function initStack(wrapId) {
  var wrap = document.getElementById(wrapId);
  var cards = wrap ? Array.prototype.slice.call(wrap.querySelectorAll('.stack-card')) : [];
  if (!wrap || !cards.length) return;
  function update() {
    if (window.matchMedia('(max-width:760px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { cards.forEach(function (c) { c.classList.add('active'); }); return; }
    var rect = wrap.getBoundingClientRect();
    var total = Math.max(rect.height - window.innerHeight, 1);
    var scrolled = Math.min(Math.max(-rect.top, 0), total);
    var progress = Math.min(0.9999, Math.max(0, scrolled / total));
    var idx = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    cards.forEach(function (c, i) {
      c.classList.remove('active', 'above');
      if (i < idx) c.classList.add('above');
      else if (i === idx) c.classList.add('active');
    });
  }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
}

// ── INIT (am Ende von <body>; ohne JS bleibt Inhalt sichtbar) ──
var _hbInited = false;
function hbInit() {
  if (_hbInited) return;
  _hbInited = true;
  document.documentElement.classList.add('js');
  applyTheme(theme);
  applyLang(lang);
  initScrollReveal();
  scrollFill('timeline', 'tlFill', '.tl-step', 'in');
  scrollFill('sysTimeline', 'sysFill', '.sys-item', 'in');
  initStack('stackWrap');
}
hbInit();
document.addEventListener('DOMContentLoaded', hbInit, { once: true });