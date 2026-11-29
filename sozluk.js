/* Sözlük: 4000+ words in six lists (A1, A2, B1, B2, Medizin, Pflege), grouped by topic, each read aloud by ElevenLabs.
   Data: kelimeler/index.json, kelimeler/<list>.json { topics: [{ t, w: [[Almanca, Türkçe]] }] }
   Audio: kelimeler/ses-<list>.json { w: { Almanca: [group, start, end] } } and audio/kelime/<list>-<group>.mp3
   Built by scripts/kelime-build.mjs and scripts/kelime-audio.mjs. Route: #sozluk, #sozluk/<list> */
(function () {
  var view = document.querySelector('[data-view="sozluk"]');
  if (!view) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (s) { return s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss"); };
  var INDEX = null, LISTS = {}, SES = {}, cat = null, q = "", built = false;
  var get = function (u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); };
  try { cat = localStorage.getItem("mdm-sz-cat"); } catch (e) {}

  /* ---- audio: one mp3 per group of 50 words; play only this word's slice ---- */
  var audio = new Audio(), timer = null, onBtn = null, groupStarts = {};
  audio.preload = "auto";
  function stopWord() {
    audio.pause(); clearInterval(timer); timer = null;
    if (onBtn) { onBtn.classList.remove("is-playing"); onBtn = null; }
  }
  function sliceEnd(list, w) {
    var s = SES[list].w[w], key = list + "-" + s[0];
    if (!groupStarts[key]) {
      groupStarts[key] = Object.keys(SES[list].w).map(function (k) { return SES[list].w[k]; })
        .filter(function (x) { return x[0] === s[0]; }).map(function (x) { return x[1]; }).sort(function (a, b) { return a - b; });
    }
    var starts = groupStarts[key], next = null;
    for (var i = 0; i < starts.length; i++) if (starts[i] > s[1] + 0.01) { next = starts[i]; break; }
    var end = s[2] + 0.45;
    if (next !== null) end = Math.min(end, next - 0.05);
    return Math.max(end, s[2] + 0.12);
  }
  function playWord(btn) {
    var list = btn.dataset.l, w = btn.dataset.w;
    if (onBtn === btn) { stopWord(); return; }
    stopWord();
    var s = SES[list] && SES[list].w[w];
    if (!s) return;
    var key = list + "-" + s[0], end = sliceEnd(list, w);
    onBtn = btn; btn.classList.add("is-playing");
    function go() {
      audio.currentTime = Math.max(0, s[1] - 0.04);
      audio.play().catch(function () { stopWord(); });
      timer = setInterval(function () { if (audio.currentTime >= end || audio.ended) stopWord(); }, 15);
    }
    /* the group is fetched whole, so seeking works on any server */
    blob(key).then(function (url) {
      if (onBtn !== btn) return;
      if (audio.src !== url) {
        audio.src = url;
        audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); if (onBtn === btn) go(); });
        audio.load();
      } else go();
    }).catch(stopWord);
  }
  var BLOBS = {};
  function blob(key) {
    return BLOBS[key] || (BLOBS[key] = fetch("audio/kelime/" + key + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return URL.createObjectURL(b); }, function (e) { delete BLOBS[key]; throw e; }));
  }

  /* ---- data ---- */
  function loadList(id) {
    if (LISTS[id]) return Promise.resolve();
    return Promise.all([get("kelimeler/" + id + ".json"), get("kelimeler/ses-" + id + ".json").catch(function () { return { w: {} }; })])
      .then(function (r) { LISTS[id] = r[0]; SES[id] = r[1]; });
  }
  function loadAll() { return Promise.all(INDEX.cats.map(function (c) { return loadList(c.id); })); }

  /* ---- view ---- */
  var ART = /^(der|die|das) /;
  function wordHtml(list, w) {
    var de = w[0], m = de.match(ART), has = SES[list] && SES[list].w[de];
    var word = m ? '<span class="art art--' + m[1] + '">' + m[1] + "</span> " + esc(de.slice(m[0].length)) : esc(de);
    return '<li class="sz-row"><button class="sz-play" type="button" data-l="' + list + '" data-w="' + esc(de) + '"' + (has ? "" : " disabled") + ' aria-label="' + esc(de) + ' dinle"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="i-play" d="M7 5l8 5-8 5z"/><path class="i-wave" d="M4 8v4M8 6v8M12 4v12M16 7v6"/></svg></button>' +
      '<span class="sz-de" lang="de">' + word + '</span><span class="sz-tr">' + esc(w[1]) + "</span></li>";
  }
  function shell() {
    view.innerHTML =
      '<div class="filter-row sz-filter"><div class="chips" id="sz-cats" role="group" aria-label="Seviye ve alan"></div>' +
      '<input class="search" id="sz-q" type="search" placeholder="Almanca veya Türkçe ara" aria-label="Sözlükte ara" autocomplete="off"></div>' +
      '<p class="count" id="sz-count"></p><div id="sz-body"></div>';
    var box = view.querySelector("#sz-cats");
    box.innerHTML = INDEX.cats.map(function (c) {
      return '<button class="chip" type="button" data-k="' + c.id + '" aria-pressed="' + (c.id === cat) + '">' + esc(c.name) + "<small>" + c.n + " kelime</small></button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      location.hash = "sozluk/" + b.dataset.k;
    });
    var qi = view.querySelector("#sz-q"), t = null;
    qi.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { q = qi.value.trim(); draw(); }, 150); });
    view.addEventListener("click", function (e) { var b = e.target.closest(".sz-play"); if (b) playWord(b); });
    built = true;
  }
  function draw() {
    stopWord();
    view.querySelectorAll("#sz-cats .chip").forEach(function (b) { b.setAttribute("aria-pressed", String(!q && b.dataset.k === cat)); });
    var body = view.querySelector("#sz-body"), count = view.querySelector("#sz-count");
    if (q) {
      loadAll().then(function () {
        var nq = norm(q), hits = [];
        INDEX.cats.forEach(function (c) {
          LISTS[c.id].topics.forEach(function (tp) {
            tp.w.forEach(function (w) { if (norm(w[0] + " " + w[1]).indexOf(nq) > -1) hits.push([c, w]); });
          });
        });
        count.textContent = hits.length + " sonuç · bütün listelerde";
        body.innerHTML = hits.length ? '<ul class="sz-list">' + hits.slice(0, 300).map(function (h) {
          return wordHtml(h[0].id, h[1]).replace('<span class="sz-tr">', '<span class="sz-tr"><small class="sz-lvl">' + esc(h[0].name) + "</small>");
        }).join("") + "</ul>" + (hits.length > 300 ? '<p class="count">İlk 300 sonuç gösteriliyor. Aramayı daralt.</p>' : "")
          : '<p class="empty">Bu aramayla eşleşen kelime yok.</p>';
      });
      return;
    }
    var c = INDEX.cats.filter(function (x) { return x.id === cat; })[0];
    body.innerHTML = '<p class="count">Yükleniyor…</p>';
    loadList(cat).then(function () {
      if (cat !== c.id || q) return;
      var L = LISTS[cat];
      count.textContent = c.name + " · " + c.tr + " · " + c.n + " kelime · " + L.topics.length + " konu";
      body.innerHTML = '<nav class="sz-topics" aria-label="Konular">' + L.topics.map(function (tp, i) {
        return '<a href="#sozluk/' + cat + '" data-to="sz-t' + i + '">' + esc(tp.t) + " <small>" + tp.w.length + "</small></a>";
      }).join("") + "</nav>" +
        L.topics.map(function (tp, i) {
          return '<section class="sz-topic" id="sz-t' + i + '"><h3>' + esc(tp.t) + " <small>" + tp.w.length + " kelime</small></h3><ul class=\"sz-list\">" +
            tp.w.map(function (w) { return wordHtml(cat, w); }).join("") + "</ul></section>";
        }).join("");
      body.querySelectorAll(".sz-topics a").forEach(function (a) {
        a.addEventListener("click", function (e) { e.preventDefault(); var t = document.getElementById(a.dataset.to); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); });
      });
    }).catch(function () { body.innerHTML = '<p class="empty">Sözlük yüklenemedi. Sayfayı yenile.</p>'; });
  }
  function render() {
    var h = (location.hash || "").replace("#", "").split("/");
    if (h[0] !== "sozluk") { stopWord(); return; }
    (INDEX ? Promise.resolve() : get("kelimeler/index.json").then(function (j) { INDEX = j; })).then(function () {
      var ids = INDEX.cats.map(function (c) { return c.id; });
      cat = ids.indexOf(h[1]) > -1 ? h[1] : ids.indexOf(cat) > -1 ? cat : "a1";
      try { localStorage.setItem("mdm-sz-cat", cat); } catch (e) {}
      if (!built) shell();
      if (h[1]) { q = ""; view.querySelector("#sz-q").value = ""; }
      draw();
    }).catch(function () { view.innerHTML = '<p class="empty">Sözlük yüklenemedi. Sayfayı yenile.</p>'; });
  }
  window.addEventListener("hashchange", render);
  render();
})();
