/* Apka Rachunki – aplikacja na telefon (PWA). */
'use strict';
(function () {
  var L = window.Logic;
  var WERSJA_APLIKACJI = '1.0.1';

  // ================= ikony (jeden styl: obrys 1.9 px, zaokrąglone) =================
  var IKONY = {
    lista: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ustawienia: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    aparat: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    obraz: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    dokument: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    olowek: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    szukaj: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    filtr: '<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
    chmura: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z"/><path d="M9.5 13.5l2 2 3.5-3.5"/>',
    chmuraOff: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z"/><path d="M4 4l16 16"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    alert: '<path d="M12 3.5l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    kosz: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    archiwum: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    kalendarz: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    osoba: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    udostepnij: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
    wstecz: '<path d="M15 5l-7 7 7 7"/>',
    dalej: '<path d="M9 5l7 7-7 7"/>',
    sort: '<path d="M7 4v16M3.5 16.5L7 20l3.5-3.5M17 20V4M13.5 7.5L17 4l3.5 3.5"/>',
    tarcza: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    rachunek: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    wyloguj: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    przywroc: '<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6M4 4v4.6h4.6"/>',
    k_tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    k_agd: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6.5h.01M11 6.5h3"/>',
    k_it: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
    k_tel: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    k_odziez: '<path d="M9 3L4 5.5l1.5 4 2.5-1V21h8V8.5l2.5 1 1.5-4L15 3a3 3 0 0 1-6 0z"/>',
    k_meble: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 11h18v6H3zM5 17v2.5M19 17v2.5"/>',
    k_narz: '<path d="M14.5 4a5 5 0 0 0-4.6 6.9L3.5 17.3 6.2 20l6.4-6.4A5 5 0 0 0 19.5 9l-3 1-2-2 1-3z"/>',
    k_sport: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    k_dziecko: '<rect x="4" y="10" width="16" height="10" rx="1"/><path d="M7.5 10V7h3v3M13.5 10V7h3v3"/>',
    k_auto: '<path d="M5 15l1.6-5A2 2 0 0 1 8.5 8.5h7a2 2 0 0 1 1.9 1.5L19 15"/><rect x="3" y="15" width="18" height="4.5" rx="1"/><path d="M7 19.5V21M17 19.5V21"/>',
    k_uroda: '<path d="M10 3h4v4h-4zM8 7h8v14H8z"/>',
    ksiazka: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>'
  };
  function ik(n, kl) {
    return '<svg class="ik ' + (kl || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IKONY[n] || '') + '</svg>';
  }
  var IKONA_KATEGORII = { 'rtv': 'k_tv', 'agd': 'k_agd', 'komputery i it': 'k_it', 'telefony i akcesoria': 'k_tel', 'odziez': 'k_odziez',
    'meble i wyposazenie': 'k_meble', 'narzedzia i ogrod': 'k_narz', 'sport i rekreacja': 'k_sport', 'zabawki i dziecko': 'k_dziecko',
    'motoryzacja': 'k_auto', 'uroda i higiena': 'k_uroda' };
  function ikonaKategorii(k) { return IKONA_KATEGORII[L.normalizuj(k)] || 'rachunek'; }

  // ================= drobiazgi =================
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function nowyId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID().replace(/-/g, '');
    return (Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 32);
  }
  function zl(n) { return n == null || n === '' ? '' : Number(n).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł'; }
  function dataPL(d) { if (!d || !L.poprawnaData(d)) return d || '—'; var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }
  function czasPL(s) { if (!s) return '—'; var d = s.slice(0, 10), t = s.slice(11, 16); return dataPL(d) + (t ? ' ' + t : ''); }
  function blobNaB64(blob) {
    return new Promise(function (ok, bl) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(',')[1]); };
      r.onerror = function () { bl(r.error); };
      r.readAsDataURL(blob);
    });
  }
  function b64NaBlob(b64, mime) {
    var bin = atob(b64), n = bin.length, u = new Uint8Array(n);
    for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
    return new Blob([u], { type: mime });
  }

  // ================= baza na telefonie (IndexedDB) =================
  var DBN = null;
  var BAZA = {
    otworz: function () {
      return new Promise(function (ok, bl) {
        var r = indexedDB.open('apka-rachunki', 1);
        r.onupgradeneeded = function () {
          var db = r.result;
          db.createObjectStore('meta');
          db.createObjectStore('wpisy', { keyPath: 'id' });
          db.createObjectStore('kolejka', { keyPath: 'nr', autoIncrement: true });
          db.createObjectStore('pliki');
        };
        r.onsuccess = function () { DBN = r.result; ok(); };
        r.onerror = function () { bl(r.error); };
      });
    },
    _tx: function (store, tryb, fn) {
      return new Promise(function (ok, bl) {
        var tx = DBN.transaction(store, tryb), s = tx.objectStore(store), wynik;
        var req = fn(s);
        if (req) req.onsuccess = function () { wynik = req.result; };
        tx.oncomplete = function () { ok(wynik); };
        tx.onerror = function () { bl(tx.error); };
        tx.onabort = function () { bl(tx.error); };
      });
    },
    get: function (st, k) { return this._tx(st, 'readonly', function (s) { return s.get(k); }); },
    put: function (st, v, k) { return this._tx(st, 'readwrite', function (s) { return k === undefined ? s.put(v) : s.put(v, k); }); },
    del: function (st, k) { return this._tx(st, 'readwrite', function (s) { return s.delete(k); }); },
    all: function (st) { return this._tx(st, 'readonly', function (s) { return s.getAll(); }); },
    clear: function (st) { return this._tx(st, 'readwrite', function (s) { return s.clear(); }); }
  };

  // ================= stan =================
  var S = {
    url: '', kod: '', ja: '', profile: [], ustawienia: { przypomnienia: L.DOMYSLNE_PRZYPOMNIENIA.slice(), slownik: '' },
    wpisy: [], kolejka: [], konflikty: [], synchronizuje: false, bladSync: '', ostatniaSync: '',
    widok: 'lista', parametry: {}, zapytanie: '', filtry: [], sort: { pole: 'dataZakupu', kier: 'malejaco' }, pokazArchiwum: false,
    form: null
  };
  var URLE = {}; // cache adresów obrazków

  async function zapiszMeta() {
    await BAZA.put('meta', { url: S.url, kod: S.kod, ja: S.ja, profile: S.profile, ustawienia: S.ustawienia, konflikty: S.konflikty, ostatniaSync: S.ostatniaSync }, 'stan');
  }
  async function wczytajLokalne() {
    S.wpisy = await BAZA.all('wpisy');
    S.kolejka = (await BAZA.all('kolejka')).sort(function (a, b) { return a.nr - b.nr; });
  }

  // ================= połączenie z zapleczem =================
  function BladApi(msg, auth) { var e = new Error(msg); e.auth = !!auth; e.api = true; return e; }
  async function api(akcja, dane, limitMs) {
    if (!S.url) throw BladApi('Brak adresu zaplecza.');
    var ctrl = new AbortController();
    var t = setTimeout(function () { ctrl.abort(); }, limitMs || 45000);
    var odp;
    try {
      odp = await fetch(S.url, { method: 'POST', body: JSON.stringify(Object.assign({}, dane || {}, { akcja: akcja, kod: S.kod })), signal: ctrl.signal, redirect: 'follow' });
    } catch (e) {
      throw new Error(e.name === 'AbortError' ? 'Zaplecze nie odpowiada (przekroczony czas).' : 'Brak połączenia z zapleczem.');
    } finally { clearTimeout(t); }
    var j;
    try { j = await odp.json(); } catch (e) { throw new Error('Zaplecze zwróciło nieoczekiwaną odpowiedź. Sprawdź adres i wdrożenie.'); }
    if (!j.ok && j.kodBledu === 'AUTH') throw BladApi(j.blad || 'Zły kod dostępu.', true);
    return j;
  }

  // ================= synchronizacja (praca offline + kolejka) =================
  var obietnicaSync = null;
  function synchronizuj() {
    if (obietnicaSync) return obietnicaSync;
    obietnicaSync = _synchronizuj().finally(function () { obietnicaSync = null; });
    return obietnicaSync;
  }
  async function _synchronizuj() {
    if (!S.url || !S.kod || !navigator.onLine) { odswiezStatus(); return; }
    S.synchronizuje = true; S.bladSync = ''; odswiezStatus();
    try {
      var kol = (await BAZA.all('kolejka')).sort(function (a, b) { return a.nr - b.nr; });
      for (var i = 0; i < kol.length; i++) {
        var z = kol[i];
        if (z.typ === 'zapisz') {
          var zdj = z.wpis.zdjecia || [];
          for (var j = 0; j < zdj.length; j++) {
            if (!/^tmp-/.test(zdj[j].id)) continue;
            var blob = await BAZA.get('pliki', zdj[j].id);
            if (!blob) { zdj.splice(j, 1); j--; continue; }
            var r = await api('plik_wyslij', { nazwa: zdj[j].nazwa, mime: zdj[j].mime, dane: await blobNaB64(blob) }, 120000);
            if (!r.ok) throw new Error(r.blad || 'Nie udało się wysłać zdjęcia.');
            await BAZA.put('pliki', blob, r.id);
            await BAZA.del('pliki', zdj[j].id);
            zdj[j].id = r.id;
            await BAZA.put('kolejka', z);
          }
          var odp = await api('zapisz', { wpis: z.wpis, wersjaBazowa: z.wersjaBazowa });
          if (odp.ok) {
            await BAZA.put('wpisy', odp.wpis);
            await BAZA.del('kolejka', z.nr);
            if (odp.ostrzezenie) toast(odp.ostrzezenie, true);
          } else if (odp.konflikt) {
            S.konflikty.push({ id: nowyId(), typ: 'zapisz', moj: z.wpis, serwer: odp.wpisSerwera, usuniety: !!odp.usuniety, kiedy: new Date().toISOString() });
            await zapiszMeta();
            if (odp.wpisSerwera && !odp.usuniety) await BAZA.put('wpisy', odp.wpisSerwera);
            await BAZA.del('kolejka', z.nr);
          } else {
            z.blad = odp.blad || 'Nie udało się zapisać.';
            await BAZA.put('kolejka', z);
          }
        } else if (z.typ === 'usun') {
          var u = await api('usun', { id: z.id, wersjaBazowa: z.wersjaBazowa });
          if (u.ok) { await BAZA.del('wpisy', z.id); await BAZA.del('kolejka', z.nr); }
          else if (u.konflikt) {
            S.konflikty.push({ id: nowyId(), typ: 'usun', serwer: u.wpisSerwera, kiedy: new Date().toISOString() });
            await zapiszMeta();
            await BAZA.put('wpisy', u.wpisSerwera);
            await BAZA.del('kolejka', z.nr);
          } else { z.blad = u.blad; await BAZA.put('kolejka', z); }
        }
      }
      var l = await api('lista');
      if (!l.ok) throw new Error(l.blad || 'Nie udało się pobrać listy.');
      S.ja = l.ja; S.profile = l.profile || []; S.ustawienia = l.ustawienia || S.ustawienia;
      var pozostale = (await BAZA.all('kolejka'));
      var czeka = {};
      pozostale.forEach(function (z) { czeka[z.typ === 'usun' ? z.id : z.wpis.id] = true; });
      var naSerwerze = {};
      for (var k = 0; k < l.wpisy.length; k++) {
        naSerwerze[l.wpisy[k].id] = true;
        if (!czeka[l.wpisy[k].id]) await BAZA.put('wpisy', l.wpisy[k]);
      }
      var lokalne = await BAZA.all('wpisy');
      for (var m = 0; m < lokalne.length; m++) {
        if (!naSerwerze[lokalne[m].id] && !czeka[lokalne[m].id]) await BAZA.del('wpisy', lokalne[m].id);
      }
      S.ostatniaSync = new Date().toISOString();
      await zapiszMeta();
    } catch (e) {
      if (e.auth) { S.bladSync = e.message; await wyloguj(true, 'Kod dostępu przestał działać. Wpisz go ponownie.'); return; }
      S.bladSync = e.message;
    } finally {
      S.synchronizuje = false;
      await wczytajLokalne();
      var pisze = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if (!pisze && (S.widok === 'lista' || S.widok === 'decyzje' || S.widok === 'szczegoly')) render(); else odswiezStatus();
    }
  }

  async function zakolejkujZapis(wpis, wersjaBazowa) {
    var kol = await BAZA.all('kolejka');
    var ist = kol.filter(function (z) { return z.typ === 'zapisz' && z.wpis.id === wpis.id; })[0];
    if (ist) { ist.wpis = wpis; delete ist.blad; await BAZA.put('kolejka', ist); }
    else await BAZA.put('kolejka', { typ: 'zapisz', wpis: wpis, wersjaBazowa: wersjaBazowa == null ? null : wersjaBazowa });
    var lok = Object.assign({}, wpis, { koniecGwarancji: L.koniecGwarancji(wpis), wersja: ist ? ist.wersjaBazowa || 0 : (wersjaBazowa || 0) });
    if (!lok.utworzono) lok.utworzono = new Date().toISOString();
    await BAZA.put('wpisy', lok);
    await wczytajLokalne();
  }
  async function zakolejkujUsuniecie(w) {
    var kol = await BAZA.all('kolejka');
    var zap = kol.filter(function (z) { return z.typ === 'zapisz' && z.wpis.id === w.id; })[0];
    if (zap && zap.wersjaBazowa == null) {
      // wpis nigdy nie trafił na Dysk – wystarczy usunąć go z telefonu
      await BAZA.del('kolejka', zap.nr); await BAZA.del('wpisy', w.id); await wczytajLokalne(); return;
    }
    var wersja = zap ? zap.wersjaBazowa : w.wersja;
    if (zap) await BAZA.del('kolejka', zap.nr);
    await BAZA.put('kolejka', { typ: 'usun', id: w.id, wersjaBazowa: wersja });
    await BAZA.del('wpisy', w.id);
    await wczytajLokalne();
  }
  function czyOczekuje(id) {
    return S.kolejka.some(function (z) { return (z.typ === 'usun' ? z.id : z.wpis.id) === id; });
  }
  function bladKolejki(id) {
    var z = S.kolejka.filter(function (z) { return z.typ === 'zapisz' && z.wpis.id === id && z.blad; })[0];
    return z ? z.blad : '';
  }

  // ================= zdjęcia =================
  async function przygotujPlik(plik) {
    if (plik.type === 'application/pdf' || /\.pdf$/i.test(plik.name)) {
      if (plik.size > 15 * 1024 * 1024) throw new Error('PDF jest za duży (maks. 15 MB).');
      return { blob: plik, mime: 'application/pdf', nazwa: plik.name || 'faktura.pdf' };
    }
    var bmp;
    try { bmp = await createImageBitmap(plik, { imageOrientation: 'from-image' }); }
    catch (e) { try { bmp = await createImageBitmap(plik); } catch (e2) { throw new Error('Nie mogę otworzyć tego zdjęcia. Użyj JPG lub PNG.'); } }
    var MAKS = 2000; // długi bok – paragon pozostaje czytelny
    var skala = Math.min(1, MAKS / Math.max(bmp.width, bmp.height));
    var c = document.createElement('canvas');
    c.width = Math.round(bmp.width * skala); c.height = Math.round(bmp.height * skala);
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    var blob = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.82); });
    if (plik.type === 'image/jpeg' && plik.size < blob.size && skala === 1) blob = plik;
    var baza = (plik.name || 'rachunek').replace(/\.[^.]+$/, '');
    return { blob: blob, mime: 'image/jpeg', nazwa: baza + '.jpg' };
  }
  async function adresPliku(z) {
    if (URLE[z.id]) return URLE[z.id];
    var blob = await BAZA.get('pliki', z.id);
    if (!blob && !/^tmp-/.test(z.id) && navigator.onLine) {
      var r = await api('plik_pobierz', { id: z.id }, 60000);
      if (r.ok) { blob = b64NaBlob(r.dane, r.mime); await BAZA.put('pliki', blob, z.id); }
    }
    if (!blob) return null;
    URLE[z.id] = URL.createObjectURL(blob);
    return URLE[z.id];
  }
  function htmlMiniatury(z, usuwalna) {
    var pdf = z.mime === 'application/pdf';
    return '<div class="miniatura" data-zdj="' + esc(z.id) + '" role="button" tabindex="0" aria-label="Pokaż ' + esc(z.nazwa) + '">' +
      (pdf ? '<span class="etykieta-pdf">' + ik('dokument', 'ik-d') + 'PDF</span>' : '<span class="etykieta-pdf">' + ik('obraz', 'ik-d') + '</span>') +
      (/^tmp-/.test(z.id) ? '<span class="oczekuje">nie wysłane</span>' : '') +
      (usuwalna ? '<button type="button" class="usun-zdj" data-usun-zdj="' + esc(z.id) + '" aria-label="Usuń zdjęcie">' + ik('x', 'ik-m') + '</button>' : '') +
      '</div>';
  }
  function wczytajMiniatury(kontener, lista) {
    lista.forEach(function (z) {
      if (z.mime === 'application/pdf') return;
      adresPliku(z).then(function (u) {
        var el = kontener.querySelector('[data-zdj="' + CSS.escape(z.id) + '"]');
        if (u && el) { var s = el.querySelector('.etykieta-pdf'); if (s) s.outerHTML = '<img alt="" src="' + u + '">'; }
      }).catch(function () { });
    });
  }
  async function pokazPlik(z) {
    var u;
    try { u = await adresPliku(z); } catch (e) { toast(e.message, true); return; }
    if (!u) { toast('Plik nie jest dostępny offline. Połącz się z internetem.', true); return; }
    if (z.mime === 'application/pdf') {
      var a = document.createElement('a'); a.href = u; a.download = z.nazwa || 'faktura.pdf'; document.body.appendChild(a); a.click(); a.remove();
      return;
    }
    var o = document.createElement('div');
    o.className = 'podglad';
    o.innerHTML = '<div class="gora"><button class="przycisk-ikona" aria-label="Zamknij">' + ik('x') + '</button></div><div class="obraz"><img alt="Zdjęcie rachunku" src="' + u + '"></div>';
    o.querySelector('button').onclick = function () { o.remove(); };
    document.body.appendChild(o);
  }

  // ================= okna, komunikaty =================
  var timerToast;
  function toast(t, blad) {
    var el = $('.toast'); if (el) el.remove();
    el = document.createElement('div'); el.className = 'toast' + (blad ? ' blad' : ''); el.textContent = t;
    document.body.appendChild(el);
    clearTimeout(timerToast); timerToast = setTimeout(function () { el.remove(); }, blad ? 6000 : 3000);
  }
  function okno(tytul, tresc, przyciski) {
    return new Promise(function (ok) {
      var t = document.createElement('div'); t.className = 'tlo-okna';
      t.innerHTML = '<div class="okno" role="dialog" aria-modal="true"><h3>' + esc(tytul) + '</h3><p>' + tresc + '</p><div class="kolumna"></div></div>';
      var k = t.querySelector('.kolumna');
      przyciski.forEach(function (p) {
        var b = document.createElement('button'); b.className = 'przycisk ' + (p.klasa || 'drugi'); b.innerHTML = p.tekst;
        b.onclick = function () { t.remove(); ok(p.wartosc); };
        k.appendChild(b);
      });
      t.addEventListener('click', function (e) { if (e.target === t) { t.remove(); ok(null); } });
      document.body.appendChild(t);
    });
  }
  function potwierdz(tytul, tresc, tekstTak, niebezp) {
    return okno(tytul, tresc, [
      { tekst: tekstTak, wartosc: true, klasa: niebezp ? 'niebezp-pelny' : 'glowny' },
      { tekst: 'Anuluj', wartosc: false, klasa: 'drugi' }
    ]);
  }

  // ================= nawigacja =================
  var stos = [];
  function idz(widok, parametry, zastap) {
    if (!zastap) stos.push({ widok: S.widok, parametry: S.parametry });
    S.widok = widok; S.parametry = parametry || {};
    if (zastap) history.replaceState({ n: stos.length }, ''); else history.pushState({ n: stos.length }, '');
    window.scrollTo(0, 0);
    render();
  }
  window.addEventListener('popstate', async function () {
    if (S.widok === 'formularz' && S.form && S.form.zmieniony) {
      history.pushState({ n: stos.length }, '');
      var t = await potwierdz('Porzucić zmiany?', 'Nic nie zostanie zapisane.', 'Porzuć', true);
      if (!t) return;
      S.form = null;
    }
    var p = stos.pop();
    if (!p) { S.widok = 'lista'; S.parametry = {}; } else { S.widok = p.widok; S.parametry = p.parametry; }
    if (S.widok === 'formularz' && !S.form) { S.widok = 'lista'; }
    render();
  });
  function wroc() { history.back(); }
  function naListe() { stos = []; S.widok = 'lista'; S.parametry = {}; S.form = null; history.replaceState({ n: 0 }, ''); render(); }

  // ================= renderowanie =================
  var app = null;
  function render() {
    if (!S.kod) { renderStart(); return; }
    var w = S.widok;
    if (w === 'lista') renderLista();
    else if (w === 'dodaj') renderDodaj();
    else if (w === 'formularz') renderFormularz();
    else if (w === 'szczegoly') renderSzczegoly();
    else if (w === 'filtry') renderFiltry();
    else if (w === 'konflikt') renderKonflikt();
    else if (w === 'decyzje') renderDecyzje();
    else if (w === 'ustawienia') renderUstawienia();
    else if (w === 'czekaj') renderCzekaj();
    else renderLista();
  }
  function htmlStatus() {
    var oczek = S.kolejka.length;
    if (!navigator.onLine) return '<button class="stan-sync offline" data-akcja="sync" aria-label="Offline">' + ik('chmuraOff', 'ik-m') + 'Offline' + (oczek ? ' · ' + oczek : '') + '</button>';
    if (S.synchronizuje) return '<button class="stan-sync kreci" aria-label="Synchronizuję">' + ik('sync', 'ik-m') + 'Synchronizuję</button>';
    if (S.bladSync) return '<button class="stan-sync offline" data-akcja="sync" aria-label="Błąd synchronizacji">' + ik('alert', 'ik-m') + 'Ponów</button>';
    if (oczek) return '<button class="stan-sync" data-akcja="sync">' + ik('sync', 'ik-m') + 'Czeka: ' + oczek + '</button>';
    return '<button class="stan-sync" data-akcja="sync" aria-label="Zsynchronizowano">' + ik('chmura', 'ik-m') + 'Na Dysku</button>';
  }
  function odswiezStatus() {
    var el = $('.stan-sync');
    if (el) { el.outerHTML = htmlStatus(); podepnijStatus(); }
  }
  function podepnijStatus() {
    $$('[data-akcja="sync"]').forEach(function (b) {
      b.onclick = function () {
        if (!navigator.onLine) { toast('Brak internetu. Zmiany zapiszą się na Dysku, gdy wróci sieć.'); return; }
        if (S.bladSync) toast(S.bladSync, true);
        synchronizuj();
      };
    });
  }
  function szkielet(tytul, tresc, opcje) {
    opcje = opcje || {};
    var nav = opcje.bezNav ? '' :
      '<nav class="nav" aria-label="Menu">' +
      '<button data-nav="lista" class="' + (S.widok === 'lista' ? 'aktywny' : '') + '"><span class="nav-ik">' + ik('lista') + '</span>Rachunki</button>' +
      '<button data-nav="dodaj" class="' + (S.widok === 'dodaj' ? 'aktywny' : '') + '"><span class="nav-ik"><span class="dodaj-kolo">' + ik('plus') + '</span></span>Dodaj</button>' +
      '<button data-nav="ustawienia" class="' + (S.widok === 'ustawienia' ? 'aktywny' : '') + '"><span class="nav-ik">' + ik('ustawienia') + '</span>Ustawienia</button></nav>';
    app.innerHTML =
      '<header class="naglowek">' + (opcje.wstecz ? '<button class="przycisk-ikona" data-wstecz aria-label="Wstecz">' + ik('wstecz') + '</button>' : '') +
      '<h1>' + esc(tytul) + '</h1>' + htmlStatus() + '</header>' +
      '<main class="' + (opcje.bezNav ? 'bez-nav' : '') + '">' + tresc + '</main>' + nav + (opcje.pasek || '');
    $$('[data-nav]').forEach(function (b) {
      b.onclick = function () {
        var cel = b.getAttribute('data-nav');
        if (cel === 'lista') naListe(); else if (S.widok !== cel) { stos = []; history.replaceState({ n: 0 }, ''); idz(cel); }
      };
    });
    var bw = $('[data-wstecz]'); if (bw) bw.onclick = wroc;
    podepnijStatus();
  }

  // ---------- ekran startowy ----------
  function renderStart() {
    var zLinku = S.url && S.parametry.zLinku;
    app.innerHTML = '<div class="start">' +
      '<div class="logo">' + ik('rachunek', 'ik-d') + '</div>' +
      '<h1>Apka Rachunki</h1><p>Rachunki i gwarancje całej rodziny w jednym miejscu, zapisane na Dysku Google.</p>' +
      (S.parametry.komunikat ? '<div class="baner czerwony">' + ik('alert') + '<div class="tresc">' + esc(S.parametry.komunikat) + '</div></div>' : '') +
      '<div class="sekcja">' +
      '<div class="pole' + (zLinku ? ' ukryty' : '') + '"><label for="s-url">Adres zaplecza</label><input id="s-url" type="url" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(S.url) + '"><span class="podpowiedz">Adres z Apps Script (Wdróż → Aplikacja internetowa). Dostałeś link od rodziny? Otwórz go ponownie w Chrome – adres wpisze się sam.</span></div>' +
      (zLinku ? '<p class="maly-tekst">' + ik('ok', 'ik-m') + ' Adres zaplecza ustawiony z linku instalacyjnego.</p>' : '') +
      '<div class="pole"><label for="s-kod">Kod dostępu</label><input id="s-kod" type="password" autocomplete="current-password" placeholder="Twój kod"><span class="podpowiedz">Kod dostała każda osoba osobno. Nie wysyłaj go na czacie.</span></div>' +
      '<button class="przycisk glowny" id="s-polacz">' + ik('ok') + 'Połącz</button>' +
      '</div></div>';
    $('#s-polacz').onclick = async function () {
      var url = $('#s-url').value.trim(), kod = $('#s-kod').value.trim();
      if (!/^https:\/\/|^http:\/\/localhost[:/]/.test(url)) { toast('Podaj adres zaplecza zaczynający się od https://', true); return; }
      if (kod.length < 6) { toast('Kod ma co najmniej 6 znaków.', true); return; }
      var b = this; b.disabled = true; b.innerHTML = ik('sync') + 'Łączę…';
      S.url = url; S.kod = kod;
      try {
        var r = await api('ping');
        if (!r.ok) throw new Error(r.blad);
        S.ja = r.ja; S.profile = r.profile || [];
        await zapiszMeta();
        history.replaceState({ n: 0 }, '', location.pathname);
        S.widok = 'czekaj'; render();
        await synchronizuj();
        naListe();
        toast('Połączono jako ' + S.ja);
      } catch (e) {
        S.kod = ''; b.disabled = false; b.innerHTML = ik('ok') + 'Połącz';
        toast(e.message, true);
      }
    };
  }
  function renderCzekaj() {
    app.innerHTML = '<div class="ladowanie">' + ik('sync') + '<div>Pobieram rachunki z Dysku…</div></div>';
  }

  // ---------- lista ----------
  function stanGwarancji(w) {
    var dz = L.dzisiaj(), k = L.koniecGwarancji(w);
    if (w.zarchiwizowany) return { klasa: 'szary', tekst: 'Archiwum', ikona: 'archiwum' };
    if (w.status === 'w reklamacji') return { klasa: 'niebieski', tekst: 'W reklamacji', ikona: 'alert' };
    if (!k) return { klasa: 'szary', tekst: 'Brak daty gwarancji', ikona: 'alert' };
    var dni = L.roznicaDni(dz, k);
    if (dni < 0) return { klasa: 'szary', tekst: 'Gwarancja minęła ' + dataPL(k), ikona: 'tarcza' };
    if (dni <= 60) return { klasa: 'pomarancz', tekst: 'Koniec za ' + dni + ' dni', ikona: 'tarcza' };
    return { klasa: 'zielony', tekst: 'Gwarancja do ' + dataPL(k), ikona: 'tarcza' };
  }
  function widoczneWpisy() {
    var l = S.wpisy.filter(function (w) { return !w.usuniety && (S.pokazArchiwum || !w.zarchiwizowany); });
    l = l.filter(function (w) { return L.pasujeDoZapytania(w, S.zapytanie, S.ustawienia.slownik); });
    l = L.filtruj(l, S.filtry);
    return L.sortuj(l, S.sort.pole, S.sort.kier);
  }
  function renderLista() {
    var lista = widoczneWpisy();
    var decyzje = S.wpisy.filter(function (w) { return L.doDecyzji(w); });
    var bledne = S.kolejka.filter(function (z) { return z.blad; });
    var liczbaFiltrow = S.filtry.length + (S.pokazArchiwum ? 1 : 0) + (S.sort.pole !== 'dataZakupu' || S.sort.kier !== 'malejaco' ? 1 : 0);
    var p = L.polePoKluczu(S.sort.pole);
    var h = '<div class="szukaj"><label class="pole-szukaj">' + ik('szukaj') +
      '<input id="szukaj" type="search" placeholder="Szukaj: produkt, sklep, „OLED”, „buty”…" value="' + esc(S.zapytanie) + '" aria-label="Szukaj"></label>' +
      '<button class="przycisk-filtr" data-filtry aria-label="Filtry i sortowanie">' + ik('filtr') + (liczbaFiltrow ? '<span class="licznik">' + liczbaFiltrow + '</span>' : '') + '</button></div>';
    if (S.konflikty.length) h += '<button class="baner czerwony" data-konflikt>' + ik('alert') + '<div class="tresc"><b>Konflikt zapisu (' + S.konflikty.length + ')</b>Ktoś zmienił ten sam wpis. Wybierz, co zostaje.</div>' + ik('dalej') + '</button>';
    if (bledne.length) h += '<div class="baner czerwony">' + ik('alert') + '<div class="tresc"><b>Nie zapisano na Dysku (' + bledne.length + ')</b>' + esc(bledne[0].blad) + '</div></div>';
    if (decyzje.length) h += '<button class="baner pomarancz" data-decyzje>' + ik('archiwum') + '<div class="tresc"><b>Do decyzji: ' + decyzje.length + '</b>Minął okres przechowywania. Zdecyduj: archiwum czy usunięcie.</div>' + ik('dalej') + '</button>';
    h += '<div class="info-lista"><span>' + lista.length + (lista.length === 1 ? ' rachunek' : ' rachunków') + '</span><span>' + ik('sort', 'ik-m') + ' ' + esc(p ? p.n : '') + (S.sort.kier === 'malejaco' ? ' ↓' : ' ↑') + '</span></div>';
    if (!lista.length) {
      h += '<div class="pusto">' + ik('rachunek') + '<p>' + (S.wpisy.length ? 'Nic nie pasuje do wyszukiwania lub filtrów.' : 'Nie masz jeszcze rachunków. Dotknij „Dodaj”, aby zrobić zdjęcie paragonu.') + '</p></div>';
    }
    lista.forEach(function (w) {
      var st = stanGwarancji(w), oczek = czyOczekuje(w.id), bl = bladKolejki(w.id);
      h += '<button class="karta" data-wpis="' + esc(w.id) + '">' +
        '<span class="ikona-kat">' + ik(ikonaKategorii(w.kategoria)) + '</span>' +
        '<span class="srodek"><div class="tytul">' + esc(w.produkt) + '</div>' +
        '<div class="opis">' + esc([w.sklep, dataPL(w.dataZakupu), w.ktoKupil].filter(Boolean).join(' · ')) + '</div>' +
        '<span class="znaczek ' + st.klasa + '">' + ik(st.ikona, 'ik-m') + esc(st.tekst) + '</span>' +
        (oczek ? ' <span class="znaczek ' + (bl ? 'czerwony' : 'pomarancz') + '">' + ik(bl ? 'alert' : 'sync', 'ik-m') + (bl ? 'Błąd zapisu' : 'Czeka na Dysk') + '</span>' : '') +
        '</span><span class="cena">' + esc(zl(w.cena)) + '</span></button>';
    });
    szkielet('Rachunki', h);
    var inp = $('#szukaj');
    inp.oninput = function () {
      S.zapytanie = inp.value;
      var poz = inp.selectionStart; renderLista();
      var n = $('#szukaj'); n.focus(); try { n.setSelectionRange(poz, poz); } catch (e) { }
    };
    $('[data-filtry]').onclick = function () { idz('filtry'); };
    var bk = $('[data-konflikt]'); if (bk) bk.onclick = function () { idz('konflikt'); };
    var bd = $('[data-decyzje]'); if (bd) bd.onclick = function () { idz('decyzje'); };
    $$('[data-wpis]').forEach(function (b) { b.onclick = function () { idz('szczegoly', { id: b.getAttribute('data-wpis') }); }; });
  }

  // ---------- dodawanie ----------
  function wybierzPlik(akcept, aparat) {
    return new Promise(function (ok) {
      var i = document.createElement('input'); i.type = 'file'; i.accept = akcept;
      if (aparat) i.setAttribute('capture', 'environment');
      i.onchange = function () { ok(i.files && i.files[0] ? i.files[0] : null); };
      i.click();
    });
  }
  function renderDodaj() {
    var h = '<div class="duze-wybory">' +
      '<button class="duzy-wybor" data-zrodlo="aparat"><span class="kolo">' + ik('aparat', 'ik-d') + '</span><span><b>Zrób zdjęcie rachunku</b><span>Aparat telefonu</span></span></button>' +
      '<button class="duzy-wybor" data-zrodlo="zdjecie"><span class="kolo">' + ik('obraz', 'ik-d') + '</span><span><b>Wgraj zdjęcie</b><span>Z galerii telefonu</span></span></button>' +
      '<button class="duzy-wybor" data-zrodlo="pdf"><span class="kolo">' + ik('dokument', 'ik-d') + '</span><span><b>Wgraj PDF faktury</b><span>Np. faktura ze sklepu internetowego</span></span></button>' +
      '<button class="duzy-wybor" data-zrodlo="recznie"><span class="kolo">' + ik('olowek', 'ik-d') + '</span><span><b>Wpisz ręcznie</b><span>Bez zdjęcia albo gdy odczyt zawiedzie</span></span></button>' +
      '</div><p class="maly-tekst" style="margin-top:16px">Po odczycie zawsze zobaczysz dane do sprawdzenia. Nic nie zapisuje się bez Twojego zatwierdzenia.</p>';
    szkielet('Dodaj rachunek', h);
    $$('[data-zrodlo]').forEach(function (b) {
      b.onclick = async function () {
        var z = b.getAttribute('data-zrodlo');
        if (z === 'recznie') { otworzFormularz(nowyWpis(), null, {}); return; }
        var plik = await wybierzPlik(z === 'pdf' ? 'application/pdf' : 'image/*', z === 'aparat');
        if (!plik) return;
        await dodajZPliku(plik);
      };
    });
  }
  function nowyWpis() {
    return {
      id: nowyId(), dataZakupu: L.dzisiaj(), typZakupu: 'sklep', dataOdbioru: '', produkt: '', kategoria: '', sklep: '',
      ktoKupil: S.ja, cena: null, okresGwarancji: L.DOMYSLNY_OKRES, przedluzona: false, przedluzonaKoniec: '', przedluzonaDostawca: '',
      numerDokumentu: '', numerSeryjny: '', slowaKluczowe: [], notatka: '', status: 'aktywna', zdjecia: [], zarchiwizowany: false
    };
  }
  async function dodajZPliku(plik) {
    app.innerHTML = '<div class="ladowanie">' + ik('sync') + '<div id="etap">Przygotowuję plik…</div></div>';
    var p;
    try { p = await przygotujPlik(plik); } catch (e) { toast(e.message, true); render(); return; }
    var tmp = 'tmp-' + nowyId();
    await BAZA.put('pliki', p.blob, tmp);
    var w = nowyWpis();
    w.zdjecia = [{ id: tmp, nazwa: p.nazwa, mime: p.mime, rodzaj: 'rachunek' }];
    var odczyt = {}, tekst = '', komunikat = '';
    if (navigator.onLine) {
      $('#etap').textContent = 'Odczytuję rachunek… (do 30 s)';
      try {
        var r = await api('odczytaj', { mime: p.mime, dane: await blobNaB64(p.blob) }, 90000);
        if (!r.ok) throw new Error(r.blad);
        tekst = r.tekst || '';
        odczyt = L.odczytajRachunek(tekst);
        if (!Object.keys(odczyt).length) komunikat = 'Nie udało się odczytać danych. Wpisz je ręcznie.';
      } catch (e) { komunikat = 'Odczyt nie powiódł się (' + e.message + '). Wpisz dane ręcznie.'; }
    } else {
      komunikat = 'Jesteś offline – odczyt nie jest możliwy. Wpisz dane ręcznie; zdjęcie wyśle się później.';
    }
    var odczytane = {};
    Object.keys(odczyt).forEach(function (k) { if (odczyt[k] != null && odczyt[k] !== '') { w[k] = odczyt[k]; odczytane[k] = true; } });
    if (w.produkt && !w.kategoria) { w.kategoria = L.zaproponujKategorie(w.produkt, S.ustawienia.slownik); if (w.kategoria) odczytane.kategoria = true; }
    w.slowaKluczowe = L.generujSlowaKluczowe(w, S.ustawienia.slownik);
    otworzFormularz(w, null, { odczytane: odczytane, tekst: tekst, komunikat: komunikat, nowyZPliku: true });
  }

  // ---------- formularz: weryfikacja i edycja ----------
  function otworzFormularz(wpis, wersjaBazowa, opcje) {
    S.form = {
      w: JSON.parse(JSON.stringify(wpis)), wersjaBazowa: wersjaBazowa, odczytane: opcje.odczytane || {}, tekst: opcje.tekst || '',
      komunikat: opcje.komunikat || '', slowaReczne: wersjaBazowa != null, zmieniony: !!opcje.nowyZPliku, bledy: {}, nowy: wersjaBazowa == null
    };
    idz('formularz', {}, S.widok === 'formularz');
  }
  function poleHtml(klucz, etykieta, wnetrze, podp) {
    var f = S.form, kl = 'pole' + (f.odczytane[klucz] ? ' odczytane' : '') + (f.bledy[klucz] ? ' blad' : '');
    return '<div class="' + kl + '" data-pole="' + klucz + '"><label for="f-' + klucz + '">' + etykieta + (f.odczytane[klucz] ? ' <span class="maly-tekst">· odczytane, sprawdź</span>' : '') + '</label>' + wnetrze +
      (f.bledy[klucz] ? '<span class="komunikat-bledu">' + esc(f.bledy[klucz]) + '</span>' : '') + (podp ? '<span class="podpowiedz">' + podp + '</span>' : '') + '</div>';
  }
  function inp(klucz, typ, extra) {
    var v = S.form.w[klucz]; if (v == null) v = '';
    return '<input id="f-' + klucz + '" data-k="' + klucz + '" type="' + typ + '" value="' + esc(v) + '" ' + (extra || '') + '>';
  }
  function renderFormularz() {
    var f = S.form; if (!f) { naListe(); return; }
    var w = f.w;
    var koniec = L.koniecGwarancji(w);
    var odKiedy = w.przedluzona && L.poprawnaData(w.przedluzonaKoniec) ? 'z przedłużonej gwarancji' : (w.typZakupu === 'online' ? 'liczona od daty odbioru' : 'liczona od daty zakupu');
    var zdjR = (w.zdjecia || []).filter(function (z) { return z.rodzaj !== 'przedluzona'; });
    var zdjP = (w.zdjecia || []).filter(function (z) { return z.rodzaj === 'przedluzona'; });
    var profile = S.profile.length ? S.profile : [{ imie: S.ja }];
    var sklepy = {}; S.wpisy.forEach(function (x) { if (x.sklep) sklepy[x.sklep] = 1; });

    var h = '';
    if (f.nowy) h += '<div class="baner niebieski">' + ik('ok') + '<div class="tresc"><b>Sprawdź dane przed zapisem</b>Popraw pola. Zapis nastąpi dopiero po „Zatwierdź i zapisz”.</div></div>';
    if (f.komunikat) h += '<div class="baner pomarancz">' + ik('alert') + '<div class="tresc">' + esc(f.komunikat) + '</div></div>';

    h += '<div class="sekcja"><h2>' + ik('rachunek', 'ik-m') + 'Rachunek</h2>' +
      '<div class="miniatury" id="mini-r">' + zdjR.map(function (z) { return htmlMiniatury(z, true); }).join('') + '</div>' +
      '<div class="rzad"><button type="button" class="przycisk drugi maly" data-dodaj-zdj="rachunek" data-aparat="1">' + ik('aparat', 'ik-m') + 'Zdjęcie</button>' +
      '<button type="button" class="przycisk drugi maly" data-dodaj-zdj="rachunek">' + ik('dokument', 'ik-m') + 'Plik / PDF</button></div>' +
      (f.tekst ? '<details style="margin-top:10px"><summary>Pokaż odczytany tekst</summary><div class="odczytany-tekst">' + esc(f.tekst) + '</div></details>' : '') +
      '</div>';

    h += '<div class="sekcja"><h2>' + ik('tag', 'ik-m') + 'Zakup</h2>' +
      '<div class="pole"><span class="etykieta">Gdzie kupiono</span><div class="przelacznik" role="group">' +
      '<button type="button" data-typ="sklep" class="' + (w.typZakupu !== 'online' ? 'wl' : '') + '">W sklepie</button>' +
      '<button type="button" data-typ="online" class="' + (w.typZakupu === 'online' ? 'wl' : '') + '">Online</button></div></div>' +
      poleHtml('dataZakupu', w.typZakupu === 'online' ? 'Data zamówienia / zakupu' : 'Data zakupu', inp('dataZakupu', 'date')) +
      (w.typZakupu === 'online' ? poleHtml('dataOdbioru', 'Data odbioru przesyłki', inp('dataOdbioru', 'date'), 'Gwarancja liczy się od dnia odbioru.') : '') +
      poleHtml('produkt', 'Produkt', inp('produkt', 'text', 'autocomplete="off" placeholder="np. Telewizor LG OLED55"')) +
      poleHtml('kategoria', 'Kategoria', inp('kategoria', 'text', 'list="lista-kat" autocomplete="off"') + '<datalist id="lista-kat">' + L.KATEGORIE.map(function (k) { return '<option value="' + esc(k) + '">'; }).join('') + '</datalist>') +
      poleHtml('sklep', 'Sklep', inp('sklep', 'text', 'list="lista-sklep" autocomplete="off"') + '<datalist id="lista-sklep">' + Object.keys(sklepy).map(function (k) { return '<option value="' + esc(k) + '">'; }).join('') + '</datalist>') +
      poleHtml('ktoKupil', 'Kto kupił', '<select id="f-ktoKupil" data-k="ktoKupil">' + profile.map(function (p) { return '<option' + (p.imie === w.ktoKupil ? ' selected' : '') + '>' + esc(p.imie) + '</option>'; }).join('') + '</select>', 'Ta osoba dostanie przypomnienia o końcu gwarancji.') +
      poleHtml('cena', 'Cena (PLN)', inp('cena', 'number', 'inputmode="decimal" step="0.01" min="0"')) +
      poleHtml('numerDokumentu', 'Numer dokumentu (paragon / faktura)', inp('numerDokumentu', 'text', 'autocomplete="off"')) +
      poleHtml('numerSeryjny', 'Numer seryjny (opcjonalnie)', inp('numerSeryjny', 'text', 'autocomplete="off"')) +
      '</div>';

    h += '<div class="sekcja"><h2>' + ik('tarcza', 'ik-m') + 'Gwarancja</h2>' +
      poleHtml('okresGwarancji', 'Okres gwarancji (miesiące)', inp('okresGwarancji', 'number', 'inputmode="numeric" min="1" step="1"')) +
      '<div class="pole"><div class="wyliczone" id="wyliczone"><span>Koniec gwarancji (' + odKiedy + ')</span><b>' + (koniec ? dataPL(koniec) : 'uzupełnij daty') + '</b></div></div>' +
      '<label class="wiersz-check"><input type="checkbox" id="f-przedluzona" data-k="przedluzona"' + (w.przedluzona ? ' checked' : '') + '> Przedłużona gwarancja</label>' +
      (w.przedluzona ?
        poleHtml('przedluzonaKoniec', 'Data końca przedłużonej gwarancji', inp('przedluzonaKoniec', 'date'), 'Od tej daty liczą się przypomnienia.') +
        poleHtml('przedluzonaDostawca', 'Dostawca przedłużonej gwarancji', inp('przedluzonaDostawca', 'text')) +
        '<span class="etykieta">Dokument przedłużonej gwarancji</span><div class="miniatury" id="mini-p" style="margin-top:8px">' + zdjP.map(function (z) { return htmlMiniatury(z, true); }).join('') + '</div>' +
        '<div class="rzad"><button type="button" class="przycisk drugi maly" data-dodaj-zdj="przedluzona" data-aparat="1">' + ik('aparat', 'ik-m') + 'Zdjęcie</button>' +
        '<button type="button" class="przycisk drugi maly" data-dodaj-zdj="przedluzona">' + ik('dokument', 'ik-m') + 'Plik / PDF</button></div>' : '') +
      '</div>';

    h += '<div class="sekcja"><h2>' + ik('szukaj', 'ik-m') + 'Wyszukiwanie</h2>' +
      '<span class="etykieta">Słowa kluczowe i synonimy</span><p class="maly-tekst" style="margin:4px 0 10px">Tworzone automatycznie ze słownika. Możesz je usuwać i dopisywać.</p>' +
      '<div class="chipy" id="chipy">' + (w.slowaKluczowe || []).map(function (s, i) { return '<span class="chip">' + esc(s) + '<button type="button" data-usun-slowo="' + i + '" aria-label="Usuń ' + esc(s) + '">' + ik('x', 'ik-m') + '</button></span>'; }).join('') + '</div>' +
      '<div class="dodaj-chip"><input id="nowe-slowo" placeholder="Dopisz słowo" autocomplete="off"><button type="button" class="przycisk-ikona" id="dodaj-slowo" aria-label="Dodaj słowo">' + ik('plus') + '</button></div>' +
      '<button type="button" class="przycisk drugi maly" id="odswiez-slowa" style="margin-top:10px">' + ik('sync', 'ik-m') + 'Utwórz słowa od nowa</button>' +
      '</div>';

    h += '<div class="sekcja"><h2>' + ik('olowek', 'ik-m') + 'Inne</h2>' +
      poleHtml('status', 'Status', '<select id="f-status" data-k="status">' + L.STATUSY.map(function (s) { return '<option' + (s === w.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>') +
      poleHtml('notatka', 'Notatka', '<textarea id="f-notatka" data-k="notatka">' + esc(w.notatka) + '</textarea>') +
      (f.nowy ? '' : '<p class="maly-tekst">Wersja ' + esc(f.wersjaBazowa) + ' · ostatnia zmiana: ' + esc(w.autorZmiany || '—') + ', ' + esc(czasPL(w.dataZmiany)) + '</p>') +
      '</div>';

    var pasek = '<div class="pasek-akcji"><button class="przycisk drugi" id="f-anuluj">Anuluj</button><button class="przycisk glowny" id="f-zapisz">' + ik('ok') + 'Zatwierdź i zapisz</button></div>';
    szkielet(f.nowy ? 'Sprawdź dane' : 'Edytuj rachunek', h, { bezNav: true, wstecz: true, pasek: pasek });
    podepnijFormularz();
    wczytajMiniatury(app, w.zdjecia || []);
  }
  function odswiezWyliczone() {
    var w = S.form.w, k = L.koniecGwarancji(w), el = $('#wyliczone');
    if (!el) return;
    var odKiedy = w.przedluzona && L.poprawnaData(w.przedluzonaKoniec) ? 'z przedłużonej gwarancji' : (w.typZakupu === 'online' ? 'liczona od daty odbioru' : 'liczona od daty zakupu');
    el.innerHTML = '<span>Koniec gwarancji (' + odKiedy + ')</span><b>' + (k ? dataPL(k) : 'uzupełnij daty') + '</b>';
  }
  function odswiezSlowa() {
    var w = S.form.w;
    if (!S.form.slowaReczne) w.slowaKluczowe = L.generujSlowaKluczowe(w, S.ustawienia.slownik);
    var c = $('#chipy'); if (!c) return;
    c.innerHTML = (w.slowaKluczowe || []).map(function (s, i) { return '<span class="chip">' + esc(s) + '<button type="button" data-usun-slowo="' + i + '" aria-label="Usuń ' + esc(s) + '">' + ik('x', 'ik-m') + '</button></span>'; }).join('');
    podepnijChipy();
  }
  function podepnijChipy() {
    $$('[data-usun-slowo]').forEach(function (b) {
      b.onclick = function () {
        S.form.w.slowaKluczowe.splice(Number(b.getAttribute('data-usun-slowo')), 1);
        S.form.slowaReczne = true; S.form.zmieniony = true; odswiezSlowa();
      };
    });
  }
  function podepnijFormularz() {
    var f = S.form;
    $$('[data-k]').forEach(function (el) {
      var k = el.getAttribute('data-k');
      var ev = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(ev, function () {
        f.zmieniony = true;
        if (el.type === 'checkbox') { f.w[k] = el.checked; renderFormularz(); return; }
        f.w[k] = el.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value;
        delete f.odczytane[k];
        var pole = el.closest('.pole'); if (pole) pole.classList.remove('odczytane');
        if (f.bledy[k]) { delete f.bledy[k]; if (pole) { pole.classList.remove('blad'); var kb = pole.querySelector('.komunikat-bledu'); if (kb) kb.remove(); } }
        if (k === 'produkt' || k === 'kategoria') odswiezSlowa();
        odswiezWyliczone();
      });
    });
    var prod = $('#f-produkt');
    prod.addEventListener('blur', function () {
      if (!f.w.kategoria && f.w.produkt) {
        var kat = L.zaproponujKategorie(f.w.produkt, S.ustawienia.slownik);
        if (kat) { f.w.kategoria = kat; $('#f-kategoria').value = kat; odswiezSlowa(); }
      }
    });
    $$('[data-typ]').forEach(function (b) {
      b.onclick = function () { f.w.typZakupu = b.getAttribute('data-typ'); f.zmieniony = true; renderFormularz(); };
    });
    $$('[data-dodaj-zdj]').forEach(function (b) {
      b.onclick = async function () {
        var rodzaj = b.getAttribute('data-dodaj-zdj');
        var plik = await wybierzPlik(b.getAttribute('data-aparat') ? 'image/*' : 'image/*,application/pdf', !!b.getAttribute('data-aparat'));
        if (!plik) return;
        try {
          var p = await przygotujPlik(plik);
          var tmp = 'tmp-' + nowyId();
          await BAZA.put('pliki', p.blob, tmp);
          f.w.zdjecia.push({ id: tmp, nazwa: p.nazwa, mime: p.mime, rodzaj: rodzaj });
          f.zmieniony = true; renderFormularz();
        } catch (e) { toast(e.message, true); }
      };
    });
    $$('.miniatura').forEach(function (m) {
      m.onclick = function (e) {
        if (e.target.closest('[data-usun-zdj]')) return;
        var z = f.w.zdjecia.filter(function (x) { return x.id === m.getAttribute('data-zdj'); })[0];
        if (z) pokazPlik(z);
      };
    });
    $$('[data-usun-zdj]').forEach(function (b) {
      b.onclick = async function (e) {
        e.stopPropagation();
        var t = await potwierdz('Usunąć zdjęcie z wpisu?', 'Zmiana będzie zapisana dopiero po „Zatwierdź i zapisz”.', 'Usuń zdjęcie', true);
        if (!t) return;
        var id = b.getAttribute('data-usun-zdj');
        f.w.zdjecia = f.w.zdjecia.filter(function (z) { return z.id !== id; });
        f.zmieniony = true; renderFormularz();
      };
    });
    podepnijChipy();
    function dodajSlowo() {
      var v = $('#nowe-slowo').value.trim(); if (!v) return;
      if (!f.w.slowaKluczowe.some(function (s) { return L.normalizuj(s) === L.normalizuj(v); })) f.w.slowaKluczowe.push(v.toLowerCase());
      f.slowaReczne = true; f.zmieniony = true; $('#nowe-slowo').value = ''; odswiezSlowa();
    }
    $('#dodaj-slowo').onclick = dodajSlowo;
    $('#nowe-slowo').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); dodajSlowo(); } });
    $('#odswiez-slowa').onclick = function () { f.slowaReczne = false; f.zmieniony = true; odswiezSlowa(); };
    $('#f-anuluj').onclick = async function () {
      if (f.zmieniony) { var t = await potwierdz('Porzucić zmiany?', 'Nic nie zostanie zapisane.', 'Porzuć', true); if (!t) return; }
      f.zmieniony = false; S.form = null; wroc();
    };
    $('#f-zapisz').onclick = zapiszFormularz;
  }
  function waliduj(w) {
    var b = {};
    if (!L.poprawnaData(w.dataZakupu)) b.dataZakupu = 'Podaj datę zakupu.';
    if (w.typZakupu === 'online') {
      if (!L.poprawnaData(w.dataOdbioru)) b.dataOdbioru = 'Podaj datę odbioru przesyłki.';
      else if (L.poprawnaData(w.dataZakupu) && w.dataOdbioru < w.dataZakupu) b.dataOdbioru = 'Odbiór nie może być przed zakupem.';
    }
    if (!String(w.produkt || '').trim()) b.produkt = 'Podaj nazwę produktu.';
    if (w.cena != null && (isNaN(w.cena) || w.cena < 0)) b.cena = 'Cena musi być liczbą ≥ 0.';
    if (!(Number(w.okresGwarancji) >= 1)) b.okresGwarancji = 'Podaj liczbę miesięcy (np. 24).';
    if (w.przedluzona && !L.poprawnaData(w.przedluzonaKoniec)) b.przedluzonaKoniec = 'Podaj datę końca przedłużonej gwarancji.';
    return b;
  }
  async function zapiszFormularz() {
    var f = S.form, w = f.w;
    w.produkt = String(w.produkt || '').trim();
    f.bledy = waliduj(w);
    if (Object.keys(f.bledy).length) {
      renderFormularz();
      var pierwszy = $('.pole.blad'); if (pierwszy) pierwszy.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Uzupełnij zaznaczone pola.', true); return;
    }
    if (w.typZakupu !== 'online') w.dataOdbioru = '';
    if (!w.przedluzona) { w.przedluzonaKoniec = ''; w.przedluzonaDostawca = ''; }
    var btn = $('#f-zapisz'); btn.disabled = true;
    await zakolejkujZapis(w, f.wersjaBazowa);
    var id = w.id;
    f.zmieniony = false; S.form = null;
    stos = []; S.widok = 'szczegoly'; S.parametry = { id: id }; history.replaceState({ n: 0 }, '');
    stos.push({ widok: 'lista', parametry: {} }); history.pushState({ n: 1 }, '');
    render();
    if (navigator.onLine) {
      await synchronizuj();
      var konf = S.konflikty.filter(function (k) { return (k.moj && k.moj.id === id); })[0];
      if (konf) { toast('Ktoś zmienił ten wpis w międzyczasie. Wybierz, co zostaje.', true); idz('konflikt', { id: konf.id }); return; }
      if (!bladKolejki(id) && !czyOczekuje(id)) toast('Zapisano na Dysku.');
      else if (bladKolejki(id)) toast('Nie zapisano: ' + bladKolejki(id), true);
      render();
    } else {
      toast('Zapisano w telefonie. Wyślę na Dysk, gdy wróci internet.');
    }
  }

  // ---------- szczegóły ----------
  function renderSzczegoly() {
    var w = S.wpisy.filter(function (x) { return x.id === S.parametry.id; })[0];
    if (!w) { szkielet('Rachunek', '<div class="pusto">' + ik('alert') + '<p>Ten wpis nie istnieje (mógł zostać usunięty).</p></div>', { wstecz: true }); return; }
    var st = stanGwarancji(w), k = L.koniecGwarancji(w);
    var dni = S.ustawienia.przypomnienia || L.DOMYSLNE_PRZYPOMNIENIA;
    var przyp = L.czyTworzycPrzypomnienia(w) ? L.datyPrzypomnien(k, dni).filter(function (p) { return p.data >= L.dzisiaj(); }) : [];
    var zdjR = (w.zdjecia || []).filter(function (z) { return z.rodzaj !== 'przedluzona'; });
    var zdjP = (w.zdjecia || []).filter(function (z) { return z.rodzaj === 'przedluzona'; });
    function d(n, v, caly) { return '<div' + (caly ? ' class="caly"' : '') + '><span>' + n + '</span><b>' + (v === '' || v == null ? '—' : esc(v)) + '</b></div>'; }
    var h = '';
    if (czyOczekuje(w.id)) h += '<div class="baner ' + (bladKolejki(w.id) ? 'czerwony' : 'pomarancz') + '">' + ik(bladKolejki(w.id) ? 'alert' : 'sync') + '<div class="tresc">' + (bladKolejki(w.id) ? '<b>Nie zapisano na Dysku</b>' + esc(bladKolejki(w.id)) : '<b>Czeka na wysłanie na Dysk</b>Wyślę automatycznie, gdy będzie internet.') + '</div></div>';
    h += '<div class="sekcja"><h2>' + ik('tarcza', 'ik-m') + 'Gwarancja</h2><span class="znaczek ' + st.klasa + '" style="margin:0 0 12px">' + ik(st.ikona, 'ik-m') + esc(st.tekst) + '</span>' +
      '<div class="dane">' + d('Koniec gwarancji', dataPL(k)) + d('Liczona od', w.przedluzona ? 'przedłużonej gwarancji' : (w.typZakupu === 'online' ? 'odbioru ' + dataPL(w.dataOdbioru) : 'zakupu ' + dataPL(w.dataZakupu))) +
      d('Okres', (w.okresGwarancji || 24) + ' mies.') + d('Status', w.status) +
      d('Przypomnienia (Kalendarz)', przyp.length ? przyp.map(function (p) { return dataPL(p.data); }).join(', ') + ' · dla: ' + (w.ktoKupil || '—') : 'brak (termin minął lub wpis nieaktywny)', true) + '</div></div>';
    h += '<div class="sekcja"><h2>' + ik('rachunek', 'ik-m') + 'Rachunek</h2><div class="miniatury">' + (zdjR.length ? zdjR.map(function (z) { return htmlMiniatury(z, false); }).join('') : '<span class="maly-tekst">Brak zdjęć</span>') + '</div>' +
      '<div class="dane">' + d('Produkt', w.produkt, true) + d('Kategoria', w.kategoria) + d('Sklep', w.sklep) + d('Data zakupu', dataPL(w.dataZakupu)) +
      d('Typ zakupu', w.typZakupu === 'online' ? 'Online' : 'W sklepie') + (w.typZakupu === 'online' ? d('Data odbioru', dataPL(w.dataOdbioru)) : '') +
      d('Cena', zl(w.cena)) + d('Kto kupił', w.ktoKupil) + d('Numer dokumentu', w.numerDokumentu) + d('Numer seryjny', w.numerSeryjny) + '</div></div>';
    if (w.przedluzona) {
      h += '<div class="sekcja"><h2>' + ik('tarcza', 'ik-m') + 'Przedłużona gwarancja</h2><div class="miniatury">' + zdjP.map(function (z) { return htmlMiniatury(z, false); }).join('') + '</div>' +
        '<div class="dane">' + d('Koniec', dataPL(w.przedluzonaKoniec)) + d('Dostawca', w.przedluzonaDostawca) + '</div></div>';
    }
    h += '<div class="sekcja"><h2>' + ik('szukaj', 'ik-m') + 'Słowa kluczowe</h2><div class="chipy">' + ((w.slowaKluczowe || []).map(function (s) { return '<span class="chip" style="padding-right:12px">' + esc(s) + '</span>'; }).join('') || '<span class="maly-tekst">—</span>') + '</div></div>';
    if (w.notatka) h += '<div class="sekcja"><h2>' + ik('olowek', 'ik-m') + 'Notatka</h2><div style="white-space:pre-wrap">' + esc(w.notatka) + '</div></div>';
    h += '<p class="maly-tekst">Wersja ' + esc(w.wersja || 0) + ' · ostatnia zmiana: ' + esc(w.autorZmiany || '—') + ', ' + esc(czasPL(w.dataZmiany)) + (w.utworzyl ? ' · dodał(a): ' + esc(w.utworzyl) : '') + '</p>';
    h += '<div class="kolumna" style="margin-top:14px">' +
      (w.zarchiwizowany ? '<button class="przycisk drugi" id="d-przywroc">' + ik('przywroc') + 'Przywróć z archiwum</button>' : '') +
      '<button class="przycisk niebezp" id="d-usun">' + ik('kosz') + 'Usuń wpis</button></div>';
    var pasek = '<div class="pasek-akcji jeden"><button class="przycisk glowny" id="d-edytuj">' + ik('olowek') + 'Edytuj</button></div>';
    szkielet(w.produkt, h, { wstecz: true, bezNav: true, pasek: pasek });
    wczytajMiniatury(app, w.zdjecia || []);
    $$('.miniatura').forEach(function (m) {
      m.onclick = function () { var z = w.zdjecia.filter(function (x) { return x.id === m.getAttribute('data-zdj'); })[0]; if (z) pokazPlik(z); };
    });
    $('#d-edytuj').onclick = function () {
      var kol = S.kolejka.filter(function (z) { return z.typ === 'zapisz' && z.wpis.id === w.id; })[0];
      otworzFormularz(w, kol ? kol.wersjaBazowa : w.wersja, {});
      if (S.form.wersjaBazowa == null) S.form.nowy = true;
    };
    $('#d-usun').onclick = function () { usunWpis(w); };
    var bp = $('#d-przywroc'); if (bp) bp.onclick = async function () {
      var kopia = JSON.parse(JSON.stringify(w)); kopia.zarchiwizowany = false;
      if (kopia.status === 'do archiwizacji') kopia.status = 'po gwarancji';
      await zakolejkujZapis(kopia, w.wersja); render(); synchronizuj();
    };
  }
  async function usunWpis(w) {
    var t = await potwierdz('Usunąć wpis?', 'Wpis „' + esc(w.produkt) + '” zniknie z aplikacji. Zdjęcia trafią do kosza Dysku Google (możesz je odzyskać przez 30 dni). Przypomnienia w Kalendarzu zostaną usunięte.', 'Tak, usuń', true);
    if (!t) return;
    await zakolejkujUsuniecie(w);
    naListe();
    toast('Usunięto.');
    synchronizuj();
  }

  // ---------- filtry i sortowanie ----------
  function renderFiltry() {
    if (!S.parametry.robocze) S.parametry.robocze = { filtry: JSON.parse(JSON.stringify(S.filtry)), sort: Object.assign({}, S.sort), archiwum: S.pokazArchiwum };
    var r = S.parametry.robocze;
    var opcjePol = L.POLA.map(function (p) { return '<option value="' + p.k + '">' + esc(p.n) + '</option>'; }).join('');
    var h = '<div class="sekcja"><h2>' + ik('sort', 'ik-m') + 'Sortowanie</h2>' +
      '<div class="pole"><label for="sort-pole">Sortuj według</label><select id="sort-pole">' + opcjePol + '</select></div>' +
      '<div class="przelacznik"><button type="button" data-kier="malejaco" class="' + (r.sort.kier === 'malejaco' ? 'wl' : '') + '">Od najnowszych / największych</button><button type="button" data-kier="rosnaco" class="' + (r.sort.kier === 'rosnaco' ? 'wl' : '') + '">Od najstarszych / najmniejszych</button></div></div>';
    h += '<div class="sekcja"><h2>' + ik('filtr', 'ik-m') + 'Filtry</h2><div id="warunki">';
    r.filtry.forEach(function (f, i) {
      var def = L.polePoKluczu(f.pole) || L.POLA[0];
      var war = def.t === 'takNie' ? [['rowne', 'jest']] : (def.t === 'data' || def.t === 'liczba') ? [['od', 'od (≥)'], ['do', 'do (≤)'], ['rowne', 'równe']] : [['zawiera', 'zawiera'], ['rowne', 'równe']];
      var wart;
      if (def.t === 'takNie') wart = '<select data-fw="' + i + '"><option value="tak"' + (f.wartosc === 'tak' ? ' selected' : '') + '>tak</option><option value="nie"' + (f.wartosc === 'nie' ? ' selected' : '') + '>nie</option></select>';
      else if (f.pole === 'status') wart = '<select data-fw="' + i + '">' + L.STATUSY.map(function (s) { return '<option' + (s === f.wartosc ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>';
      else if (f.pole === 'typZakupu') wart = '<select data-fw="' + i + '"><option value="sklep"' + (f.wartosc === 'sklep' ? ' selected' : '') + '>sklep</option><option value="online"' + (f.wartosc === 'online' ? ' selected' : '') + '>online</option></select>';
      else if (f.pole === 'ktoKupil' || f.pole === 'autorZmiany') wart = '<select data-fw="' + i + '">' + S.profile.map(function (p) { return '<option' + (p.imie === f.wartosc ? ' selected' : '') + '>' + esc(p.imie) + '</option>'; }).join('') + '</select>';
      else wart = '<input data-fw="' + i + '" type="' + (def.t === 'data' ? 'date' : def.t === 'liczba' ? 'number' : 'text') + '" value="' + esc(f.wartosc) + '" placeholder="wartość">';
      h += '<div class="warunek"><div class="pola-warunku"><select data-fp="' + i + '">' + L.POLA.map(function (p) { return '<option value="' + p.k + '"' + (p.k === f.pole ? ' selected' : '') + '>' + esc(p.n) + '</option>'; }).join('') + '</select>' +
        '<select data-fwar="' + i + '">' + war.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === f.warunek ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>' + wart + '</div>' +
        '<button type="button" class="przycisk-ikona" data-fusun="' + i + '" aria-label="Usuń warunek">' + ik('x') + '</button></div>';
    });
    h += '</div><button type="button" class="przycisk drugi maly" id="dodaj-warunek">' + ik('plus', 'ik-m') + 'Dodaj warunek</button>' +
      '<label class="wiersz-check" style="margin-top:8px"><input type="checkbox" id="pokaz-arch"' + (r.archiwum ? ' checked' : '') + '> Pokaż też archiwum</label></div>';
    var pasek = '<div class="pasek-akcji"><button class="przycisk drugi" id="f-wyczysc">Wyczyść</button><button class="przycisk glowny" id="f-zastosuj">' + ik('ok') + 'Pokaż wyniki</button></div>';
    szkielet('Filtry i sortowanie', h, { wstecz: true, bezNav: true, pasek: pasek });
    $('#sort-pole').value = r.sort.pole;
    $('#sort-pole').onchange = function () { r.sort.pole = this.value; };
    $$('[data-kier]').forEach(function (b) { b.onclick = function () { r.sort.kier = b.getAttribute('data-kier'); renderFiltry(); }; });
    $('#dodaj-warunek').onclick = function () { r.filtry.push({ pole: 'sklep', warunek: 'zawiera', wartosc: '' }); renderFiltry(); };
    $$('[data-fp]').forEach(function (s) {
      s.onchange = function () {
        var f = r.filtry[+s.getAttribute('data-fp')], def = L.polePoKluczu(s.value);
        f.pole = s.value; f.wartosc = def.t === 'takNie' ? 'tak' : (s.value === 'status' ? 'aktywna' : (s.value === 'typZakupu' ? 'sklep' : ((s.value === 'ktoKupil' || s.value === 'autorZmiany') && S.profile[0] ? S.profile[0].imie : '')));
        f.warunek = def.t === 'takNie' || s.value === 'status' || s.value === 'typZakupu' || s.value === 'ktoKupil' ? 'rowne' : (def.t === 'data' || def.t === 'liczba' ? 'od' : 'zawiera');
        renderFiltry();
      };
    });
    $$('[data-fwar]').forEach(function (s) { s.onchange = function () { r.filtry[+s.getAttribute('data-fwar')].warunek = s.value; }; });
    $$('[data-fw]').forEach(function (s) { s.addEventListener(s.tagName === 'SELECT' ? 'change' : 'input', function () { r.filtry[+s.getAttribute('data-fw')].wartosc = s.value; }); });
    $$('[data-fusun]').forEach(function (b) { b.onclick = function () { r.filtry.splice(+b.getAttribute('data-fusun'), 1); renderFiltry(); }; });
    $('#pokaz-arch').onchange = function () { r.archiwum = this.checked; };
    $('#f-wyczysc').onclick = function () { S.filtry = []; S.sort = { pole: 'dataZakupu', kier: 'malejaco' }; S.pokazArchiwum = false; naListe(); };
    $('#f-zastosuj').onclick = function () {
      S.filtry = r.filtry.filter(function (f) { return f.wartosc !== '' && f.wartosc != null; });
      S.sort = r.sort; S.pokazArchiwum = r.archiwum; naListe();
    };
  }

  // ---------- konflikty ----------
  var NAZWY = {}; L.POLA.forEach(function (p) { NAZWY[p.k] = p.n; }); NAZWY.zarchiwizowany = 'W archiwum';
  function pokazWartosc(k, v) {
    if (v === true) return 'tak'; if (v === false) return 'nie';
    if (Array.isArray(v)) return v.join(', ') || '—';
    if (k === 'cena') return v == null || v === '' ? '—' : zl(v);
    if (/^data|Koniec$/.test(k) && L.poprawnaData(v)) return dataPL(v);
    return v == null || v === '' ? '—' : String(v);
  }
  function renderKonflikt() {
    var k = S.konflikty.filter(function (x) { return x.id === S.parametry.id; })[0] || S.konflikty[0];
    if (!k) { naListe(); return; }
    S.parametry.id = k.id;
    var h = '', pasek;
    if (k.typ === 'usun') {
      var s = k.serwer;
      h = '<div class="baner czerwony">' + ik('alert') + '<div class="tresc"><b>Nie usunięto „' + esc(s.produkt) + '”</b>' + esc(s.autorZmiany) + ' zmienił(a) ten wpis ' + esc(czasPL(s.dataZmiany)) + ', zanim Twoje usunięcie dotarło na Dysk.</div></div>' +
        '<p>Wpis nadal istnieje w nowej wersji. Czy nadal chcesz go usunąć?</p>';
      pasek = '<div class="pasek-akcji"><button class="przycisk drugi" id="k-zostaw">Zostaw wpis</button><button class="przycisk niebezp-pelny" id="k-usun">' + ik('kosz') + 'Usuń mimo to</button></div>';
      szkielet('Konflikt', h, { wstecz: true, bezNav: true, pasek: pasek });
      $('#k-zostaw').onclick = async function () { await usunKonflikt(k.id); toast('Wpis zostaje.'); naListe(); };
      $('#k-usun').onclick = async function () { await usunKonflikt(k.id); await zakolejkujUsuniecie(s); naListe(); synchronizuj(); };
      return;
    }
    if (k.usuniety) {
      h = '<div class="baner czerwony">' + ik('alert') + '<div class="tresc"><b>Wpis został usunięty przez inną osobę</b>Twoja zmiana „' + esc(k.moj.produkt) + '” nie została zapisana. Nic nie straciłeś – Twoja wersja czeka tutaj.</div></div>';
      pasek = '<div class="pasek-akcji"><button class="przycisk drugi" id="k-porzuc">Zgadzam się na usunięcie</button><button class="przycisk glowny" id="k-przywroc">' + ik('przywroc') + 'Zapisz moją wersję</button></div>';
      szkielet('Konflikt', h, { wstecz: true, bezNav: true, pasek: pasek });
      $('#k-porzuc').onclick = async function () { await usunKonflikt(k.id); naListe(); };
      $('#k-przywroc').onclick = async function () {
        var w = JSON.parse(JSON.stringify(k.moj)); w.id = nowyId();
        await usunKonflikt(k.id); await zakolejkujZapis(w, null); naListe(); synchronizuj();
      };
      return;
    }
    var moj = k.moj, ser = k.serwer;
    var pola = L.roznice(moj, ser);
    if (!k.wybor) { k.wybor = {}; }
    h = '<div class="baner czerwony">' + ik('alert') + '<div class="tresc"><b>' + esc(ser.autorZmiany) + ' zmienił(a) ten wpis ' + esc(czasPL(ser.dataZmiany)) + '</b>Twoja zmiana nie nadpisała niczego. Wybierz przy każdym polu, co zostaje.</div></div>' +
      '<p style="margin:0 0 12px"><b>' + esc(ser.produkt) + '</b></p>' +
      '<div class="rzad" style="margin-bottom:14px"><button class="przycisk drugi maly" id="k-wszystkie-moje">Wszystko moje</button><button class="przycisk drugi maly" id="k-wszystkie-ich">Wszystko z Dysku</button></div>' +
      '<div class="tabela-konfliktu">';
    if (!pola.length) h += '<p class="maly-tekst">Dane są takie same – różnią się tylko zdjęcia lub nic. Zapisz, aby połączyć.</p>';
    pola.forEach(function (p) {
      var wyb = k.wybor[p];
      h += '<div class="wiersz-konfliktu"><div class="nazwa-pola">' + esc(NAZWY[p] || p) + '</div>' +
        '<label class="opcja' + (wyb === 'moj' ? ' wybrana' : '') + '"><input type="radio" name="k-' + p + '" value="moj" data-kp="' + p + '"' + (wyb === 'moj' ? ' checked' : '') + '><span>' + esc(pokazWartosc(p, moj[p])) + '<small>Moja wersja (' + esc(S.ja) + ')</small></span></label>' +
        '<label class="opcja' + (wyb === 'ser' ? ' wybrana' : '') + '"><input type="radio" name="k-' + p + '" value="ser" data-kp="' + p + '"' + (wyb === 'ser' ? ' checked' : '') + '><span>' + esc(pokazWartosc(p, ser[p])) + '<small>Na Dysku (' + esc(ser.autorZmiany) + ', wersja ' + esc(ser.wersja) + ')</small></span></label></div>';
    });
    var zdjNowe = L.polaczZdjecia(ser.zdjecia, moj.zdjecia).length - (ser.zdjecia || []).length;
    h += '</div><p class="maly-tekst" style="margin-top:12px">' + ik('obraz', 'ik-m') + ' Zdjęcia z obu wersji zostają' + (zdjNowe > 0 ? ' (+' + zdjNowe + ' Twoje)' : '') + '.</p>';
    pasek = '<div class="pasek-akcji"><button class="przycisk drugi" id="k-pozniej">Później</button><button class="przycisk glowny" id="k-zapisz">' + ik('ok') + 'Zapisz wybór</button></div>';
    szkielet('Konflikt zapisu', h, { wstecz: true, bezNav: true, pasek: pasek });
    $$('[data-kp]').forEach(function (r) { r.onchange = function () { k.wybor[r.getAttribute('data-kp')] = r.value; renderKonflikt(); }; });
    $('#k-wszystkie-moje').onclick = function () { pola.forEach(function (p) { k.wybor[p] = 'moj'; }); renderKonflikt(); };
    $('#k-wszystkie-ich').onclick = function () { pola.forEach(function (p) { k.wybor[p] = 'ser'; }); renderKonflikt(); };
    $('#k-pozniej').onclick = async function () { await zapiszMeta(); naListe(); };
    $('#k-zapisz').onclick = async function () {
      var brak = pola.filter(function (p) { return !k.wybor[p]; });
      if (brak.length) { toast('Wybierz wersję dla: ' + brak.map(function (p) { return NAZWY[p] || p; }).join(', '), true); return; }
      var wynik = JSON.parse(JSON.stringify(ser));
      pola.forEach(function (p) { if (k.wybor[p] === 'moj') wynik[p] = moj[p]; });
      wynik.zdjecia = L.polaczZdjecia(ser.zdjecia, moj.zdjecia);
      ['wersja', 'autorZmiany', 'dataZmiany', 'koniecGwarancji', 'wydarzenia', 'podpisPrzypomnien', 'utworzono', 'utworzyl'].forEach(function (x) { delete wynik[x]; });
      await usunKonflikt(k.id);
      await zakolejkujZapis(wynik, ser.wersja);
      var id = wynik.id;
      naListe();
      await synchronizuj();
      var znow = S.konflikty.filter(function (x) { return x.moj && x.moj.id === id; })[0];
      if (znow) { toast('W międzyczasie była kolejna zmiana. Wybierz ponownie.', true); idz('konflikt', { id: znow.id }); }
      else toast('Zapisano wybraną wersję.');
    };
  }
  async function usunKonflikt(id) { S.konflikty = S.konflikty.filter(function (x) { return x.id !== id; }); await zapiszMeta(); }

  // ---------- do decyzji (archiwizacja / usunięcie) ----------
  function renderDecyzje() {
    var l = L.sortuj(S.wpisy.filter(function (w) { return L.doDecyzji(w); }), 'koniecGwarancji', 'rosnaco');
    var h = '<p class="maly-tekst" style="margin-top:0">Aplikacja nigdy nie kasuje sama. Te rachunki minęły okres przechowywania – zdecyduj, co z nimi zrobić.</p>';
    if (!l.length) h += '<div class="pusto">' + ik('ok') + '<p>Nic nie czeka na decyzję.</p></div>';
    l.forEach(function (w) {
      var powod = w.status === 'w reklamacji' ? 'Minęło 5 lat od zakupu (reklamacja)' : (w.status === 'do archiwizacji' ? 'Oznaczony „do archiwizacji”' : 'Gwarancja minęła ' + dataPL(L.koniecGwarancji(w)));
      h += '<div class="sekcja"><div class="tytul" style="font-weight:650;font-size:17px">' + esc(w.produkt) + '</div><div class="maly-tekst" style="margin:4px 0 12px">' + esc([w.sklep, dataPL(w.dataZakupu), w.ktoKupil].filter(Boolean).join(' · ')) + '<br>' + esc(powod) + '</div>' +
        '<div class="rzad"><button class="przycisk drugi maly" data-arch="' + esc(w.id) + '">' + ik('archiwum', 'ik-m') + 'Archiwizuj</button><button class="przycisk niebezp maly" data-usun="' + esc(w.id) + '">' + ik('kosz', 'ik-m') + 'Usuń</button></div></div>';
    });
    szkielet('Do decyzji', h, { wstecz: true, bezNav: true });
    $$('[data-arch]').forEach(function (b) {
      b.onclick = async function () {
        var w = S.wpisy.filter(function (x) { return x.id === b.getAttribute('data-arch'); })[0];
        var t = await potwierdz('Przenieść do archiwum?', 'Wpis i zdjęcia zostają na Dysku, ale znikną z głównej listy. Zobaczysz je w Filtrach („Pokaż też archiwum”).', 'Archiwizuj');
        if (!t) return;
        var kopia = JSON.parse(JSON.stringify(w)); kopia.zarchiwizowany = true;
        var kol = S.kolejka.filter(function (z) { return z.typ === 'zapisz' && z.wpis.id === w.id; })[0];
        await zakolejkujZapis(kopia, kol ? kol.wersjaBazowa : w.wersja);
        renderDecyzje(); synchronizuj();
      };
    });
    $$('[data-usun]').forEach(function (b) {
      b.onclick = function () { var w = S.wpisy.filter(function (x) { return x.id === b.getAttribute('data-usun'); })[0]; usunWpis(w); };
    });
  }

  // ---------- ustawienia ----------
  function renderUstawienia() {
    var dni = (S.ustawienia.przypomnienia || []).slice();
    while (dni.length < 3) dni.push('');
    var h = '<div class="sekcja"><h2>' + ik('osoba', 'ik-m') + 'Profil</h2><p style="margin:0">Zalogowano jako <b>' + esc(S.ja) + '</b>.</p>' +
      '<p class="maly-tekst">Profile w rodzinie: ' + esc(S.profile.map(function (p) { return p.imie; }).join(', ')) + '</p></div>';
    h += '<div class="sekcja"><h2>' + ik('kalendarz', 'ik-m') + 'Przypomnienia o końcu gwarancji</h2>' +
      '<p class="maly-tekst" style="margin-top:0">Ile dni przed końcem gwarancji. Przypomnienie przychodzi z Kalendarza Google o 10:00 do osoby, która kupiła. Ustawienie jest wspólne dla rodziny.</p>' +
      '<span class="etykieta">Dni przed końcem gwarancji</span><div class="rzad" style="grid-template-columns:1fr 1fr 1fr;margin-top:8px">' + dni.slice(0, 3).map(function (d, i) { return '<div class="pole"><label for="dni-' + i + '" class="maly-tekst">' + (i + 1) + '. przypomnienie</label><input id="dni-' + i + '" type="number" inputmode="numeric" min="1" max="365" value="' + esc(d) + '"></div>'; }).join('') + '</div>' +
      '<button class="przycisk ciemny maly" id="zapisz-dni">' + ik('ok', 'ik-m') + 'Zapisz przypomnienia</button><div id="postep-dni" class="maly-tekst" style="margin-top:8px"></div></div>';
    h += '<div class="sekcja"><h2>' + ik('ksiazka', 'ik-m') + 'Mój słownik synonimów</h2>' +
      '<p class="maly-tekst" style="margin-top:0">Jedna grupa w linii: <b>Kategoria: słowo, słowo</b>. Np. „RTV: gramofon, adapter”. Wspólny dla rodziny.</p>' +
      '<div class="pole"><textarea id="slownik" aria-label="Słownik">' + esc(S.ustawienia.slownik || '') + '</textarea></div>' +
      '<button class="przycisk ciemny maly" id="zapisz-slownik">' + ik('ok', 'ik-m') + 'Zapisz słownik</button></div>';
    h += '<div class="sekcja"><h2>' + ik('sync', 'ik-m') + 'Synchronizacja z Dyskiem</h2>' +
      '<div class="dane"><div><span>Ostatnio</span><b>' + esc(S.ostatniaSync ? czasPL(S.ostatniaSync.replace('Z', '')) : '—') + '</b></div><div><span>Czeka na wysłanie</span><b>' + S.kolejka.length + '</b></div>' +
      (S.bladSync ? '<div class="caly"><span>Ostatni błąd</span><b>' + esc(S.bladSync) + '</b></div>' : '') + '</div>' +
      '<button class="przycisk drugi maly" id="sync-teraz" style="margin-top:12px">' + ik('sync', 'ik-m') + 'Synchronizuj teraz</button></div>';
    h += '<div class="sekcja"><h2>' + ik('udostepnij', 'ik-m') + 'Nowy telefon w rodzinie</h2>' +
      '<p class="maly-tekst" style="margin-top:0">Wyślij link instalacyjny (np. przez WhatsApp). Kod dostępu przekaż osobno, ustnie.</p>' +
      '<button class="przycisk drugi maly" id="udostepnij">' + ik('udostepnij', 'ik-m') + 'Udostępnij link instalacyjny</button></div>';
    h += '<div class="sekcja"><h2>' + ik('wyloguj', 'ik-m') + 'Ten telefon</h2>' +
      '<p class="maly-tekst" style="margin-top:0">Wylogowanie usuwa dane tylko z tego telefonu. Wszystko zostaje na Dysku Google.</p>' +
      '<button class="przycisk niebezp maly" id="wyloguj">' + ik('wyloguj', 'ik-m') + 'Wyloguj z tego telefonu</button>' +
      '<p class="maly-tekst">Apka Rachunki ' + WERSJA_APLIKACJI + '</p></div>';
    szkielet('Ustawienia', h);
    $('#zapisz-dni').onclick = async function () {
      if (!navigator.onLine) { toast('Potrzebny internet, żeby zmienić przypomnienia.', true); return; }
      var nowe = [0, 1, 2].map(function (i) { return $('#dni-' + i).value; }).filter(function (v) { return v !== ''; }).map(Number);
      if (nowe.some(function (n) { return !(n >= 1 && n <= 365) || Math.round(n) !== n; })) { toast('Wpisz pełne dni od 1 do 365.', true); return; }
      var b = this; b.disabled = true;
      try {
        var r = await api('ustawienia_zapisz', { ustawienia: { przypomnienia: nowe } });
        if (!r.ok) throw new Error(r.blad);
        S.ustawienia = r.ustawienia; await zapiszMeta();
        var od = 0, el = $('#postep-dni');
        while (od != null) {
          el.textContent = 'Aktualizuję Kalendarz… ' + od + ' / ' + r.liczbaWpisow;
          var p = await api('przelicz_przypomnienia', { od: od }, 300000);
          if (!p.ok) throw new Error(p.blad);
          od = p.nastepny;
        }
        el.textContent = 'Gotowe. Kalendarz zaktualizowany.';
        toast('Zapisano przypomnienia.');
        synchronizuj();
      } catch (e) { toast(e.message, true); } finally { b.disabled = false; }
    };
    $('#zapisz-slownik').onclick = async function () {
      if (!navigator.onLine) { toast('Potrzebny internet, żeby zapisać słownik.', true); return; }
      try {
        var r = await api('ustawienia_zapisz', { ustawienia: { slownik: $('#slownik').value } });
        if (!r.ok) throw new Error(r.blad);
        S.ustawienia = r.ustawienia; await zapiszMeta(); toast('Zapisano słownik.');
      } catch (e) { toast(e.message, true); }
    };
    $('#sync-teraz').onclick = function () { if (!navigator.onLine) { toast('Brak internetu.', true); return; } synchronizuj(); };
    $('#udostepnij').onclick = async function () {
      var link = location.origin + location.pathname + '#setup=' + encodeURIComponent(S.url);
      var tekst = 'Apka Rachunki: 1) otwórz link w Chrome, 2) wpisz kod, który podam Ci osobno, i dotknij „Połącz”, 3) dopiero potem w Chrome ⋮ → „Dodaj do ekranu głównego” → „Zainstaluj”.';
      try {
        if (navigator.share) await navigator.share({ title: 'Apka Rachunki', text: tekst, url: link });
        else { await navigator.clipboard.writeText(link); toast('Skopiowano link.'); }
      } catch (e) { if (e.name !== 'AbortError') { try { await navigator.clipboard.writeText(link); toast('Skopiowano link.'); } catch (e2) { toast(link); } } }
    };
    $('#wyloguj').onclick = async function () {
      var ile = S.kolejka.length;
      var t = await potwierdz('Wylogować ten telefon?', (ile ? '<b>Uwaga: ' + ile + ' zmian nie trafiło jeszcze na Dysk i przepadną.</b> ' : '') + 'Dane na Dysku Google zostają. Po ponownym zalogowaniu wszystko wróci.', 'Wyloguj', true);
      if (t) wyloguj(false);
    };
  }
  async function wyloguj(zachowajUrl, komunikat) {
    var url = S.url;
    await BAZA.clear('wpisy'); await BAZA.clear('kolejka'); await BAZA.clear('pliki'); await BAZA.clear('meta');
    Object.keys(URLE).forEach(function (k) { URL.revokeObjectURL(URLE[k]); }); URLE = {};
    S.kod = ''; S.ja = ''; S.wpisy = []; S.kolejka = []; S.konflikty = []; S.ostatniaSync = '';
    S.url = zachowajUrl ? url : '';
    S.widok = 'start'; S.parametry = { komunikat: komunikat || '', zLinku: !!(zachowajUrl && url) };
    render();
  }

  // ================= start =================
  async function start() {
    app = document.getElementById('app');
    try { await BAZA.otworz(); } catch (e) { app.innerHTML = '<div class="start"><h1>Błąd</h1><p>Przeglądarka nie pozwala zapisać danych (tryb incognito?).</p></div>'; return; }
    var m = await BAZA.get('meta', 'stan');
    if (m) { S.url = m.url || ''; S.kod = m.kod || ''; S.ja = m.ja || ''; S.profile = m.profile || []; S.ustawienia = m.ustawienia || S.ustawienia; S.konflikty = m.konflikty || []; S.ostatniaSync = m.ostatniaSync || ''; }
    var hm = /#setup=([^&]+)/.exec(location.hash);
    if (hm && !S.kod) { S.url = decodeURIComponent(hm[1]); S.parametry = { zLinku: true }; }
    await wczytajLokalne();
    history.replaceState({ n: 0 }, '');
    render();
    if (S.kod) synchronizuj();
    window.addEventListener('online', function () { odswiezStatus(); synchronizuj(); });
    window.addEventListener('offline', odswiezStatus);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && S.kod) synchronizuj(); });
    setInterval(function () { if (document.visibilityState === 'visible' && S.kod && (S.widok === 'lista' || S.widok === 'szczegoly')) synchronizuj(); }, 60000);
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () { });
  }
  window.ApkaTest = { S: S, synchronizuj: synchronizuj }; // do testów automatycznych
  document.addEventListener('DOMContentLoaded', start);
})();
