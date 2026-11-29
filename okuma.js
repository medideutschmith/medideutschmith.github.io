/* Okuma: reading stories with tap-to-translate words, read-aloud audio with word highlighting, and a quiz.
   Data: hikayeler/stories.json, hikayeler/sozluk.json; audio: audio/hikaye/<id>.mp3 + <id>.json (word timings).
   Routes: #okuma (list) and #okuma/<id> (one story). New stories come from scripts/hikaye-admin.mjs. */
(function () {
  var view = document.querySelector('[data-view="okuma"]');
  if (!view) return;
  var WORD = /[A-Za-zÄÖÜäöüß]+/g; /* same as scripts/hikaye-lib.mjs */
  var LV = ["A1", "A2", "B1", "B2"];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("mdm-ok-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("mdm-ok-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var data = null, soz = {}, loading = null, lvl = store.get("lvl", "hepsi");
  var audio = null, timings = null, raf = 0, lit = null;

  function load() {
    if (loading) return loading;
    loading = Promise.all([
      fetch("hikayeler/stories.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
      fetch("hikayeler/sozluk.json", { cache: "no-cache" }).then(function (r) { return r.json(); })
    ]).then(function (r) { data = r[0].stories || []; soz = r[1] || {}; }).catch(function () {
      loading = null; view.innerHTML = '<p class="ok-empty">Hikayeler yüklenemedi. Sayfayı yenile.</p>';
    });
    return loading;
  }
  var mean = function (w) { return soz[w] || soz[w.toLowerCase()] || null; };

  /* words become buttons; i = running index for audio timings (story text only) */
  function wordify(text, counter) {
    var out = "", last = 0, m, re = new RegExp(WORD.source, "g");
    while ((m = re.exec(text))) {
      out += esc(text.slice(last, m.index));
      var has = !!mean(m[0]);
      if (counter) out += '<span class="w" role="button" tabindex="0" data-i="' + (counter.n++) + '">' + esc(m[0]) + "</span>";
      else out += has ? '<span class="w" role="button" tabindex="0">' + esc(m[0]) + "</span>" : esc(m[0]);
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }

  /* ---------- list ---------- */
  function list() {
    var done = store.get("done", {});
    var levels = [["hepsi", "Hepsi", data.length]].concat(LV.map(function (l) { return [l, l, data.filter(function (s) { return s.level === l; }).length]; }).filter(function (x) { return x[2]; }));
    var shown = data.filter(function (s) { return lvl === "hepsi" || s.level === lvl; });
    view.innerHTML =
      '<div class="filter-row"><div class="chips levels" role="group" aria-label="Seviye">' +
      levels.map(function (l) { return '<button class="chip" type="button" data-k="' + l[0] + '" aria-pressed="' + (l[0] === lvl) + '">' + l[1] + " <small>" + l[2] + " hikaye</small></button>"; }).join("") +
      '</div></div><div class="ok-grid">' +
      shown.map(function (s) {
        var d = done[s.id];
        return '<a class="ok-card" href="#okuma/' + esc(s.id) + '">' + (s.img ? '<img src="' + esc(s.img) + '" alt="" loading="lazy" width="621" height="411">' : "") + '<div class="ok-card__body"><div class="meta"><span class="tag">' + esc(s.level) + "</span>" + (d ? '<span class="ok-done">✓ ' + d + "</span>" : "") + "</div><h3 lang=\"de\">" + esc(s.title) + '</h3><p>' + (s.questions || []).length + " soru · sesli okuma</p></div></a>";
      }).join("") + "</div>";
    $$(".chip", view).forEach(function (b) { b.onclick = function () { lvl = b.dataset.k; store.set("lvl", lvl); list(); }; });
  }

  /* ---------- reader ---------- */
  function reader(s) {
    var idx = data.indexOf(s), prev = data[idx - 1], next = data[idx + 1];
    var counter = { n: 0 };
    var qs = s.questions || [];
    view.innerHTML =
      '<a class="ok-back" href="#okuma">← Bütün hikayeler</a>' +
      '<article class="ok-story"><header class="ok-head"><div class="meta"><span class="tag">' + esc(s.level) + "</span>" + (s.book ? '<span lang="de">' + esc(s.book) + "</span>" : "") + '</div><h2 lang="de">' + esc(s.title) + "</h2></header>" +
      '<div class="ok-layout"><div class="ok-main">' +
      '<div class="ok-player" id="ok-player" hidden><button class="ok-play" type="button" id="ok-play" aria-label="Dinle"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="i-play" d="M6 4l10 6-10 6z"/><path class="i-pause" d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z"/></svg></button>' +
      '<div class="ok-bar"><input type="range" id="ok-seek" min="0" max="1000" value="0" aria-label="Ses konumu"><span class="ok-time" id="ok-time">0:00</span></div>' +
      '<button class="chip ok-speed" type="button" id="ok-speed" aria-label="Okuma hızı">1×</button></div>' +
      '<p class="ok-hint">Bir kelimeye dokun, Türkçesini gör.' + "</p>" +
      '<div class="ok-text" lang="de" id="ok-text">' + s.text.map(function (p) { return "<p>" + wordify(p, counter) + "</p>"; }).join("") + "</div>" +
      "</div>" +
      '<aside class="ok-side">' + (s.img ? '<img class="ok-img" src="' + esc(s.img) + '" alt="" width="621" height="411">' : "") +
      ((s.vocab || []).length ? '<div class="ok-vocab"><h3>Önemli kelimeler</h3><dl>' + s.vocab.map(function (v) { return '<div><dt lang="de">' + esc(v[0]) + "</dt><dd>" + esc(v[2] || "") + '<small lang="de">' + esc(v[1] || "") + "</small></dd></div>"; }).join("") + "</dl></div>" : "") +
      "</aside></div></article>" +
      (qs.length ? '<section class="ok-quiz" aria-labelledby="ok-qh"><div class="ok-quiz__head"><h2 id="ok-qh">Sorular</h2><p class="score" id="ok-score"></p></div><ol class="ok-qs">' + qs.map(qHtml).join("") + "</ol></section>" : "") +
      '<nav class="ok-pager" aria-label="Diğer hikayeler">' +
      (prev ? '<a href="#okuma/' + esc(prev.id) + '"><small>Önceki</small><span lang="de">' + esc(prev.title) + "</span></a>" : "<span></span>") +
      (next ? '<a class="ok-next" href="#okuma/' + esc(next.id) + '"><small>Sonraki</small><span lang="de">' + esc(next.title) + "</span></a>" : "") + "</nav>";
    bindQuiz(s);
    setupAudio(s, counter.n);
    if (window.gtag) window.gtag("event", "hikaye_ac", { hikaye: s.id });
  }

  var HINT = { mc: "Doğru cevabı seç.", tf: "Doğru mu, yanlış mı?", order: "Olayları 1'den 3'e kadar sırala.", open: "Kendi cümlenle cevap ver." };
  function qHtml(q, i) {
    var h = '<li class="ok-q" data-q="' + i + '"><p class="ok-q__text" lang="de">' + wordify(q.q) + '</p><p class="ok-q__hint">' + HINT[q.t] + "</p>";
    if (q.t === "mc") h += '<div class="opts">' + q.o.map(function (o, k) { return '<button class="opt" type="button" lang="de" data-o="' + k + '">' + "ABCDE"[k] + " · " + esc(o) + "</button>"; }).join("") + "</div>";
    if (q.t === "tf") h += '<div class="opts opts--tf"><button class="opt" type="button" data-o="1">Richtig · Doğru</button><button class="opt" type="button" data-o="0">Falsch · Yanlış</button></div>';
    if (q.t === "order") h += '<div class="ok-order">' + q.o.map(function (o, k) {
      return '<label><select data-k="' + k + '" aria-label="Sıra"><option value="">–</option>' + q.o.map(function (_, n) { return "<option>" + (n + 1) + "</option>"; }).join("") + '</select><span lang="de">' + esc(o) + "</span></label>";
    }).join("") + '<button class="btn btn--secondary ok-check" type="button">Kontrol et</button></div>';
    if (q.t === "open") h += '<div class="ok-open"><textarea rows="2" lang="de" placeholder="Cevabını Almanca yaz…" aria-label="Cevabın"></textarea><button class="btn btn--secondary ok-check" type="button">Cevabı göster</button></div>';
    return h + '<div class="ok-fb" aria-live="polite"></div></li>';
  }

  function bindQuiz(s) {
    var qs = s.questions || [], res = {};
    var auto = qs.filter(function (q) { return q.t !== "open"; }).length;
    function score() {
      var n = Object.keys(res).length, ok = Object.keys(res).filter(function (k) { return res[k]; }).length;
      var el = $("#ok-score"); if (!el) return;
      el.textContent = n ? "Puan: " + ok + " / " + auto : "";
      if (n === auto) { var d = store.get("done", {}); d[s.id] = ok + "/" + auto; store.set("done", d); }
    }
    $$(".ok-q", view).forEach(function (li) {
      var q = qs[+li.dataset.q], fb = $(".ok-fb", li);
      if (q.t === "mc" || q.t === "tf") {
        var right = q.t === "mc" ? q.a : (q.a ? 1 : 0);
        $$(".opt", li).forEach(function (b) {
          b.onclick = function () {
            var pick = +b.dataset.o;
            $$(".opt", li).forEach(function (x) { x.disabled = true; if (+x.dataset.o === right) x.classList.add("is-right"); });
            if (pick !== right) b.classList.add("is-wrong");
            res[li.dataset.q] = pick === right;
            fb.innerHTML = '<p class="why' + (pick === right ? "" : " no") + '"><b>' + (pick === right ? "Doğru!" : "Yanlış.") + "</b>" + (q.why ? ' <span lang="de">' + esc(q.why) + "</span>" : "") + "</p>";
            score();
          };
        });
      }
      if (q.t === "order") $(".ok-check", li).onclick = function () {
        var sel = $$("select", li), got = sel.map(function (x) { return +x.value || 0; });
        if (got.indexOf(0) > -1) { fb.innerHTML = '<p class="why no"><b>Her olaya bir numara ver.</b></p>'; return; }
        var ok = got.every(function (v, k) { return v === q.a[k]; });
        sel.forEach(function (x, k) { x.disabled = true; x.parentNode.classList.add(+x.value === q.a[k] ? "is-right" : "is-wrong"); });
        this.disabled = true;
        res[li.dataset.q] = ok;
        fb.innerHTML = '<p class="why' + (ok ? "" : " no") + '"><b>' + (ok ? "Doğru sıra!" : "Doğru sıra:") + "</b> " + (ok ? "" : q.o.map(function (o, k) { return q.a[k] + ". " + esc(o); }).sort().join(" → ")) + "</p>";
        score();
      };
      if (q.t === "open") $(".ok-check", li).onclick = function () {
        this.disabled = true;
        fb.innerHTML = '<p class="why"><b>Örnek cevap:</b> <span lang="de">' + esc(q.a) + '</span><br><small>Başka uygun cevaplar da doğru olabilir.</small></p>';
      };
    });
  }

  /* ---------- audio with word highlighting ---------- */
  function stopAudio() {
    if (audio) { audio.pause(); audio = null; }
    cancelAnimationFrame(raf); timings = null; lit = null;
  }
  function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  function setupAudio(s, nWords) {
    stopAudio();
    var src = "audio/hikaye/" + s.id;
    fetch(src + ".json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      if ($("#ok-text") === null) return;
      timings = j.words && j.words.length === nWords ? j.words : null;
      var a = audio = new Audio(src + ".mp3?v=" + (j.v || ""));
      a.preload = "metadata";
      var player = $("#ok-player"), play = $("#ok-play"), seek = $("#ok-seek"), time = $("#ok-time"), speed = $("#ok-speed");
      player.hidden = false;
      var rate = store.get("rate", 1); a.playbackRate = rate; speed.textContent = (rate === 1 ? "1" : "0,8") + "×";
      speed.onclick = function () { rate = rate === 1 ? 0.8 : 1; a.playbackRate = rate; store.set("rate", rate); speed.textContent = (rate === 1 ? "1" : "0,8") + "×"; };
      play.onclick = function () { if (a.paused) a.play().catch(function () {}); else a.pause(); };
      a.onplay = function () { player.classList.add("is-playing"); play.setAttribute("aria-label", "Durdur"); tick(); };
      a.onpause = function () { player.classList.remove("is-playing"); play.setAttribute("aria-label", "Dinle"); cancelAnimationFrame(raf); };
      a.onended = function () { a.currentTime = 0; light(-1); };
      a.onloadedmetadata = function () { time.textContent = fmt(a.duration); };
      seek.oninput = function () { if (a.duration) a.currentTime = a.duration * seek.value / 1000; tick(true); };
      function tick(once) {
        if (audio !== a) return;
        var t = a.currentTime;
        if (a.duration) { seek.value = Math.round(t / a.duration * 1000); time.textContent = fmt(t) + " / " + fmt(a.duration); }
        if (timings) light(find(t));
        if (!once && !a.paused) raf = requestAnimationFrame(function () { tick(); });
      }
    }).catch(function () {});
  }
  function find(t) {
    var lo = 0, hi = timings.length - 1, ans = -1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (timings[mid][0] <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
    return ans > -1 && t <= timings[ans][1] + 0.35 ? ans : -1;
  }
  function light(i) {
    if (lit && +lit.dataset.i === i) return;
    if (lit) lit.classList.remove("is-on");
    lit = i > -1 ? $('#ok-text [data-i="' + i + '"]') : null;
    if (lit) lit.classList.add("is-on");
  }

  /* ---------- word popup ---------- */
  var pop = document.createElement("div");
  pop.className = "ok-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-live", "polite"); pop.hidden = true;
  document.body.appendChild(pop);
  var popFor = null;
  function show(el) {
    var w = el.textContent, m = mean(w);
    if (popFor) popFor.classList.remove("is-sel");
    popFor = el; el.classList.add("is-sel");
    pop.innerHTML = '<p class="ok-pop__w" lang="de">' + esc(w) + "</p>" +
      (m ? (m[0] && m[0].toLowerCase() !== w.toLowerCase() ? '<p class="ok-pop__base" lang="de">' + esc(m[0]) + "</p>" : "") + '<p class="ok-pop__tr">' + esc(m[1]) + "</p>"
         : '<p class="ok-pop__tr">Bu kelimenin anlamı henüz eklenmedi.</p>');
    pop.hidden = false;
    var r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - pw / 2), document.documentElement.clientWidth - pw - 8);
    var below = r.bottom + 10 + ph < window.innerHeight;
    pop.style.left = x + window.scrollX + "px";
    pop.style.top = (below ? r.bottom + 10 : r.top - ph - 10) + window.scrollY + "px";
    pop.classList.toggle("is-up", !below);
  }
  function hide() { pop.hidden = true; if (popFor) popFor.classList.remove("is-sel"); popFor = null; }
  document.addEventListener("click", function (e) {
    var w = e.target.closest && e.target.closest('[data-view="okuma"] .w');
    if (w) { if (popFor === w) hide(); else show(w); return; }
    if (!pop.contains(e.target)) hide();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hide();
    var w = e.target.closest && e.target.closest('[data-view="okuma"] .w');
    if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(w); }
  });
  window.addEventListener("resize", hide);

  /* ---------- routing ---------- */
  function render() {
    hide();
    var h = location.hash.replace("#", "");
    if (h.split("/")[0] !== "okuma") { stopAudio(); return; }
    load().then(function () {
      if (!data) return;
      var id = h.split("/")[1];
      var s = id && data.filter(function (x) { return x.id === id; })[0];
      if (s) reader(s); else { stopAudio(); list(); }
      if (id) window.scrollTo(0, 0);
    });
  }
  window.addEventListener("hashchange", render);
  render();
})();
