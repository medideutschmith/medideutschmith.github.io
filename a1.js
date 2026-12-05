/* Almanca A1 kursu: player + lesson list.
   Lessons come from videos.json (titles "Almanca A1 | Ders N – Türkçe (Deutsch)"),
   so a new upload shows up here by itself after the daily update.
   Mount: <div data-a1></div>. On a1.html, #ders-3 opens lesson 3. */
(function () {
  var FALLBACK = [
    ["txPtT-Nd8Z0", 1, "Alman Alfabesi ve Telaffuz Kuralları", "Das Alphabet"],
    ["v6t_SwRQMDM", 2, "Selamlaşma ve Vedalaşma", "Begrüßung und Abschied"],
    ["O1TRV1Cvh3Q", 3, "Kendini Tanıtma", "Sich vorstellen"],
    ["hJPU2N05PPo", 4, "Şahıs Zamirleri ve sein Fiili", "Personalpronomen"],
    ["vlEyNY1Hqvg", 5, "Fiil Çekimi: Şimdiki/Geniş Zaman", "Präsens"],
    ["0prd-DfmXFU", 6, "Cümle Kurma ve Soru Kelimeleri", "Satzbau & W-Fragen"],
    ["5fSA-B4S5cY", 7, "Almanca Sayılar 0'dan 1 Milyona", "Die Zahlen"],
    ["-EPawvmljA4", 8, "Sıra Sayıları, Aylar ve Tarih Söyleme", "Ordinalzahlen"],
    ["M5GAynVQtdc", 9, "İsimler ve Artikeller: der, die, das", "Nomen & Artikel"],
    ["7-V-9PKqXPs", 10, "Çoğul İsimler: 5 Çoğul Grubu ve İpuçları", "Der Plural"]
  ].map(function (a) { return { id: a[0], n: a[1], tr: a[2], de: a[3] }; });

  var RE = /Almanca\s+A1\s*\|\s*Ders\s*(\d+)\s*[–—-]\s*(.+)$/i;
  function parse(v) {
    var m = (v.title || "").match(RE); if (!m) return null;
    var rest = m[2].trim(), de = "", p = rest.match(/^(.*)\(([^)]+)\)\s*$/);
    if (p) { rest = p[1].trim(); de = p[2].trim(); }
    return { id: v.id, n: +m[1], tr: rest, de: de };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function thumb(id, q) { return "https://i.ytimg.com/vi/" + id + "/" + (q || "hqdefault") + ".jpg"; }

  function mount(root, lessons) {
    var cur = 0;
    var start = (location.hash.match(/^#ders-(\d+)$/) || [])[1];
    if (start) lessons.forEach(function (l, i) { if (l.n === +start) cur = i; });

    root.innerHTML =
      '<div class="a1">' +
        '<div class="a1__stage">' +
          '<div class="a1__player"></div>' +
          '<div class="a1__now"></div>' +
        '</div>' +
        '<ol class="a1__list" aria-label="A1 dersleri">' +
          lessons.map(function (l, i) {
            return '<li><button type="button" class="a1__item" data-i="' + i + '">' +
              '<span class="a1__num">' + pad(l.n) + '</span>' +
              '<span class="a1__thumb"><img src="' + thumb(l.id, "mqdefault") + '" alt="" loading="lazy" width="320" height="180"></span>' +
              '<span class="a1__txt"><b>' + esc(l.tr) + '</b>' + (l.de ? '<small lang="de">' + esc(l.de) + '</small>' : "") + '</span>' +
            '</button></li>';
          }).join("") +
        '</ol>' +
      '</div>';

    var player = root.querySelector(".a1__player"), now = root.querySelector(".a1__now");
    function show(i, play) {
      cur = i; var l = lessons[i];
      root.querySelectorAll(".a1__item").forEach(function (b, j) { b.classList.toggle("is-on", j === i); if (j === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      if (play) {
        player.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + l.id + '?autoplay=1&rel=0&modestbranding=1" title="A1 Ders ' + l.n + ': ' + esc(l.tr) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
        if (window.gtag) window.gtag("event", "a1_play", { lesson: l.n });
      } else {
        player.innerHTML = '<button type="button" class="a1__facade" aria-label="Ders ' + l.n + ' videosunu oynat: ' + esc(l.tr) + '">' +
          '<img src="' + thumb(l.id, "maxresdefault") + '" onerror="this.onerror=null;this.src=\'' + thumb(l.id) + '\'" alt="" width="1280" height="720">' +
          '<span class="a1__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span></button>';
        player.querySelector(".a1__facade").addEventListener("click", function () { show(cur, true); });
      }
      now.innerHTML = '<div><span class="a1__tag">A1 · Ders ' + l.n + ' / ' + lessons.length + '</span><h3>' + esc(l.tr) + '</h3>' + (l.de ? '<p lang="de">' + esc(l.de) + '</p>' : "") + '</div>' +
        '<div class="a1__links">' +
          (i > 0 ? '<button type="button" class="btn btn--secondary btn--sm" data-step="-1">← Önceki</button>' : "") +
          (i < lessons.length - 1 ? '<button type="button" class="btn btn--secondary btn--sm" data-step="1">Sonraki ders →</button>' : "") +
          '<a class="btn btn--secondary btn--sm" href="https://www.youtube.com/watch?v=' + l.id + '" target="_blank" rel="noopener">YouTube\'da aç</a>' +
        '</div>';
      now.querySelectorAll("[data-step]").forEach(function (b) {
        b.addEventListener("click", function () { show(cur + +b.getAttribute("data-step"), true); });
      });
    }
    root.querySelectorAll(".a1__item").forEach(function (b) {
      b.addEventListener("click", function () {
        show(+b.getAttribute("data-i"), true);
        var r = player.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) player.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    show(cur, false);
  }

  function run(lessons) {
    document.querySelectorAll("[data-a1]").forEach(function (el) { mount(el, lessons); });
    document.querySelectorAll("[data-a1-count]").forEach(function (el) { el.textContent = lessons.length; });
  }

  fetch("videos.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) {
    var seen = {}, list = (d.videos || []).map(parse).filter(function (l) {
      if (!l || seen[l.n]) return false; seen[l.n] = 1; return true;
    });
    FALLBACK.forEach(function (f) { if (!seen[f.n]) list.push(f); });
    list.sort(function (a, b) { return a.n - b.n; });
    run(list);
  }).catch(function () { run(FALLBACK); });
})();
