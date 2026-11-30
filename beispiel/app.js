/* ==========================================================================
   BEISPIEL-WEBSITE Dachdeckerei DAVIDACH – Interaktion (eigenes Vanilla-JS, keine Fremdskripte)
   Grundsatz: Die Seite funktioniert vollständig ohne JavaScript („no-js“).
   Bewegungsstufen: „dezent“ | „stark“ | „aus“ (automatisch bei prefers-reduced-motion).
   ========================================================================== */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  const reduziert = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Bewegungsstufe (Demo-Schalter, Auswahl wird lokal gemerkt) ---------- */
  const SPEICHER = 'davidach-demo-bewegung';
  const leseStufe = () => { try { return localStorage.getItem(SPEICHER); } catch { return null; } };
  const merkeStufe = (w) => { try { localStorage.setItem(SPEICHER, w); } catch { /* privat/blockiert: egal */ } };

  function setzeStufe(gewuenscht) {
    const stufe = reduziert.matches ? 'aus' : gewuenscht;
    root.classList.remove('bewegung-dezent', 'bewegung-stark', 'bewegung-aus');
    root.classList.add('bewegung-' + stufe);
    root.dataset.bewegung = stufe;
    document.dispatchEvent(new CustomEvent('bewegung', { detail: stufe }));
  }
  const schalter = document.querySelectorAll('input[name="bewegung"]');
  const start = leseStufe() === 'dezent' ? 'dezent' : 'stark';
  schalter.forEach((r) => {
    r.checked = r.value === start;
    r.addEventListener('change', () => { if (r.checked) { merkeStufe(r.value); setzeStufe(r.value); neuStarten(); } });
  });
  const stufeText = document.querySelector('[data-stufe-text]');
  const BESCHREIBUNG = {
    dezent: 'Dezent: sanftes Einblenden, sonst ruhig.',
    stark: 'Stark: Wort-Animation, Parallax, langsamer Kamera-Zoom, Elemente gleiten von den Seiten, Karten klappen auf.',
    aus: 'Aus: Bewegung ist am Gerät reduziert.',
  };
  document.addEventListener('bewegung', (e) => { if (stufeText) stufeText.textContent = BESCHREIBUNG[e.detail]; });
  setzeStufe(start);
  const hinweisReduziert = document.querySelector('[data-hinweis-reduziert]');
  const pruefeReduziert = () => {
    if (hinweisReduziert) hinweisReduziert.hidden = !reduziert.matches;
    schalter.forEach((r) => { r.disabled = reduziert.matches; });
  };
  pruefeReduziert();
  reduziert.addEventListener?.('change', () => {
    setzeStufe(leseStufe() || 'stark'); pruefeReduziert();
    const v = document.querySelector('[data-hintergrundvideo]');
    if (reduziert.matches && v && !v.paused) v.pause();
  });
  const stark = () => root.dataset.bewegung === 'stark';
  const bewegt = () => root.dataset.bewegung !== 'aus';

  /* ---------- Menü: eine Liste, mobil per Schalter ---------- */
  const menuKnopf = document.querySelector('.menu-schalter');
  const nav = document.getElementById('hauptnav');
  if (menuKnopf && nav) {
    const zu = () => { nav.classList.remove('offen'); menuKnopf.setAttribute('aria-expanded', 'false'); };
    menuKnopf.addEventListener('click', () => {
      const offen = nav.classList.toggle('offen');
      menuKnopf.setAttribute('aria-expanded', String(offen));
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) zu(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('offen')) { zu(); menuKnopf.focus(); } });
    // schließen, wenn Klick oder Fokus das Menü verlässt
    document.addEventListener('click', (e) => { if (nav.classList.contains('offen') && !nav.contains(e.target) && !menuKnopf.contains(e.target)) zu(); });
    nav.addEventListener('focusout', (e) => { if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== menuKnopf) zu(); });
  }

  /* ---------- Hintergrundvideo (wie Vorlage) + Pause außerhalb des Sichtbereichs ---------- */
  const video = document.querySelector('[data-hintergrundvideo]');
  const vSteuer = document.querySelector('[data-video-steuerung]');
  if (video && vSteuer) {
    let vomNutzerPausiert = false;
    const beschriften = () => { vSteuer.textContent = video.paused ? 'Video abspielen' : 'Video anhalten'; };
    vSteuer.addEventListener('click', () => {
      if (video.paused) { vomNutzerPausiert = false; video.play().catch(() => {}); }
      else { vomNutzerPausiert = true; video.pause(); }
    });
    ['play', 'pause', 'ended'].forEach((ev) => video.addEventListener(ev, beschriften));
    vSteuer.hidden = false; beschriften();
    if (!reduziert.matches) video.play().catch(() => {});
    else vomNutzerPausiert = true;
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!vomNutzerPausiert) video.play().catch(() => {});
    }).observe(video);
  }

  /* ---------- Parallax im Hero (nur „stark“) ---------- */
  let rafAktiv = false;
  function parallax() {
    rafAktiv = false;
    if (!video) return;
    const y = window.scrollY;
    video.style.transform = stark() && y < window.innerHeight * 1.2 ? `translate3d(0, ${y * 0.45}px, 0)` : '';
  }
  window.addEventListener('scroll', () => { if (!rafAktiv) { rafAktiv = true; requestAnimationFrame(parallax); } }, { passive: true });
  document.addEventListener('bewegung', parallax);

  /* ---------- Überschrift wortweise (nur „stark“; läuft beim Laden und bei jedem Umschalten neu) ---------- */
  const h1 = document.querySelector('[data-woerter]');
  const h1Text = h1 ? h1.textContent.trim() : '';
  function ueberschrift() {
    if (!h1) return;
    h1.textContent = h1Text;
    h1.removeAttribute('aria-label');
    if (!stark()) return;
    h1.setAttribute('aria-label', h1Text);
    h1.textContent = '';
    h1Text.split(/\s+/).forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'wort'; s.setAttribute('aria-hidden', 'true');
      s.style.animationDelay = `${0.12 * i + 0.2}s`;
      s.textContent = w;
      h1.append(s, ' ');
    });
  }
  ueberschrift();

  /* ---------- Scroll-Einblendungen (stark: gleiten abwechselnd von links/rechts, dezent: nur Überblenden) ---------- */
  const einblend = document.querySelectorAll('[data-einblenden]');
  const io = new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => {
      // sichtbar machen, wenn im Bild ODER bereits überscrollt (schnelles Springen, Anker-Links)
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('sichtbar'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  function einblendenNeu() {
    einblend.forEach((el, i) => {
      io.unobserve(el);
      el.classList.remove('sichtbar');
      el.style.setProperty('--x', i % 2 ? '4rem' : '-4rem');
      el.style.transitionDelay = `${(i % 3) * 0.12}s`;
      void el.offsetWidth;                       // Neustart der Transition erzwingen
      io.observe(el);
    });
  }
  einblendenNeu();

  /* Beim Umschalten: nach oben springen und alles sichtbar neu aufbauen */
  function neuStarten() {
    window.scrollTo(0, 0);
    ueberschrift();
    einblendenNeu();
    parallax();
  }

  /* ---------- Dachform-Auswahl: ARIA-Tabs mit Pfeiltasten ---------- */
  const tabs = [...document.querySelectorAll('.dachform[role="tab"]')];
  function waehle(tab, fokus) {
    tabs.forEach((t) => {
      const an = t === tab;
      t.setAttribute('aria-selected', String(an));
      t.tabIndex = an ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !an;
    });
    if (fokus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => waehle(t, false));
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (n) { e.preventDefault(); waehle(tabs[(i + n + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); waehle(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); waehle(tabs[tabs.length - 1], true); }
    });
  });
  if (tabs.length) waehle(tabs[0], false);

  /* ---------- Ablauf: Linie folgt dem Scrollen ---------- */
  const ablauf = document.querySelector('.ablauf');
  if (ablauf) {
    const schritte = [...ablauf.children];
    const aktualisieren = () => {
      if (!bewegt()) { ablauf.style.setProperty('--fortschritt', 1); schritte.forEach((s) => s.classList.add('aktiv')); return; }
      const r = ablauf.getBoundingClientRect();
      const mitte = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mitte - r.top) / r.height));
      ablauf.style.setProperty('--fortschritt', p.toFixed(3));
      schritte.forEach((s) => s.classList.toggle('aktiv', s.getBoundingClientRect().top < mitte));
    };
    window.addEventListener('scroll', () => requestAnimationFrame(aktualisieren), { passive: true });
    document.addEventListener('bewegung', aktualisieren);
    aktualisieren();
  }

  /* ---------- Vorher/Nachher-Regler ---------- */
  document.querySelectorAll('.vergleich').forEach((v) => {
    const regler = v.parentElement.querySelector('.vergleich__regler');
    if (!regler) return;
    const setze = () => v.style.setProperty('--pos', `${regler.value}%`);
    regler.addEventListener('input', setze); setze();
  });

  /* ---------- Anfrage-Assistent (3 Schritte) ---------- */
  const form = document.querySelector('.assistent');
  if (form) {
    const schrittEls = [...form.querySelectorAll('.schritt')];
    const balken = form.querySelector('.assistent__fortschritt span');
    const zurueck = form.querySelector('[data-zurueck]');
    const weiter = form.querySelector('[data-weiter]');
    const status = form.querySelector('[data-status]');
    const fehler = form.querySelector('.fehler');
    const absenden = form.querySelector('[data-absenden]');
    const erfolg = form.querySelector('.erfolg');
    let aktuell = 0;

    // Absenden ist im HTML deaktiviert (ohne JS darf nichts übertragen werden) – erst hier freigeben.
    absenden.hidden = false; absenden.disabled = false;

    const fehlerWeg = () => {
      fehler.textContent = '';
      form.querySelectorAll('[aria-invalid]').forEach((el) => { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); });
    };
    const zeigeFehler = (el, msg) => {
      fehler.textContent = msg;
      el.setAttribute('aria-invalid', 'true');
      el.setAttribute('aria-describedby', fehler.id);
      el.focus();
    };

    const zeige = (i, fokus = true) => {
      aktuell = i;
      schrittEls.forEach((s, k) => { s.hidden = k !== i; });
      balken.style.width = `${((i + 1) / schrittEls.length) * 100}%`;
      zurueck.hidden = i === 0;
      weiter.hidden = i === schrittEls.length - 1;
      status.textContent = `Schritt ${i + 1} von ${schrittEls.length}`;
      fehlerWeg();
      erfolg.hidden = true;
      if (i === schrittEls.length - 1) zusammenfassen();
      if (fokus) schrittEls[i].querySelector('legend').focus();
    };
    schrittEls.forEach((s) => s.querySelector('legend').setAttribute('tabindex', '-1'));

    // liefert null oder {el, msg} – das Element bekommt Fokus und aria-invalid
    const pruefe = (i) => {
      const s = schrittEls[i];
      const gruppen = new Set([...s.querySelectorAll('input[type=radio][required]')].map((r) => r.name));
      for (const g of gruppen) {
        if (!s.querySelector(`input[name="${g}"]:checked`)) return { el: s.querySelector(`input[name="${g}"]`), msg: 'Bitte wählen Sie eine Option aus.' };
      }
      for (const f of s.querySelectorAll('input:not([type=radio]),textarea')) {
        if (!f.checkValidity()) return { el: f, msg: `Bitte füllen Sie „${f.labels[0].firstChild.textContent.trim()}“ aus.` };
      }
      return null;
    };
    const vor = () => {
      const p = pruefe(aktuell);
      if (p) { zeigeFehler(p.el, p.msg); return; }
      zeige(aktuell + 1);
    };
    weiter.addEventListener('click', vor);
    zurueck.addEventListener('click', () => zeige(aktuell - 1));
    form.addEventListener('change', fehlerWeg);
    form.addEventListener('input', () => { if (aktuell === schrittEls.length - 1) zusammenfassen(); });
    form.querySelectorAll('[data-whatsapp],[data-mail]').forEach((a) => a.addEventListener('click', zusammenfassen));

    const wert = (n) => form.querySelector(`[name="${n}"]:checked`)?.value || form.querySelector(`[name="${n}"]`)?.value || '';
    function zusammenfassen() {
      const daten = {
        Dach: wert('dach'), Anliegen: wert('anliegen'),
        Name: wert('name'), Erreichbar: wert('erreichbar'), Nachricht: wert('nachricht') || '–',
      };
      const dl = form.querySelector('.zusammenfassung');
      dl.replaceChildren();
      Object.entries(daten).forEach(([k, v]) => {
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;
        dl.append(dt, dd);
      });
      const text = `Anfrage über davidach.de\n${Object.entries(daten).map(([k, v]) => `${k}: ${v}`).join('\n')}`;
      form.querySelector('[data-whatsapp]').href = `https://wa.me/4915750166677?text=${encodeURIComponent(text)}`;
      form.querySelector('[data-mail]').href = `mailto:info@davidach.de?subject=${encodeURIComponent('Anfrage ' + daten.Anliegen)}&body=${encodeURIComponent(text)}`;
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();                       // Demo: es wird nichts übertragen
      // Enter in Schritt 1/2 (implizites Absenden) wie „Weiter“ behandeln
      if (aktuell < schrittEls.length - 1) { vor(); return; }
      for (let i = 0; i < schrittEls.length; i++) {
        const p = pruefe(i);
        if (p) { if (i !== aktuell) zeige(i, false); zeigeFehler(p.el, p.msg); return; }
      }
      zusammenfassen();
      erfolg.hidden = false; erfolg.focus();
    });
    zeige(0, false);
  }
})();
