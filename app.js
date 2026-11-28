/* Medideutschmit çalışma alanı: views, exam practice, dictionaries, posts, daily idiom, videos, quiz. Data: data.js */
(function () {
  var M = window.MDM;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (s) { return s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss"); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("mdm-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("mdm-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chips(box, items, cur, onPick) {
    box.innerHTML = items.map(function (it) {
      return '<button class="chip" type="button" data-k="' + it[0] + '" aria-pressed="' + (it[0] === cur) + '">' + esc(it[1]) + (it[2] ? "<small>" + esc(it[2]) + "</small>" : "") + "</button>";
    }).join("");
    $$(".chip", box).forEach(function (b) { b.onclick = function () { $$(".chip", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); onPick(b.dataset.k); }; });
  }

  /* ---- speech: the browser's German voice ---- */
  var synth = window.speechSynthesis, deVoice = null;
  function pickVoice() {
    if (!synth) return;
    var v = synth.getVoices().filter(function (x) { return /^de(-|_)/i.test(x.lang); });
    deVoice = v.filter(function (x) { return /de-DE/i.test(x.lang); })[0] || v[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  function say(text, rate) {
    if (!synth) { alert("Tarayıcın sesli okumayı desteklemiyor. Metni göster düğmesini kullan."); return; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/ – /g, ". "));
    u.lang = "de-DE"; u.rate = rate || 0.92; if (deVoice) u.voice = deVoice;
    synth.speak(u);
  }
  function stop() { if (synth) synth.cancel(); }

  /* ================= SINAV ================= */
  var SK = { lesen: ["Okuma", "Lesen"], hoeren: ["Dinleme", "Hören"], schreiben: ["Yazma", "Schreiben"], sprechen: ["Konuşma", "Sprechen"] };
  var lvl = store.get("lvl", "A1"), skill = "hepsi", openEx = null;
  function exList() { return M.EXAM.filter(function (e) { return e.lvl === lvl && (skill === "hepsi" || e.skill === skill); }); }
  function renderExamChips() {
    chips($("#lvl-chips"), ["A1", "A2", "B1", "B2"].map(function (l) {
      return [l, l, M.EXAM.filter(function (e) { return e.lvl === l; }).length + " alıştırma"];
    }), lvl, function (k) { lvl = k; store.set("lvl", k); openEx = null; renderExam(); renderOfficial(); });
    chips($("#skill-chips"), [["hepsi", "Hepsi"]].concat(Object.keys(SK).map(function (k) { return [k, SK[k][0], SK[k][1]]; })), skill,
      function (k) { skill = k; openEx = null; renderExam(); });
  }
  function renderExam() {
    var list = exList();
    $("#ex-count").textContent = lvl + " · " + list.length + " alıştırma" + (skill === "hepsi" ? "" : " · " + SK[skill][0]);
    $("#ex-grid").innerHTML = list.map(function (e) {
      var i = M.EXAM.indexOf(e);
      return '<button class="ex-card" type="button" data-ex="' + i + '" aria-current="' + (openEx === i) + '">' +
        '<span class="meta"><span class="tag">' + SK[e.skill][1] + '</span><span class="tag tag--navy">' + esc(e.topic) + "</span><span>" + e.min + " dk</span></span>" +
        "<h3>" + esc(e.title) + "</h3></button>";
    }).join("");
    $$("#ex-grid .ex-card").forEach(function (b) { b.onclick = function () { openExercise(+b.dataset.ex, true); }; });
    if (openEx === null) $("#ex-panel").innerHTML = "";
  }
  function qBlock(e) {
    return '<div class="q-list">' + e.q.map(function (q, qi) {
      return '<div class="q-item" data-q="' + qi + '"><p lang="de">' + esc(q[0]) + '</p><div class="opts">' +
        q[1].map(function (o, oi) { return '<button class="opt" type="button" lang="de" data-o="' + oi + '">' + esc(o) + "</button>"; }).join("") +
        '</div><p class="why" hidden></p></div>';
    }).join("") + '</div><p class="score" aria-live="polite" id="ex-score"></p>';
  }
  function openExercise(i, scroll) {
    stop();
    openEx = i;
    var e = M.EXAM[i], h = "";
    $$("#ex-grid .ex-card").forEach(function (b) { b.setAttribute("aria-current", +b.dataset.ex === i); });
    h += '<div><span class="meta" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="tag">' + e.lvl + " · " + SK[e.skill][1] + '</span><span class="tag tag--navy">' + esc(e.topic) + "</span></span><h2>" + esc(e.title) + "</h2></div>";
    if (e.skill === "lesen") {
      h += '<div class="ex-text" lang="de">' + esc(e.text) + "</div>" + qBlock(e);
    } else if (e.skill === "hoeren") {
      h += '<div class="tts"><button class="btn btn--primary" type="button" data-say="1">Dinle</button><button class="btn btn--secondary" type="button" data-say="0.75">Yavaş dinle</button><button class="mini" type="button" data-stop>Durdur</button><span class="note">Önce soruları oku, sonra dinle. İstediğin kadar tekrar edebilirsin.</span></div>' +
        qBlock(e) + '<details class="model"><summary>Metni göster</summary><p lang="de">' + esc(e.text) + "</p></details>";
    } else if (e.skill === "schreiben") {
      h += '<div class="ex-task" lang="de">' + esc(e.task) + '</div><div><p class="t-label" style="color:var(--muted)">İpuçları</p><ul class="tips">' + e.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<details class="model"><summary>Örnek cevabı göster</summary><p lang="de">' + esc(e.model) + "</p></details>";
    } else {
      h += '<div class="ex-task" lang="de">' + esc(e.task) + '</div><div><p class="t-label" style="color:var(--muted)">İşine yarayacak kalıplar</p><ul class="phrases">' +
        e.phrases.map(function (p) { return '<li><span lang="de">' + esc(p[0]) + "</span><span>" + esc(p[1]) + "</span></li>"; }).join("") + "</ul></div>" +
        '<details class="model"><summary>Örnek konuşmayı göster</summary><p lang="de">' + esc(e.model) + '</p><div class="tts" style="margin-top:12px"><button class="mini" type="button" data-say-model>Örneği dinle</button><button class="mini" type="button" data-stop>Durdur</button></div></details>';
    }
    var p = $("#ex-panel");
    p.innerHTML = '<article class="ex-panel" aria-label="' + esc(e.title) + '">' + h + "</article>";
    $$("[data-say]", p).forEach(function (b) { b.onclick = function () { say(e.text, +b.dataset.say); }; });
    $$("[data-stop]", p).forEach(function (b) { b.onclick = stop; });
    var sm = $("[data-say-model]", p); if (sm) sm.onclick = function () { say(e.model); };
    if (e.q) {
      var right = 0, answered = 0;
      $$(".q-item", p).forEach(function (item) {
        var q = e.q[+item.dataset.q];
        $$(".opt", item).forEach(function (b) {
          b.onclick = function () {
            var o = +b.dataset.o, ok = o === q[2];
            $$(".opt", item).forEach(function (x, k) { x.disabled = true; if (k === q[2]) x.classList.add("is-right"); });
            if (!ok) b.classList.add("is-wrong");
            var w = $(".why", item); w.hidden = false; w.className = "why" + (ok ? "" : " no");
            w.innerHTML = "<b>" + (ok ? "Doğru. " : "Doğrusu: " + esc(q[1][q[2]]) + ". ") + "</b>" + esc(q[3]);
            answered++; if (ok) right++;
            if (answered === e.q.length) $("#ex-score").textContent = "Sonuç: " + right + " / " + e.q.length + (right === e.q.length ? " · Super!" : " · Açıklamaları okuyup tekrar dene.");
          };
        });
      });
    }
    if (scroll) p.firstChild.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  function renderOfficial() {
    $("#off-h").textContent = "Resmî örnek sınavlar · " + lvl;
    $("#off-list").innerHTML = (M.OFFICIAL[lvl] || []).map(function (r) {
      return '<a class="res" href="' + r.url + '" target="_blank" rel="noopener"><span><strong>' + esc(r.name) + "</strong><small>" + esc(r.org) + '</small></span><span class="kind">' + esc(r.kind) + " ↗</span></a>";
    }).join("");
  }

  /* ================= DEYİMLER ================= */
  var learned = store.get("learned", []);
  function learnBtn(key) { var on = learned.indexOf(key) > -1; return '<button class="mini" type="button" data-learn="' + esc(key) + '" aria-pressed="' + on + '">' + (on ? "Öğrendim ✓" : "Öğrendim") + "</button>"; }
  function bindCards(box) {
    $$("[data-learn]", box).forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.learn, i = learned.indexOf(k);
        if (i > -1) learned.splice(i, 1); else learned.push(k);
        store.set("learned", learned);
        b.setAttribute("aria-pressed", i === -1); b.textContent = i === -1 ? "Öğrendim ✓" : "Öğrendim";
      };
    });
    $$("[data-speak]", box).forEach(function (b) { b.onclick = function () { say(b.dataset.speak); }; });
  }
  var CAT = { gunluk: "Günlük", is: "İş hayatı", saglik: "Sağlık" }, cat = "hepsi";
  function renderDict() {
    var q = norm($("#dq").value || "");
    var list = M.IDIOMS.filter(function (i) { return (cat === "hepsi" || i.cat === cat) && (!q || norm(i.de + " " + i.tr + " " + i.ex).indexOf(q) > -1); });
    $("#d-count").textContent = list.length + " deyim";
    $("#d-list").innerHTML = list.length ? list.map(function (i) {
      return '<article class="icard"><span class="tag' + (i.cat === "saglik" ? "" : " tag--navy") + '" style="justify-self:start">' + CAT[i.cat] + '</span><p class="de" lang="de">' + esc(i.de) + '</p><p class="tr">' + esc(i.tr) + '</p><p class="note">' + esc(i.note) + '</p><p class="ex" lang="de">' + esc(i.ex) + '</p><div class="row"><button class="mini" type="button" data-speak="' + esc(i.de + " " + i.ex) + '">Dinle</button>' + learnBtn(i.de) + "</div></article>";
    }).join("") : '<p class="empty">Bu aramayla eşleşen deyim yok.</p>';
    bindCards($("#d-list"));
  }
  chips($("#cat-chips"), [["hepsi", "Hepsi", String(M.IDIOMS.length)]].concat(Object.keys(CAT).map(function (k) {
    return [k, CAT[k], String(M.IDIOMS.filter(function (i) { return i.cat === k; }).length)];
  })), cat, function (k) { cat = k; renderDict(); });
  $("#dq").addEventListener("input", renderDict);

  /* ================= SAĞLIK ================= */
  var AREA = { medizin: "Medizin", pflege: "Pflege", klinik: "Klinik ve muayenehane" }, area = "hepsi";
  function renderPf() {
    var q = norm($("#pq").value || "");
    var list = M.PFLEGE.filter(function (p) { return (area === "hepsi" || p.area === area) && (!q || norm(p.w + " " + p.tr).indexOf(q) > -1); });
    $("#p-count").textContent = list.length + " terim";
    $("#p-list").innerHTML = list.length ? list.map(function (p) {
      var art = p.art === "pl" ? "die" : p.art;
      return '<article class="icard"><span class="tag tag--navy" style="justify-self:start">' + AREA[p.area] + '</span><p class="de" lang="de"><span class="art art--' + p.art + '">' + art + "</span> " + esc(p.w) + (p.art === "pl" ? ' <small style="color:var(--muted);font-weight:400">(çoğul)</small>' : "") + '</p><p class="tr">' + esc(p.tr) + '</p><p class="ex" lang="de">' + esc(p.ex) + '</p><div class="row"><button class="mini" type="button" data-speak="' + esc(art + " " + p.w + ". " + p.ex) + '">Dinle</button>' + learnBtn(p.w) + "</div></article>";
    }).join("") : '<p class="empty">Bu aramayla eşleşen terim yok.</p>';
    bindCards($("#p-list"));
  }
  chips($("#area-chips"), [["hepsi", "Hepsi", String(M.PFLEGE.length)]].concat(Object.keys(AREA).map(function (k) {
    return [k, AREA[k], String(M.PFLEGE.filter(function (p) { return p.area === k; }).length)];
  })), area, function (k) { area = k; renderPf(); });
  $("#pq").addEventListener("input", renderPf);

  /* ================= PAYLAŞIMLAR ================= */
  $("#posts").innerHTML = M.POSTS.map(function (p) {
    var d = new Date(p.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
    return '<article class="post"><figure><img src="' + p.img + '" alt="' + esc(p.title) + ' paylaşımının kartı" loading="lazy" width="720" height="720"></figure>' +
      '<span class="meta" style="display:flex;gap:8px;color:var(--muted);font-size:.85rem"><span class="tag' + (p.tag === "Im Dienst" ? "" : " tag--navy") + '">' + esc(p.tag) + "</span><span>" + d + "</span></span>" +
      '<h3 lang="de">' + esc(p.title) + '</h3><ul class="lines">' + p.lines.map(function (l) { return '<li><b lang="de">' + esc(l[0]) + "</b><span>" + esc(l[1]) + "</span></li>"; }).join("") + "</ul>" +
      '<p class="tip">' + esc(p.tip) + "</p></article>";
  }).join("");

  /* ================= GÜNÜN DEYİMİ ================= */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dayNum = Math.round((today.getTime() - today.getTimezoneOffset() * 6e4) / 864e5);
  var idiomFor = function (off) { var n = M.IDIOMS.length; return M.IDIOMS[(((dayNum + off) % n) + n) % n]; };
  var dateFor = function (off) { var d = new Date(today); d.setDate(d.getDate() + off); return d; };
  var fmt = function (d, o) { return d.toLocaleDateString("tr-TR", o); };
  var dOff = 0;
  function renderDaily() {
    var it = idiomFor(dOff);
    $("#dd-date").textContent = (dOff === 0 ? "Bugün · " : "") + fmt(dateFor(dOff), { weekday: "long", day: "numeric", month: "long" }) + " · " + CAT[it.cat];
    $("#dd-de").textContent = it.de; $("#dd-tr").textContent = it.tr; $("#dd-note").textContent = it.note; $("#dd-ex").textContent = it.ex;
    $("#dd-next").disabled = dOff >= 0; $("#dd-next").style.opacity = dOff >= 0 ? .45 : 1;
    var w = "";
    for (var i = 0; i > -7; i--) w += '<button type="button" data-off="' + i + '" aria-current="' + (i === dOff) + '"><span lang="de">' + esc(idiomFor(i).de) + "</span><small>" + (i === 0 ? "Bugün" : fmt(dateFor(i), { day: "numeric", month: "short" })) + "</small></button>";
    $("#dd-week").innerHTML = w;
    $$("#dd-week button").forEach(function (b) { b.onclick = function () { dOff = +b.dataset.off; renderDaily(); }; });
  }
  $("#dd-prev").onclick = function () { dOff--; renderDaily(); };
  $("#dd-next").onclick = function () { if (dOff < 0) { dOff++; renderDaily(); } };
  $("#dd-say").onclick = function () { var it = idiomFor(dOff); say(it.de + " " + it.ex); };

  /* ================= VİDEOLAR ================= */
  var VIDEOS = null, cur = null;
  var thumb = function (id) { return "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; };
  var vDate = function (v) { return new Date(v.published).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }); };
  function setPlayer(v, play) {
    cur = v;
    var p = $("#player");
    if (play) p.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&modestbranding=1" title="' + esc(v.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    else {
      p.innerHTML = '<button type="button" aria-label="Videoyu oynat: ' + esc(v.title) + '"><img src="' + thumb(v.id) + '" alt=""><span class="disc"><svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 2.6v12.8c0 .8.9 1.3 1.6.9l10.3-6.4c.6-.4.6-1.3 0-1.7L6.1 1.7c-.7-.4-1.6.1-1.6.9Z" fill="currentColor"/></svg></span></button>';
      $("button", p).onclick = function () { setPlayer(v, true); };
    }
    $("#now").innerHTML = "<div><h2>" + esc(v.title) + "</h2><small>" + vDate(v) + (v.views ? " · " + v.views.toLocaleString("tr-TR") + " görüntülenme" : "") + '</small></div><a class="btn btn--secondary" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener">YouTube\'da aç</a>';
    $$("#vgrid .vcard").forEach(function (c) { c.setAttribute("aria-current", c.dataset.vid === v.id); });
  }
  function renderVideos() {
    if (!VIDEOS) return;
    $("#vgrid").innerHTML = VIDEOS.map(function (v) {
      return '<button class="vcard" type="button" data-vid="' + v.id + '"><span class="th"><img src="' + thumb(v.id) + '" alt="" loading="lazy"></span><b>' + esc(v.title) + "</b><small>" + vDate(v) + "</small></button>";
    }).join("");
    $$("#vgrid .vcard").forEach(function (c) {
      c.onclick = function () {
        setPlayer(VIDEOS.filter(function (v) { return v.id === c.dataset.vid; })[0], true);
        $("#player").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
      };
    });
    if (!cur) setPlayer(VIDEOS[0], false);
  }
  fetch("videos.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    VIDEOS = (d.videos || []).filter(function (v) { return !v.short; });
    renderVideos();
  }).catch(function () {
    $("#player").style.display = "none";
    $("#vgrid").innerHTML = '<p class="empty">Videolar şu an yüklenemedi. <a href="https://www.youtube.com/@Medideutschmith/videos" target="_blank" rel="noopener">Kanalı YouTube\'da aç</a>.</p>';
  });

  /* ================= TEST ================= */
  var artWord = function (p) { return (p.art === "pl" ? "die " : p.art + " ") + p.w; };
  var POOL = {
    deyim: M.IDIOMS.map(function (i) { return { q: i.de, a: i.tr, kind: "deyim" }; }),
    pflege: M.PFLEGE.map(function (p) { return { q: artWord(p), a: p.tr, kind: "pflege" }; }),
    artikel: M.PFLEGE.filter(function (p) { return p.art !== "pl"; }).map(function (p) { return { q: "___ " + p.w, a: p.art, kind: "artikel", tr: p.tr }; })
  };
  POOL.karisik = POOL.deyim.concat(POOL.pflege);
  var set = "karisik", qs = [], idx = 0, right = 0, locked = false, N = 10;
  function start() {
    var pool = POOL[set]; N = Math.min(10, pool.length);
    qs = shuffle(pool).slice(0, N).map(function (item) {
      if (item.kind === "artikel") return { q: item.q, a: item.a, hint: "„" + item.tr + "“ · Doğru artikel hangisi?", opts: ["der", "die", "das"] };
      var wrong = shuffle(POOL[item.kind].filter(function (x) { return x.a !== item.a; })).slice(0, 3).map(function (x) { return x.a; });
      return { q: item.q, a: item.a, hint: (item.kind === "deyim" ? "Deyim" : "Sağlık terimi") + " · Türkçe anlamı hangisi?", opts: shuffle(wrong.concat(item.a)) };
    });
    idx = 0; right = 0; ask();
  }
  function ask() {
    locked = false;
    var c = qs[idx];
    $("#quiz").innerHTML = '<div class="bar"><i style="width:' + (idx / N * 100) + '%"></i></div><p class="hint">Soru ' + (idx + 1) + " / " + N + " · Doğru " + right + '</p><p class="qq" lang="de">' + esc(c.q) + '</p><p class="hint">' + esc(c.hint) + '</p><div class="opts">' +
      c.opts.map(function (o, i) { return '<button class="opt" type="button" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + '</div><p class="why" id="q-fb" hidden></p><div><button class="btn btn--primary" type="button" id="q-next" hidden>' + (idx === N - 1 ? "Sonucu gör" : "Sonraki soru") + "</button></div>";
    $$("#quiz .opt").forEach(function (b) { b.onclick = function () { answer(+b.dataset.i); }; });
    $("#q-next").onclick = next;
  }
  function answer(i) {
    if (locked) return; locked = true;
    var c = qs[idx], ok = c.opts[i] === c.a, btns = $$("#quiz .opt");
    btns.forEach(function (b, k) { b.disabled = true; if (c.opts[k] === c.a) b.classList.add("is-right"); });
    if (!ok) btns[i].classList.add("is-wrong"); else right++;
    var fb = $("#q-fb"); fb.hidden = false; fb.className = "why" + (ok ? "" : " no"); fb.innerHTML = ok ? "<b>Richtig!</b> Doğru cevap." : "<b>Doğrusu:</b> " + esc(c.a);
    var n = $("#q-next"); n.hidden = false; n.focus({ preventScroll: true });
  }
  function next() {
    idx++;
    if (idx < N) { ask(); return; }
    var best = store.get("best", 0), rec = right > best; if (rec) store.set("best", right);
    var msg = right >= 9 ? "Super gemacht! Neredeyse hepsini biliyorsun." : right >= 6 ? "Gut! Birkaç tekrar daha, tamamdır." : "Weiter so! Sözlüğe göz at ve tekrar dene.";
    $("#quiz").innerHTML = '<div class="done"><span class="big">' + right + " / " + N + "</span><p>" + msg + (rec ? " Yeni rekor!" : "") + '</p><button class="btn btn--primary" type="button" id="q-again">Tekrar dene</button></div>';
    $("#q-again").onclick = start;
  }
  chips($("#set-chips"), [["karisik", "Karışık"], ["deyim", "Deyimler"], ["pflege", "Sağlık terimleri"], ["artikel", "Artikel"]], set, function (k) { set = k; start(); });

  /* ================= ROUTER ================= */
  var ROUTES = { sinav: "Sınav hazırlığı", deyimler: "Deyim sözlüğü", saglik: "Sağlık terimleri", paylasimlar: "Paylaşımlar", gunluk: "Günün deyimi", videolar: "Ders videoları", test: "Kelime testi" };
  var LEDE = {
    sinav: "A1'den B2'ye okuma, dinleme, yazma ve konuşma alıştırmaları. Her sorunun altında Türkçe açıklama; dinleme metinleri tarayıcının Almanca sesiyle okunur.",
    deyimler: "Günlük hayattan, iş hayatından ve sağlık alanından deyimler. Anlamı, kullanım notu ve örnek cümlesiyle.",
    saglik: "Medizin, Pflege ve klinik düzeninden terimler, artikelleri ve örnek cümleleriyle. Artikeller renkli: der mavi, die kırmızı, das yeşil.",
    paylasimlar: "Instagram'da paylaştığımız kartlar, cümleleri ve ipuçlarıyla bir arada.",
    gunluk: "Her gün yeni bir deyim. Dinle, örnek cümleyi oku, geçmiş günlere bak.",
    videolar: "YouTube kanalımızdaki ders videoları. Liste her gün kendiliğinden güncellenir.",
    test: "On soruluk kısa test. Deyimler, sağlık terimleri veya artikeller."
  };
  var current = null;
  function route(first) {
    var r = (location.hash || "").replace("#", "");
    if (r === "pflege") r = "saglik";
    if (r === "main") return;
    if (!ROUTES[r]) r = "sinav";
    if (r === current) return;
    current = r; stop();
    $$(".view").forEach(function (v) { v.hidden = v.dataset.view !== r; });
    $$("[data-route]").forEach(function (a) { if (a.dataset.route === r) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("#app-h").textContent = ROUTES[r]; $("#app-lede").textContent = LEDE[r];
    document.title = ROUTES[r] + " · Medideutschmit";
    if (r !== "videolar" && cur && $("#player iframe")) setPlayer(cur, false);
    if (!first) window.scrollTo(0, 0);
    var tab = $('[data-route="' + r + '"]'); if (tab && tab.scrollIntoView && !first) tab.scrollIntoView({ block: "nearest", inline: "center" });
  }
  window.addEventListener("hashchange", function () { route(false); });

  renderExamChips(); renderExam(); renderOfficial(); renderDict(); renderPf(); renderDaily(); start();
  route(true);
})();
