/* Apka Rachunki – wspólna logika (telefon + zaplecze Apps Script).
   Ten sam plik jest w zapleczu jako Logika.gs. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Logic = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STATUSY = ['aktywna', 'po gwarancji', 'w reklamacji', 'do archiwizacji'];
  var DOMYSLNE_PRZYPOMNIENIA = [60, 30, 7];
  var DOMYSLNY_OKRES = 24;
  var MAKS_PRZECHOWYWANIE_LAT = 5;

  var KATEGORIE = ['RTV', 'AGD', 'Komputery i IT', 'Telefony i akcesoria', 'Odzież',
    'Meble i wyposażenie', 'Narzędzia i ogród', 'Sport i rekreacja', 'Zabawki i dziecko',
    'Motoryzacja', 'Uroda i higiena', 'Inne'];

  // Słownik: grupa słów znaczących to samo + kategoria.
  var SLOWNIK = [
    ['RTV', ['telewizor', 'tv', 'oled', 'qled', 'led tv', 'smart tv', 'ekran']],
    ['RTV', ['soundbar', 'głośnik', 'kino domowe', 'amplituner', 'subwoofer']],
    ['RTV', ['słuchawki', 'headset', 'douszne', 'nauszne']],
    ['RTV', ['konsola', 'playstation', 'ps5', 'xbox', 'nintendo', 'switch']],
    ['RTV', ['aparat', 'aparat fotograficzny', 'kamera', 'obiektyw']],
    ['RTV', ['projektor', 'rzutnik']],
    ['RTV', ['dekoder', 'tuner']],
    ['AGD', ['pralka', 'pralko-suszarka']],
    ['AGD', ['suszarka do ubrań', 'suszarka bębnowa']],
    ['AGD', ['lodówka', 'chłodziarka', 'zamrażarka', 'chłodziarko-zamrażarka']],
    ['AGD', ['zmywarka']],
    ['AGD', ['odkurzacz', 'robot sprzątający', 'odkurzacz pionowy', 'mop elektryczny']],
    ['AGD', ['mikrofalówka', 'kuchenka mikrofalowa']],
    ['AGD', ['ekspres', 'ekspres do kawy', 'kawiarka', 'młynek']],
    ['AGD', ['czajnik', 'czajnik elektryczny']],
    ['AGD', ['toster', 'opiekacz']],
    ['AGD', ['piekarnik', 'kuchenka', 'płyta indukcyjna', 'płyta grzewcza', 'okap']],
    ['AGD', ['blender', 'mikser', 'robot kuchenny', 'thermomix', 'malakser']],
    ['AGD', ['żelazko', 'generator pary', 'parownica']],
    ['AGD', ['frytkownica', 'air fryer', 'frytkownica beztłuszczowa']],
    ['AGD', ['oczyszczacz powietrza', 'nawilżacz', 'klimatyzator', 'wentylator', 'grzejnik']],
    ['Komputery i IT', ['laptop', 'notebook', 'macbook', 'ultrabook']],
    ['Komputery i IT', ['komputer', 'pc', 'stacjonarny']],
    ['Komputery i IT', ['monitor']],
    ['Komputery i IT', ['drukarka', 'skaner', 'urządzenie wielofunkcyjne']],
    ['Komputery i IT', ['tablet', 'ipad']],
    ['Komputery i IT', ['klawiatura', 'mysz', 'myszka']],
    ['Komputery i IT', ['router', 'modem', 'wifi', 'mesh']],
    ['Komputery i IT', ['dysk', 'ssd', 'pendrive', 'karta pamięci']],
    ['Telefony i akcesoria', ['telefon', 'smartfon', 'smartphone', 'komórka', 'iphone', 'pixel']],
    ['Telefony i akcesoria', ['smartwatch', 'zegarek', 'opaska sportowa']],
    ['Telefony i akcesoria', ['ładowarka', 'powerbank', 'kabel']],
    ['Telefony i akcesoria', ['etui', 'pokrowiec', 'szkło ochronne']],
    ['Odzież', ['buty', 'obuwie', 'sandały', 'adidasy', 'sneakersy', 'trampki', 'kozaki', 'botki', 'półbuty', 'klapki', 'kalosze', 'mokasyny', 'szpilki']],
    ['Odzież', ['kurtka', 'płaszcz', 'parka', 'wiatrówka']],
    ['Odzież', ['spodnie', 'jeansy', 'dżinsy', 'chinosy', 'legginsy']],
    ['Odzież', ['koszula', 'bluzka', 'koszulka', 't-shirt', 'polo']],
    ['Odzież', ['sweter', 'bluza', 'kardigan']],
    ['Odzież', ['sukienka', 'spódnica']],
    ['Odzież', ['plecak', 'torba', 'torebka', 'walizka']],
    ['Meble i wyposażenie', ['sofa', 'kanapa', 'narożnik', 'fotel']],
    ['Meble i wyposażenie', ['łóżko', 'materac', 'stelaż']],
    ['Meble i wyposażenie', ['szafa', 'komoda', 'regał', 'szafka']],
    ['Meble i wyposażenie', ['stół', 'krzesło', 'biurko', 'krzesło biurowe']],
    ['Meble i wyposażenie', ['lampa', 'oświetlenie', 'żyrandol', 'kinkiet']],
    ['Narzędzia i ogród', ['wiertarka', 'wkrętarka', 'młotowiertarka']],
    ['Narzędzia i ogród', ['szlifierka', 'piła', 'pilarka']],
    ['Narzędzia i ogród', ['kosiarka', 'podkaszarka', 'nożyce do żywopłotu']],
    ['Narzędzia i ogród', ['myjka', 'myjka ciśnieniowa', 'karcher']],
    ['Narzędzia i ogród', ['grill']],
    ['Sport i rekreacja', ['rower', 'hulajnoga', 'rolki']],
    ['Sport i rekreacja', ['bieżnia', 'rowerek treningowy', 'orbitrek', 'hantle']],
    ['Sport i rekreacja', ['namiot', 'śpiwór']],
    ['Zabawki i dziecko', ['zabawka', 'klocki', 'lego', 'lalka', 'gra planszowa']],
    ['Zabawki i dziecko', ['wózek', 'fotelik', 'fotelik samochodowy']],
    ['Motoryzacja', ['opony', 'opona', 'felgi', 'akumulator']],
    ['Motoryzacja', ['wideorejestrator', 'nawigacja', 'radio samochodowe']],
    ['Uroda i higiena', ['suszarka do włosów', 'prostownica', 'lokówka']],
    ['Uroda i higiena', ['golarka', 'maszynka do golenia', 'trymer', 'depilator']],
    ['Uroda i higiena', ['szczoteczka', 'szczoteczka elektryczna', 'irygator']]
  ];

  // ---------- teksty ----------
  var MAPA_PL = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
  function normalizuj(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[ąćęłńóśźż]/g, function (c) { return MAPA_PL[c]; })
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function slowa(s) {
    return normalizuj(s).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; });
  }

  // ---------- daty (format RRRR-MM-DD) ----------
  function poprawnaData(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ''))) return false;
    var p = s.split('-').map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    return d.getUTCFullYear() === p[0] && d.getUTCMonth() === p[1] - 1 && d.getUTCDate() === p[2];
  }
  function dniWMiesiacu(r, m) { return new Date(Date.UTC(r, m + 1, 0)).getUTCDate(); }
  function dodajMiesiace(data, n) {
    if (!poprawnaData(data)) return null;
    var p = data.split('-').map(Number);
    var r = p[0], m = p[1] - 1 + Number(n), d = p[2];
    r += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    d = Math.min(d, dniWMiesiacu(r, m));
    return r + '-' + pad(m + 1) + '-' + pad(d);
  }
  function dodajDni(data, n) {
    if (!poprawnaData(data)) return null;
    var p = data.split('-').map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + Number(n)));
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }
  function roznicaDni(od, doDaty) {
    var a = od.split('-').map(Number), b = doDaty.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dzisiaj(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  // ---------- gwarancja ----------
  // Sklep: liczymy od daty zakupu. Online: od daty odbioru przesyłki.
  function dataStartuGwarancji(w) {
    if (w.typZakupu === 'online') return poprawnaData(w.dataOdbioru) ? w.dataOdbioru : null;
    return poprawnaData(w.dataZakupu) ? w.dataZakupu : null;
  }
  function koniecGwarancji(w) {
    if (w.przedluzona && poprawnaData(w.przedluzonaKoniec)) return w.przedluzonaKoniec;
    var start = dataStartuGwarancji(w);
    if (!start) return null;
    var okres = Number(w.okresGwarancji);
    if (!(okres > 0)) okres = DOMYSLNY_OKRES;
    return dodajMiesiace(start, okres);
  }
  function datyPrzypomnien(koniec, dni) {
    if (!poprawnaData(koniec)) return [];
    return (dni || DOMYSLNE_PRZYPOMNIENIA).map(function (n) {
      return { dni: n, data: dodajDni(koniec, -n) };
    });
  }
  // Czy wpis czeka na decyzję: archiwizacja lub usunięcie (nigdy nie kasujemy sami).
  function doDecyzji(w, dzis) {
    if (w.zarchiwizowany || w.usuniety) return false;
    dzis = dzis || dzisiaj();
    var start = dataStartuGwarancji(w) || w.dataZakupu;
    if (w.status === 'w reklamacji') {
      if (!poprawnaData(start)) return false;
      return dodajMiesiace(start, 12 * MAKS_PRZECHOWYWANIE_LAT) < dzis;
    }
    if (w.status === 'do archiwizacji') return true;
    var k = koniecGwarancji(w);
    return !!k && k < dzis;
  }

  // ---------- słownik i słowa kluczowe ----------
  function wczytajSlownikUzytkownika(tekst) {
    // Format: jedna grupa w linii -> "Kategoria: słowo, słowo, słowo"
    var grupy = [];
    String(tekst || '').split(/\r?\n/).forEach(function (linia) {
      var i = linia.indexOf(':');
      if (i < 1) return;
      var kat = linia.slice(0, i).trim();
      var sl = linia.slice(i + 1).split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      if (kat && sl.length) grupy.push([kat, sl]);
    });
    return grupy;
  }
  function wszystkieGrupy(slownikUzytkownika) {
    return SLOWNIK.concat(wczytajSlownikUzytkownika(slownikUzytkownika));
  }
  function frazaWystepuje(fraza, tekstNorm, slowaTekstu) {
    var f = normalizuj(fraza);
    if (!f) return false;
    if (f.indexOf(' ') >= 0 || f.indexOf('-') >= 0) return tekstNorm.indexOf(f) >= 0;
    // pojedyncze słowo: całe słowo albo odmiana (np. "telewizora", "butów" ~ "buty")
    for (var i = 0; i < slowaTekstu.length; i++) {
      var s = slowaTekstu[i];
      if (s === f) return true;
      if (f.length >= 4 && s.length > f.length && s.indexOf(f) === 0) return true;
      if (f.length >= 5 && s.length >= 4 && f.indexOf(s.slice(0, Math.max(4, s.length - 2))) === 0 && Math.abs(s.length - f.length) <= 3) return true;
    }
    return false;
  }
  function pasujaceGrupy(tekst, slownikUzytkownika) {
    var tn = normalizuj(tekst), st = slowa(tekst);
    return wszystkieGrupy(slownikUzytkownika).filter(function (g) {
      return g[1].some(function (fr) { return frazaWystepuje(fr, tn, st); });
    });
  }
  function zaproponujKategorie(produkt, slownikUzytkownika) {
    var g = pasujaceGrupy(produkt, slownikUzytkownika);
    return g.length ? g[0][0] : '';
  }
  function generujSlowaKluczowe(w, slownikUzytkownika) {
    var tekst = [w.produkt, w.kategoria].join(' ');
    var wynik = [];
    var widziane = {};
    function dodaj(x) {
      var k = normalizuj(x);
      if (!k || widziane[k]) return;
      widziane[k] = true; wynik.push(String(x).toLowerCase());
    }
    pasujaceGrupy(tekst, slownikUzytkownika).forEach(function (g) {
      g[1].forEach(dodaj);
      dodaj(g[0]);
    });
    if (w.kategoria) dodaj(w.kategoria);
    return wynik;
  }

  // ---------- wyszukiwanie ----------
  var POLA_SZUKANIA = ['produkt', 'kategoria', 'sklep', 'ktoKupil', 'notatka', 'numerDokumentu',
    'numerSeryjny', 'przedluzonaDostawca', 'status'];
  function tekstWpisu(w) {
    var cz = POLA_SZUKANIA.map(function (p) { return w[p] || ''; });
    cz.push((w.slowaKluczowe || []).join(' '));
    return normalizuj(cz.join(' | '));
  }
  function rozwinSlowo(slowo, slownikUzytkownika) {
    var n = normalizuj(slowo);
    var wariant = [n];
    wszystkieGrupy(slownikUzytkownika).forEach(function (g) {
      var trafienie = g[1].some(function (fr) { return normalizuj(fr) === n; }) || normalizuj(g[0]) === n;
      if (trafienie) {
        g[1].forEach(function (fr) { wariant.push(normalizuj(fr)); });
        wariant.push(normalizuj(g[0]));
      }
    });
    return wariant;
  }
  function pasujeDoZapytania(w, zapytanie, slownikUzytkownika) {
    var sl = String(zapytanie || '').trim().split(/\s+/).filter(Boolean);
    if (!sl.length) return true;
    var t = tekstWpisu(w);
    return sl.every(function (s) {
      return rozwinSlowo(s, slownikUzytkownika).some(function (v) { return v && t.indexOf(v) >= 0; });
    });
  }

  // ---------- pola, sortowanie, filtrowanie ----------
  var POLA = [
    { k: 'dataZakupu', n: 'Data zakupu', t: 'data' },
    { k: 'typZakupu', n: 'Typ zakupu', t: 'tekst' },
    { k: 'dataOdbioru', n: 'Data odbioru', t: 'data' },
    { k: 'produkt', n: 'Produkt', t: 'tekst' },
    { k: 'kategoria', n: 'Kategoria', t: 'tekst' },
    { k: 'sklep', n: 'Sklep', t: 'tekst' },
    { k: 'ktoKupil', n: 'Kto kupił', t: 'tekst' },
    { k: 'cena', n: 'Cena (PLN)', t: 'liczba' },
    { k: 'okresGwarancji', n: 'Okres gwarancji (mies.)', t: 'liczba' },
    { k: 'koniecGwarancji', n: 'Koniec gwarancji', t: 'data' },
    { k: 'przedluzona', n: 'Przedłużona gwarancja', t: 'takNie' },
    { k: 'przedluzonaKoniec', n: 'Koniec przedłużonej', t: 'data' },
    { k: 'przedluzonaDostawca', n: 'Dostawca przedłużonej', t: 'tekst' },
    { k: 'numerDokumentu', n: 'Numer dokumentu', t: 'tekst' },
    { k: 'numerSeryjny', n: 'Numer seryjny', t: 'tekst' },
    { k: 'slowaKluczowe', n: 'Słowa kluczowe', t: 'lista' },
    { k: 'notatka', n: 'Notatka', t: 'tekst' },
    { k: 'status', n: 'Status', t: 'tekst' },
    { k: 'autorZmiany', n: 'Autor zmiany', t: 'tekst' },
    { k: 'dataZmiany', n: 'Data zmiany', t: 'tekst' },
    { k: 'wersja', n: 'Wersja', t: 'liczba' }
  ];
  function polePoKluczu(k) { for (var i = 0; i < POLA.length; i++) if (POLA[i].k === k) return POLA[i]; return null; }
  function wartoscPola(w, k) {
    if (k === 'koniecGwarancji') return koniecGwarancji(w) || '';
    var v = w[k];
    if (Array.isArray(v)) return v.join(', ');
    return v == null ? '' : v;
  }
  function porownaj(a, b, typ) {
    var pa = a === '' || a == null, pb = b === '' || b == null;
    if (pa && pb) return 0; if (pa) return 1; if (pb) return -1; // puste na końcu
    if (typ === 'liczba') return Number(a) - Number(b);
    if (typ === 'takNie') return (a ? 1 : 0) - (b ? 1 : 0);
    return String(a).localeCompare(String(b), 'pl');
  }
  // Domyślnie: od najnowszego do najstarszego (data zakupu, potem data dodania).
  function sortuj(lista, pole, kierunek) {
    pole = pole || 'dataZakupu'; kierunek = kierunek || 'malejaco';
    var def = polePoKluczu(pole) || { t: 'tekst' };
    var mn = kierunek === 'malejaco' ? -1 : 1;
    return lista.slice().sort(function (a, b) {
      var va = wartoscPola(a, pole), vb = wartoscPola(b, pole);
      var pa = va === '' || va == null, pb = vb === '' || vb == null;
      var r;
      if (pa || pb) r = pa && pb ? 0 : (pa ? 1 : -1);
      else r = mn * porownaj(va, vb, def.t);
      if (r !== 0) return r;
      return String(b.utworzono || '').localeCompare(String(a.utworzono || ''));
    });
  }
  // Filtr: {pole, warunek: 'zawiera'|'rowne'|'od'|'do', wartosc}
  function spelniaFiltr(w, f) {
    if (!f || !f.pole) return true;
    var def = polePoKluczu(f.pole) || { t: 'tekst' };
    var v = wartoscPola(w, f.pole);
    var x = f.wartosc;
    if (def.t === 'takNie') {
      var chce = normalizuj(x) === 'tak' || x === true;
      return !!v === chce;
    }
    if (f.warunek === 'od' || f.warunek === 'do') {
      if (v === '' || v == null || x === '' || x == null) return false;
      var c = porownaj(v, x, def.t === 'liczba' ? 'liczba' : 'tekst');
      return f.warunek === 'od' ? c >= 0 : c <= 0;
    }
    if (f.warunek === 'rowne') {
      if (def.t === 'liczba') return Number(v) === Number(x);
      return normalizuj(v) === normalizuj(x);
    }
    return normalizuj(v).indexOf(normalizuj(x)) >= 0;
  }
  function filtruj(lista, filtry) {
    return lista.filter(function (w) { return (filtry || []).every(function (f) { return spelniaFiltr(w, f); }); });
  }

  // ---------- konflikty ----------
  var POLA_KONFLIKTU = ['dataZakupu', 'typZakupu', 'dataOdbioru', 'produkt', 'kategoria', 'sklep', 'ktoKupil',
    'cena', 'okresGwarancji', 'przedluzona', 'przedluzonaKoniec', 'przedluzonaDostawca', 'numerDokumentu',
    'numerSeryjny', 'slowaKluczowe', 'notatka', 'status', 'zarchiwizowany'];
  function rozneWartosci(a, b) {
    var na = Array.isArray(a) ? a.join('|') : (a == null ? '' : String(a));
    var nb = Array.isArray(b) ? b.join('|') : (b == null ? '' : String(b));
    return na !== nb;
  }
  function roznice(moj, serwer) {
    return POLA_KONFLIKTU.filter(function (k) { return rozneWartosci(moj[k], serwer[k]); });
  }
  function polaczZdjecia(a, b) {
    var wynik = [], ids = {};
    (a || []).concat(b || []).forEach(function (z) { if (z && !ids[z.id]) { ids[z.id] = true; wynik.push(z); } });
    return wynik;
  }

  // ---------- odczyt tekstu z rachunku ----------
  var SIECI = ['Media Expert', 'MediaMarkt', 'Media Markt', 'RTV Euro AGD', 'Euro RTV AGD', 'x-kom', 'Komputronik', 'Neonet', 'Morele',
    'Allegro', 'Amazon', 'Zalando', 'Biedronka', 'Lidl', 'Kaufland', 'Carrefour', 'Auchan', 'Castorama', 'Leroy Merlin',
    'OBI', 'IKEA', 'Decathlon', 'CCC', 'Deichmann', 'Empik', 'Rossmann', 'Hebe', 'Smyk', 'Pepco', 'Action', 'Jysk',
    'Black Red White', 'Agata', 'Apple', 'Samsung', 'Xiaomi', 'Orange', 'Play', 'Plus', 'T-Mobile', 'Reserved', 'Sinsay',
    'H&M', 'Zara', 'Intersport', 'Martes Sport', '4F', 'Eobuwie', 'Modivo', 'Answear', 'Bonprix', 'Ceneo', 'Merlin'];
  function liczbaZTekstu(s) {
    var v = String(s).replace(/\s/g, '').replace(',', '.');
    var n = parseFloat(v);
    return isNaN(n) ? null : Math.round(n * 100) / 100;
  }
  function znajdzDaty(tekst) {
    var wynik = [];
    var re = /(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})|(\d{1,2})[-.\/](\d{1,2})[-.\/](\d{4})/g, m;
    while ((m = re.exec(tekst))) {
      var d = m[1] ? m[1] + '-' + pad(+m[2]) + '-' + pad(+m[3]) : m[6] + '-' + pad(+m[5]) + '-' + pad(+m[4]);
      if (poprawnaData(d)) wynik.push({ data: d, poz: m.index });
    }
    return wynik;
  }
  function odczytajRachunek(tekst) {
    var t = String(tekst || '').replace(/\r/g, '');
    var linie = t.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    var w = {};
    var nt = normalizuj(t);

    // sklep
    for (var i = 0; i < SIECI.length; i++) {
      var re = new RegExp('(^|[^a-z0-9])' + normalizuj(SIECI[i]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])');
      if (re.test(nt)) { w.sklep = SIECI[i]; break; }
    }
    if (!w.sklep) {
      for (var j = 0; j < Math.min(linie.length, 4); j++) {
        var l = linie[j];
        if (/[a-ząćęłńóśźż]{3,}/i.test(l) && !/paragon|faktura|nip|ul\.|tel\.|\d{2}-\d{3}/i.test(l)) { w.sklep = l.replace(/\s{2,}/g, ' '); break; }
      }
    }

    // data: na fakturze najpierw "data sprzedaży"
    var daty = znajdzDaty(t);
    var mSprz = /data\s+(sprzeda[zż]y|dostawy|zakupu)[^\d]{0,20}/i.exec(t);
    if (mSprz) {
      var poz = mSprz.index + mSprz[0].length;
      var po = daty.filter(function (d) { return d.poz >= poz - 1 && d.poz <= poz + 3; });
      if (po.length) w.dataZakupu = po[0].data;
    }
    if (!w.dataZakupu && daty.length) w.dataZakupu = daty[0].data;

    // kwota
    var reSuma = /(suma\s*pln|suma\s*brutto|suma|razem\s*brutto|razem|do\s+zap[lł]aty|zap[lł]acono|warto[sś][cć]\s+brutto|kwota\s+brutto|og[oó][lł]em)[^\d\n]{0,25}(\d{1,3}(?:[ \u00a0]?\d{3})*[.,]\d{2})/gi;
    var mS, kwoty = [];
    while ((mS = reSuma.exec(t))) kwoty.push(liczbaZTekstu(mS[2]));
    if (kwoty.length) w.cena = Math.max.apply(null, kwoty);

    // numer dokumentu
    var mNr = /(?:faktura(?:\s+vat)?(?:\s+nr)?|nr\s+faktury|numer\s+faktury|paragon\s+fiskalny\s+nr|nr\s+paragonu|nr\s+dokumentu|nr\s+wydruku)[\s:.#]*(?:nr[\s:.]*)?([A-Z0-9][A-Z0-9\/\-.]{2,})/i.exec(t);
    if (mNr && /\d/.test(mNr[1])) w.numerDokumentu = mNr[1].replace(/\.$/, '');

    // numer seryjny
    var mSn = /(?:s\/n|sn|nr\s+seryjny|numer\s+seryjny|serial)[\s:.#]*([A-Z0-9][A-Z0-9\-]{4,})/i.exec(t);
    if (mSn) w.numerSeryjny = mSn[1];

    // produkt: pozycja z najwyższą ceną
    var najlepszy = null, najCena = -1;
    var start = 0, koniec = linie.length;
    linie.forEach(function (l, idx) {
      if (/paragon\s+fiskalny|nazwa\s+(towaru|produktu)|^lp\b/i.test(l) && start === 0) start = idx + 1;
      if (/sprzeda[zż]\s+opodatk|^suma|^razem|do\s+zap[lł]aty/i.test(l) && koniec === linie.length && idx > start) koniec = idx;
    });
    for (var k = start; k < koniec; k++) {
      var li = linie[k];
      var mp = /^(?:\d+[.)]?\s+)?([A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż][^\n]*?)\s+(?:\d+(?:[.,]\d+)?\s*(?:szt\.?|x|\*)\s*)?(?:x\s*)?(\d{1,3}(?:[ \u00a0]?\d{3})*[.,]\d{2})/.exec(li);
      if (!mp) continue;
      var nazwa = mp[1].replace(/\s+(szt\.?|x|\*)\s*\d+(?:[.,]\d+)?$/i, '').replace(/\s+\d+(?:[.,]\d+)?\s*(szt\.?|x|\*)$/i, '').replace(/\s+(szt\.?|x|\*)$/i, '').trim();
      if (nazwa.length < 3 || /^(suma|razem|nip|ptu|vat|rabat|got[oó]wka|karta|reszta|sprzeda)/i.test(nazwa)) continue;
      var c = liczbaZTekstu(mp[2]);
      if (c != null && c > najCena) { najCena = c; najlepszy = nazwa; }
    }
    if (najlepszy) w.produkt = najlepszy;

    // typ zakupu: tylko podpowiedź
    if (/nr\s+zam[oó]wienia|zam[oó]wienie\s+nr|numer\s+zam[oó]wienia|sklep\s+internetowy|allegro|amazon|zalando/i.test(t)) w.typZakupu = 'online';

    return w;
  }

  // ---------- eksport CSV ----------
  function doCSV(wpisy) {
    var kol = POLA.map(function (p) { return p.k; }).concat(['zarchiwizowany', 'id']);
    var naglowek = POLA.map(function (p) { return p.n; }).concat(['Zarchiwizowany', 'ID']);
    function esc(v) {
      if (v === true) v = 'tak'; else if (v === false) v = 'nie';
      v = v == null ? '' : String(v);
      return /[;"\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    }
    var wiersze = [naglowek.map(esc).join(';')];
    wpisy.forEach(function (w) {
      wiersze.push(kol.map(function (k) {
        var v = wartoscPola(w, k);
        if (k === 'cena' && v !== '') v = String(v).replace('.', ',');
        if (k === 'przedluzona' || k === 'zarchiwizowany') v = !!w[k];
        return esc(v);
      }).join(';'));
    });
    return '\uFEFF' + wiersze.join('\r\n');
  }

  // Podpis danych, od których zależą przypomnienia (żeby nie wysyłać zaproszeń przy każdej edycji).
  function podpisPrzypomnien(w, dni) {
    return [koniecGwarancji(w), w.ktoKupil, w.produkt, w.status, !!w.zarchiwizowany, (dni || []).join(',')].join('|');
  }
  function czyTworzycPrzypomnienia(w) {
    return !w.usuniety && !w.zarchiwizowany && w.status !== 'do archiwizacji' && w.status !== 'po gwarancji';
  }

  return {
    STATUSY: STATUSY, KATEGORIE: KATEGORIE, POLA: POLA, SLOWNIK: SLOWNIK,
    DOMYSLNE_PRZYPOMNIENIA: DOMYSLNE_PRZYPOMNIENIA, DOMYSLNY_OKRES: DOMYSLNY_OKRES,
    normalizuj: normalizuj, poprawnaData: poprawnaData, dodajMiesiace: dodajMiesiace, dodajDni: dodajDni,
    roznicaDni: roznicaDni, dzisiaj: dzisiaj, dataStartuGwarancji: dataStartuGwarancji,
    koniecGwarancji: koniecGwarancji, datyPrzypomnien: datyPrzypomnien, doDecyzji: doDecyzji,
    zaproponujKategorie: zaproponujKategorie, generujSlowaKluczowe: generujSlowaKluczowe,
    pasujeDoZapytania: pasujeDoZapytania, sortuj: sortuj, filtruj: filtruj, polePoKluczu: polePoKluczu,
    wartoscPola: wartoscPola, roznice: roznice, polaczZdjecia: polaczZdjecia, POLA_KONFLIKTU: POLA_KONFLIKTU,
    odczytajRachunek: odczytajRachunek, doCSV: doCSV, podpisPrzypomnien: podpisPrzypomnien,
    czyTworzycPrzypomnienia: czyTworzycPrzypomnienia, wczytajSlownikUzytkownika: wczytajSlownikUzytkownika
  };
});
