/* ==========================================================================
   BEISPIEL-WEBSITE Dachdeckerei DAVIDACH – Interaktion (eigenes Vanilla-JS, keine Fremdskripte)
   Grundsatz: Die Seite funktioniert vollständig ohne JavaScript („no-js“).
   Bewegung: eine ruhige Stufe („dezent“); bei prefers-reduced-motion „aus“. Es wird nichts im Browser gespeichert.
   ========================================================================== */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  const reduziert = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Bewegung: ruhig („dezent“), bei reduzierter Bewegung „aus“ ---------- */
  const setzeBewegung = () => {
    const stufe = reduziert.matches ? 'aus' : 'dezent';
    root.classList.remove('bewegung-dezent', 'bewegung-aus');
    root.classList.add('bewegung-' + stufe);
    root.dataset.bewegung = stufe;
  };
  setzeBewegung();
  reduziert.addEventListener?.('change', () => {
    setzeBewegung();
    const v = document.querySelector('[data-hintergrundvideo]');
    if (reduziert.matches && v && !v.paused) v.pause();
  });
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

  /* ---------- Hintergrundvideo: läuft ruhig im Hintergrund, Steuerung als kleiner Textlink unten rechts im Hero ---------- */
  const video = document.querySelector('[data-hintergrundvideo]');
  const vSteuer = document.querySelector('[data-video-steuerung]');
  if (video) {
    let vomNutzerPausiert = reduziert.matches;
    const beschriften = () => { if (vSteuer) vSteuer.textContent = video.paused ? 'Video abspielen' : 'Video anhalten'; };
    if (vSteuer) {
      vSteuer.addEventListener('click', () => {
        if (video.paused) { vomNutzerPausiert = false; video.play().catch(() => {}); }
        else { vomNutzerPausiert = true; video.pause(); }
      });
      vSteuer.hidden = false;
    }
    ['play', 'pause', 'ended'].forEach((ev) => video.addEventListener(ev, beschriften));
    if (!reduziert.matches) video.play().catch(() => {});
    beschriften();
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!vomNutzerPausiert) video.play().catch(() => {});
    }).observe(video);
  }

  /* ---------- Scroll-Einblendungen (ruhiges Überblenden) ---------- */
  const einblend = document.querySelectorAll('[data-einblenden]');
  const io = new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => {
      // sichtbar machen, wenn im Bild ODER bereits überscrollt (schnelles Springen, Anker-Links)
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('sichtbar'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  einblend.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 0.08}s`; io.observe(el); });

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

  /* ---------- Vorher/Nachher: den Pfeil im Bild direkt ziehen (Maus, Touch, Stift) oder per Tastatur ---------- */
  document.querySelectorAll('.vergleich').forEach((v) => {
    const griff = v.querySelector('.vergleich__trenner');
    if (!griff) return;
    let pos = 50;
    let zieht = false;
    // Ohne JS bleibt der Trenner reine Deko; erst hier wird er zum bedienbaren Regler
    griff.removeAttribute('aria-hidden');
    griff.setAttribute('role', 'slider');
    griff.setAttribute('tabindex', '0');
    griff.setAttribute('aria-label', 'Vergleich vorher und nachher, Pfeil verschieben');
    griff.setAttribute('aria-orientation', 'horizontal');
    griff.setAttribute('aria-valuemin', '0');
    griff.setAttribute('aria-valuemax', '100');
    const setze = (p) => {
      pos = Math.min(100, Math.max(0, p));
      v.style.setProperty('--pos', `${pos}%`);
      griff.setAttribute('aria-valuenow', String(Math.round(pos)));
      griff.setAttribute('aria-valuetext', `${Math.round(pos)} Prozent vorher sichtbar`);
    };
    const ausPunkt = (x) => { const r = v.getBoundingClientRect(); setze(((x - r.left) / r.width) * 100); };
    // Maus: Fokus soll am Griff bleiben (kein Fokusverlust und keine Textauswahl beim Klick ins Bild)
    v.addEventListener('mousedown', (e) => e.preventDefault());
    const starte = (e) => {
      zieht = true;
      wartet = false;
      v.setPointerCapture(e.pointerId);
      v.classList.add('zieht');
      griff.focus({ preventScroll: true });
      ausPunkt(e.clientX);
    };
    let wartet = false;      // Touch/Stift: erst ab ~8 px waagerechter Bewegung ziehen, damit senkrechtes Wischen die Seite scrollt
    let startX = 0;
    let startY = 0;
    v.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') { if (e.button === 0) starte(e); return; }
      wartet = true; startX = e.clientX; startY = e.clientY;
    });
    v.addEventListener('pointermove', (e) => {
      if (zieht) { ausPunkt(e.clientX); return; }
      if (wartet && Math.abs(e.clientX - startX) > 8 && Math.abs(e.clientX - startX) > Math.abs(e.clientY - startY)) starte(e);
    });
    v.addEventListener('pointerup', (e) => {
      if (wartet && !zieht) { ausPunkt(e.clientX); griff.focus({ preventScroll: true }); }   // Tippen springt zur Stelle
      wartet = false;
    });
    const ende = () => { zieht = false; wartet = false; v.classList.remove('zieht'); };
    ['pointerup', 'pointercancel'].forEach((ev) => v.addEventListener(ev, ende));
    // Touch: Beim späten setPointerCapture meldet der Browser den Verlust der impliziten Erfassung am Kindelement
    // (Event sprudelt nach oben). Nur das Ende der Erfassung am Container selbst beendet das Ziehen.
    v.addEventListener('lostpointercapture', (e) => { if (e.target === v) ende(); });
    griff.addEventListener('keydown', (e) => {
      const schritt = e.shiftKey ? 10 : 5;
      const ziel = { ArrowLeft: pos - schritt, ArrowDown: pos - schritt, ArrowRight: pos + schritt, ArrowUp: pos + schritt, Home: 0, End: 100 }[e.key];
      if (ziel !== undefined) { e.preventDefault(); setze(ziel); }
    });
    setze(50);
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
