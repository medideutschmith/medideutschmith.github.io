/* Kelime oyunları: kart eşleştirme (10 çift = 20 kart) ve der-die-das (15 isim) for each word list.
   Data: kelimeler/index.json, kelimeler/<list>.json and the word audio of the Sözlük (kelimeler/ses-<list>.json, audio/kelime/<list>-<group>.mp3).
   Levels are cut from the list in topic order, so the same level always holds the same words.
   Progress is kept in this browser only (localStorage "mdm-oyun").
   Routes: #  ·  #kart | #artikel (list picker)  ·  #kart/<list> | #artikel/<list> (play) */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (s) { return s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").trim(); };
  var get = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
  var track = function (e, p) { if (window.gtag) window.gtag("event", e, p); };
  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ART = /^(der|die|das) (.+)$/;

  var GAMES = {
    kart: { name: "Kart eşleştirme", per: 10, lead: "Her seviyede 10 kelime çifti, yani 20 kart var. Masayı temizleyince sonraki seviye açılır." },
    artikel: { name: "Der, die, das", per: 15, lead: "Her seviyede 15 isim var. Süre her kelimede 8 saniye, hakkın 3." }
  };

  /* ---------- saved progress ---------- */
  var KEY = "mdm-oyun";
  var store = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  store.lvl = store.lvl || {}; store.stars = store.stars || {}; store.sound = store.sound !== false;
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  var unlocked = function (g, l) { return (store.lvl[g] && store.lvl[g][l]) || 0; };
  var unlock = function (g, l, n) { store.lvl[g] = store.lvl[g] || {}; if (n > unlocked(g, l)) store.lvl[g][l] = n; save(); };

  /* ---------- data ---------- */
  var INDEX = null, DATA = {}, SES = {}, LV = {};
  function ready() { return INDEX ? Promise.resolve() : get("kelimeler/index.json").then(function (j) { INDEX = j; }); }
  function loadList(id) {
    if (DATA[id]) return Promise.resolve();
    return Promise.all([get("kelimeler/" + id + ".json"), get("kelimeler/ses-" + id + ".json").catch(function () { return { w: {} }; })])
      .then(function (r) { DATA[id] = r[0]; SES[id] = r[1]; });
  }
  function cat(id) { return INDEX.cats.filter(function (c) { return c.id === id; })[0]; }
  /* "adam, erkek; koca" -> "adam, erkek": the first sense fits on a card */
  function shortTr(s) {
    var t = s.split(";")[0].trim();
    if (t.length > 24) t = t.split(",")[0].trim();
    return t;
  }
  function words(id) {
    var out = [];
    DATA[id].topics.forEach(function (tp) { tp.w.forEach(function (w) { out.push({ de: w[0], tr: shortTr(w[1]), topic: tp.t }); }); });
    return out;
  }
  /* cut the list into levels; a level never holds two cards with the same text */
  function levels(g, id) {
    var k = g + "/" + id;
    if (LV[k]) return LV[k];
    var per = GAMES[g].per, all = words(id);
    if (g === "artikel") {
      all = all.filter(function (w) { return ART.test(w.de) && w.de.indexOf("/") < 0 && w.de.indexOf("(") < 0; })
        .map(function (w) { var m = w.de.match(ART); return { de: w.de, tr: w.tr, topic: w.topic, art: m[1], noun: m[2] }; });
    }
    var keyDe = function (w) { return norm(w.noun || w.de); };
    var fits = function (lv, w) {
      return !lv.some(function (x) { return keyDe(x) === keyDe(w) || (g === "kart" && norm(x.tr) === norm(w.tr)); });
    };
    var out = [], rest = all;
    while (rest.length) {
      var lv = [], next = [];
      rest.forEach(function (w) { if (lv.length < per && fits(lv, w)) lv.push(w); else next.push(w); });
      out.push(lv); rest = next;
    }
    var last = out[out.length - 1];
    if (out.length > 1 && last.length < per) {
      for (var i = 0; i < all.length && last.length < per; i++) if (last.indexOf(all[i]) < 0 && fits(last, all[i])) last.push(all[i]);
    }
    return (LV[k] = out);
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- sound: word slices from the Sözlük audio, plus small synth effects ---------- */
  var audio = new Audio(), stopT = null, sayTok = 0, BLOBS = {}, groupStarts = {}, AC = null;
  audio.preload = "auto";
  function blob(key) {
    return BLOBS[key] || (BLOBS[key] = fetch("audio/kelime/" + key + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return URL.createObjectURL(b); }, function (e) { delete BLOBS[key]; throw e; }));
  }
  function sliceEnd(list, w) {
    var s = SES[list].w[w], key = list + "-" + s[0];
    if (!groupStarts[key]) {
      groupStarts[key] = Object.keys(SES[list].w).map(function (k) { return SES[list].w[k]; })
        .filter(function (x) { return x[0] === s[0]; }).map(function (x) { return x[1]; }).sort(function (a, b) { return a - b; });
    }
    var next = null, st = groupStarts[key];
    for (var i = 0; i < st.length; i++) if (st[i] > s[1] + 0.01) { next = st[i]; break; }
    var end = s[2] + 0.45;
    if (next !== null) end = Math.min(end, next - 0.05);
    return Math.max(end, s[2] + 0.12);
  }
  function hush() { sayTok++; clearInterval(stopT); audio.pause(); }
  function say(list, w) {
    if (!store.sound) return;
    var s = SES[list] && SES[list].w[w];
    if (!s) return;
    hush();
    var tok = sayTok, end = sliceEnd(list, w);
    blob(list + "-" + s[0]).then(function (url) {
      if (tok !== sayTok) return;
      var go = function () {
        if (tok !== sayTok) return;
        audio.currentTime = Math.max(0, s[1] - 0.04);
        audio.play().catch(function () {});
        stopT = setInterval(function () { if (audio.currentTime >= end || audio.ended) { audio.pause(); clearInterval(stopT); } }, 15);
      };
      if (audio.src !== url) {
        audio.src = url;
        audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); go(); });
        audio.load();
      } else go();
    }).catch(function () {});
  }
  function prefetch(list, ws) {
    if (!store.sound || !SES[list]) return;
    var seen = {};
    ws.forEach(function (w) { var s = SES[list].w[w.de]; if (s && !seen[s[0]]) { seen[s[0]] = 1; blob(list + "-" + s[0]).catch(function () {}); } });
  }
  var FX = {
    flip: [[740, 0, 0.05, 0.05]],
    match: [[660, 0, 0.12, 0.09], [990, 0.09, 0.2, 0.09]],
    miss: [[196, 0, 0.2, 0.08]],
    win: [[523, 0, 0.16, 0.1], [659, 0.12, 0.16, 0.1], [784, 0.24, 0.32, 0.1]],
    lose: [[330, 0, 0.18, 0.08], [247, 0.16, 0.3, 0.08]]
  };
  function sfx(type) {
    if (!store.sound) return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    var t = AC.currentTime;
    (FX[type] || []).forEach(function (n) {
      var o = AC.createOscillator(), gn = AC.createGain();
      o.type = type === "miss" || type === "lose" ? "triangle" : "sine";
      o.frequency.value = n[0];
      gn.gain.setValueAtTime(0.0001, t + n[1]);
      gn.gain.exponentialRampToValueAtTime(n[3], t + n[1] + 0.012);
      gn.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
      o.connect(gn); gn.connect(AC.destination);
      o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.03);
    });
  }

  /* ---------- views ---------- */
  var cur = null, st = null, table = $("#table");
  function show(v) {
    document.querySelectorAll("section[data-v]").forEach(function (s) { s.hidden = s.dataset.v !== v; });
    window.scrollTo(0, 0);
  }
  function stopGame() {
    hush();
    if (st) { clearInterval(st.tick); cancelAnimationFrame(st.raf); clearTimeout(st.wait); }
    st = null;
    closeModal();
  }
  function artHtml(de) {
    var m = de.match(ART);
    return m ? '<span class="a art-' + (m[1] === "der" ? "d" : m[1]) + '">' + m[1] + "</span> " + esc(m[2]) : esc(de);
  }

  function pick(g) {
    show("pick");
    $("#pick-h").textContent = GAMES[g].name + ": hangi listeyle oynamak istersin?";
    $("#pick-lead").textContent = GAMES[g].lead;
    var box = $("#lists");
    box.innerHTML = '<p class="lead">Listeler yükleniyor…</p>';
    Promise.all(INDEX.cats.map(function (c) { return loadList(c.id); })).then(function () {
      box.innerHTML = INDEX.cats.map(function (c) {
        var n = levels(g, c.id).length, u = Math.min(unlocked(g, c.id), n), pct = Math.round(u / n * 100);
        var health = c.id === "medizin" || c.id === "pflege";
        return '<a class="lt" href="#' + g + "/" + c.id + '">' + (health ? '<span class="lt__tag">Sağlık</span>' : "") +
          '<span class="lt__name">' + esc(c.name) + '</span><span class="lt__tr">' + esc(c.tr) + "</span>" +
          '<span class="lt__bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
          '<span class="lt__lvl">' + (u >= n ? "Hepsi bitti" : "Seviye " + (u + 1)) + "<span>" + n + " seviye</span></span></a>";
      }).join("");
    }).catch(function () { box.innerHTML = '<p class="lead">Listeler yüklenemedi. Sayfayı yenile.</p>'; });
  }

  function play(g, id, lvl) {
    show("play");
    table.innerHTML = '<p class="loading">Yükleniyor…</p>';
    loadList(id).then(function () {
      var all = levels(g, id), u = Math.min(unlocked(g, id), all.length - 1);
      if (lvl === undefined || lvl > u) lvl = u;
      cur = { g: g, list: id, lvl: Math.max(0, lvl), count: all.length };
      var c = cat(id), ws = all[cur.lvl];
      $("#play-back").href = "#" + g;
      $("#hud-name").textContent = c.name + " · " + c.tr;
      $("#hud-topic").textContent = GAMES[g].name + " · " + ws[0].topic;
      $("#hud-lvl").textContent = "Seviye " + (cur.lvl + 1) + " / " + cur.count;
      $("#lvl-prev").disabled = cur.lvl === 0;
      $("#lvl-next").disabled = cur.lvl >= Math.min(unlocked(g, id), cur.count - 1);
      prefetch(id, ws);
      track("oyun_basla", { oyun: g, liste: id, seviye: cur.lvl + 1 });
      if (g === "kart") startKart(ws); else startArt(ws);
      /* on a phone the page title scrolls away so the whole table fits under the site bar */
      if (window.innerWidth <= 760) { var nav = document.querySelector(".nav"); window.scrollTo(0, $(".play").getBoundingClientRect().top + window.scrollY - (nav ? nav.offsetHeight : 0) - 8); }
    }).catch(function () { table.innerHTML = '<p class="loading">Kelimeler yüklenemedi. Sayfayı yenile.</p>'; });
  }

  /* ---------- kart eşleştirme ---------- */
  function cardHtml(c, i) {
    var w = c.w, body, len;
    if (c.de) {
      var m = w.de.match(ART);
      len = (m ? m[2] : w.de).length;
      body = m ? '<span class="a art-' + (m[1] === "der" ? "d" : m[1]) + '">' + m[1] + "</span>" + esc(m[2]) : esc(w.de);
    } else { len = w.tr.length; body = esc(w.tr); }
    var sz = len <= 8 ? "xl" : len <= 13 ? "l" : len <= 19 ? "m" : "s";
    return '<button class="mcard" type="button" data-i="' + i + '" aria-label="Kapalı kart ' + (i + 1) + '">' +
      '<span class="mcard__in"><span class="mcard__back" aria-hidden="true"><span class="mcard__mark"></span></span>' +
      '<span class="mcard__face mcard__face--' + (c.de ? "de" : "tr") + '" aria-hidden="true"><small>' + (c.de ? "DE" : "TR") + "</small>" +
      '<b class="sz-' + sz + '"' + (c.de ? ' lang="de"' : "") + ">" + body + "</b></span></span></button>";
  }
  function startKart(ws) {
    var cards = [];
    ws.forEach(function (w, i) { cards.push({ p: i, de: true, w: w }); cards.push({ p: i, de: false, w: w }); });
    shuffle(cards);
    st = { g: "kart", cards: cards, open: [], lock: false, moves: 0, pairs: 0, total: ws.length, t0: 0, tick: null };
    table.innerHTML = '<div class="gstats" id="stats"></div><div class="mem" id="mem">' + cards.map(cardHtml).join("") + "</div>" +
      '<ul class="pile" id="pile" aria-label="Toplanan kelimeler"><li class="pile__empty">Eşleşen kartlar masadan buraya toplanır. Dokununca Almancası okunur.</li></ul>';
    kartStats();
    $("#mem").addEventListener("click", function (e) { var b = e.target.closest(".mcard"); if (b) flip(b); });
    $("#pile").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) say(cur.list, b.dataset.w); });
  }
  function clock(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function kartStats() {
    if (!st || st.g !== "kart") return;
    $("#stats").innerHTML = '<span class="stat">Hamle <b>' + st.moves + '</b></span><span class="stat">Süre <b>' + clock(st.t0 ? Date.now() - st.t0 : 0) +
      '</b></span><span class="stat stat--push">Eşleşen <b>' + st.pairs + " / " + st.total + "</b></span>";
  }
  function cardEl(i) { return table.querySelector('.mcard[data-i="' + i + '"]'); }
  function flip(btn) {
    var i = +btn.dataset.i, c = st.cards[i];
    if (st.lock && st.closePair && !c.open && !c.done) st.closePair();
    if (st.lock || c.open || c.done) return;
    if (!st.t0) { st.t0 = Date.now(); st.tick = setInterval(kartStats, 1000); }
    c.open = true;
    btn.classList.add("is-open");
    btn.setAttribute("aria-label", c.de ? "Almanca: " + c.w.de : "Türkçe: " + c.w.tr);
    if (c.de) say(cur.list, c.w.de); else sfx("flip");
    st.open.push(i);
    if (st.open.length < 2) return;
    st.moves++;
    var ids = st.open, a = st.cards[ids[0]], b = st.cards[ids[1]], s = st;
    st.open = [];
    if (a.p === b.p) {
      a.done = b.done = true; st.pairs++;
      s.wait = setTimeout(function () { if (st !== s) return; ids.forEach(function (j) { cardEl(j).classList.add("is-match"); }); sfx("match"); }, 180);
      setTimeout(function () {
        if (st !== s) return;
        ids.forEach(function (j) { var e = cardEl(j); e.classList.add("is-gone"); e.tabIndex = -1; e.setAttribute("aria-label", "Eşleşti: " + a.w.de + ", " + a.w.tr); });
        var pile = $("#pile"), empty = pile.querySelector(".pile__empty");
        if (empty) empty.remove();
        pile.insertAdjacentHTML("beforeend", '<li><button type="button" data-w="' + esc(a.w.de) + '"><span lang="de">' + artHtml(a.w.de) + "</span><i>" + esc(a.w.tr) + "</i></button></li>");
        if (st.pairs === st.total) winKart();
      }, 620);
    } else {
      st.lock = true;
      var t1 = setTimeout(function () { if (st !== s) return; ids.forEach(function (j) { cardEl(j).classList.add("is-miss"); }); sfx("miss"); }, 260);
      var t2 = setTimeout(function () { s.closePair(); }, 850);
      s.closePair = function () {
        clearTimeout(t1); clearTimeout(t2); s.closePair = null;
        if (st !== s) return;
        ids.forEach(function (j) { s.cards[j].open = false; var e = cardEl(j); e.classList.remove("is-open", "is-miss"); e.setAttribute("aria-label", "Kapalı kart " + (j + 1)); });
        s.lock = false;
      };
    }
    kartStats();
  }
  function winKart() {
    clearInterval(st.tick);
    var ms = Date.now() - st.t0, extra = st.moves - st.total;
    var stars = extra <= 4 ? 3 : extra <= 10 ? 2 : 1;
    finish(stars, true, {
      title: "Masa temiz!",
      text: "10 kelimenin hepsini eşleştirdin.",
      res: [[st.moves, "hamle"], [clock(ms), "süre"], [st.total + "/" + st.total, "kelime"]]
    });
  }

  /* ---------- der die das ---------- */
  var LIMIT = 8000;
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2.1 0 3.4 1.2 4.4 2.6C12 6.2 13.3 5 15.4 5 19 5 21.1 8.6 19.6 11.9 17.5 16.4 12 21 12 21z"/></svg>';
  function startArt(ws) {
    st = { g: "artikel", queue: shuffle(ws.slice()), total: ws.length, done: 0, hearts: 3, score: 0, combo: 0, best: 0, mistakes: 0, miss: [], busy: true, raf: 0, wait: 0 };
    table.innerHTML = '<div class="gstats" id="stats"></div><div class="dd">' +
      '<div class="ddcard" id="ddcard"><div class="timer" aria-hidden="true"><i id="timer"></i></div><p class="ddart" id="ddart" lang="de"></p><p class="ddword" id="ddword" lang="de" aria-live="polite"></p><p class="ddtr" id="ddtr"></p><p class="ddfb" id="ddfb" aria-live="polite"></p></div>' +
      '<div class="ddbtns" id="ddbtns"><button class="ab ab--der" type="button" data-a="der">der<small>1</small></button><button class="ab ab--die" type="button" data-a="die">die<small>2</small></button><button class="ab ab--das" type="button" data-a="das">das<small>3</small></button></div>' +
      '<p class="ddhint">Klavyeyle: 1, 2, 3 ya da ←, ↓, →. Cevaptan sonra herhangi bir tuş seni hemen sonraki kelimeye geçirir.</p></div>';
    $("#ddbtns").addEventListener("click", function (e) { var b = e.target.closest(".ab"); if (b) answer(b.dataset.a); });
    $("#ddcard").addEventListener("click", function () { if (st && st.busy && st.go) answer(null); });
    artStats();
    st.wait = setTimeout(nextWord, 250);
  }
  function artStats() {
    if (!st || st.g !== "artikel") return;
    var h = "";
    for (var i = 0; i < 3; i++) h += HEART.replace("<svg", '<svg class="' + (i < st.hearts ? "" : "off") + '"');
    $("#stats").innerHTML = '<span class="stat" aria-label="' + st.hearts + ' hak"><span class="hearts">' + h + '</span></span><span class="stat">Puan <b>' + st.score + "</b></span>" +
      (st.combo >= 2 ? '<span class="stat">Seri <b>×' + st.combo + "</b></span>" : "") + '<span class="stat stat--push">Doğru <b>' + st.done + " / " + st.total + "</b></span>";
  }
  function nextWord() {
    if (!st) return;
    if (!st.queue.length) return winArt();
    var w = st.w = st.queue.shift(), card = $("#ddcard");
    card.className = "ddcard"; void card.offsetWidth; card.classList.add("in");
    $("#ddword").textContent = w.noun;
    var da = $("#ddart"); da.textContent = "?"; da.className = "ddart";
    $("#ddtr").textContent = w.tr;
    var fb = $("#ddfb"); fb.textContent = ""; fb.className = "ddfb";
    var btns = $("#ddbtns"); btns.className = "ddbtns";
    btns.querySelectorAll(".ab").forEach(function (b) { b.classList.remove("right", "wrong"); });
    var bar = $("#timer"); bar.classList.remove("low");
    st.busy = false;
    var t0 = performance.now(), s = st;
    (function loop(now) {
      if (st !== s || s.busy) return;
      var left = Math.max(0, 1 - (now - t0) / LIMIT);
      s.left = left;
      bar.style.transform = "scaleX(" + left + ")";
      if (left < 0.3) bar.classList.add("low");
      if (left <= 0) return answer(null);
      s.raf = requestAnimationFrame(loop);
    })(t0);
  }
  function answer(a) {
    if (!st || st.g !== "artikel") return;
    if (st.busy) { if (st.go && performance.now() - st.at > 250) st.go(); return; }
    st.busy = true;
    cancelAnimationFrame(st.raf);
    var w = st.w, ok = a === w.art, card = $("#ddcard"), fb = $("#ddfb"), btns = $("#ddbtns");
    btns.classList.add("locked");
    btns.querySelector('[data-a="' + w.art + '"]').classList.add("right");
    if (a && !ok) btns.querySelector('[data-a="' + a + '"]').classList.add("wrong");
    var da = $("#ddart"); da.textContent = w.art; da.className = "ddart art-" + (w.art === "der" ? "d" : w.art);
    card.classList.remove("in");
    if (ok) {
      st.done++; st.combo++; st.best = Math.max(st.best, st.combo);
      st.score += 100 + Math.round((st.left || 0) * 100) + (st.combo >= 3 ? 50 : 0);
      card.classList.add("ok"); fb.className = "ddfb ok";
      fb.textContent = st.combo >= 3 ? "Doğru! " + st.combo + " seri" : "Doğru!";
      sfx("match");
    } else {
      st.combo = 0; st.hearts--; st.mistakes++;
      if (st.miss.indexOf(w) < 0) st.miss.push(w);
      st.queue.splice(Math.min(3, st.queue.length), 0, w);
      card.classList.add("no"); fb.className = "ddfb no";
      fb.textContent = (a ? "Yanlış. " : "Süre bitti. ") + "Doğrusu: " + w.art + " " + w.noun;
      sfx("miss");
    }
    setTimeout(function () { say(cur.list, w.de); }, 120);
    artStats();
    var s = st;
    st.at = performance.now();
    st.go = function () { clearTimeout(s.wait); s.go = null; if (st !== s) return; if (s.hearts <= 0) loseArt(); else nextWord(); };
    st.wait = setTimeout(st.go, ok ? 520 : 1300);
  }
  function missedHtml() {
    if (!st.miss.length) return "";
    return '<div class="missed"><p>Bunlara dikkat et</p><ul>' + st.miss.map(function (w) { return '<li lang="de">' + artHtml(w.de) + "</li>"; }).join("") + "</ul></div>";
  }
  function winArt() {
    var stars = st.mistakes === 0 ? 3 : st.mistakes === 1 ? 2 : 1;
    finish(stars, true, {
      title: "Seviye tamam!",
      text: st.mistakes ? "15 ismin artikelini doğru verdin." : "Hiç hata yapmadın. Harika!",
      res: [[st.score, "puan"], [st.best, "en uzun seri"], [st.mistakes, "hata"]],
      extra: missedHtml()
    });
  }
  function loseArt() {
    finish(0, false, {
      title: "Hakların bitti",
      text: "Bu kelimeleri bir kez daha gözden geçir, sonra yeniden dene.",
      res: [[st.score, "puan"], [st.done + "/" + st.total, "doğru"], [st.mistakes, "hata"]],
      extra: missedHtml()
    });
  }

  /* ---------- result ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z"/></svg>';
  var lastFocus = null;
  function finish(stars, won, o) {
    var g = cur.g, id = cur.list, lvl = cur.lvl, isLast = lvl >= cur.count - 1;
    if (won) {
      unlock(g, id, lvl + 1);
      var sk = g + "/" + id + "/" + lvl;
      if (stars > (store.stars[sk] || 0)) { store.stars[sk] = stars; save(); }
      sfx("win"); confetti();
    } else sfx("lose");
    track("oyun_bitti", { oyun: g, liste: id, seviye: lvl + 1, sonuc: won ? "kazandi" : "kaybetti", yildiz: stars });
    var sHtml = "";
    if (won) { sHtml = '<div class="stars" aria-label="' + stars + ' yıldız">'; for (var i = 0; i < 3; i++) sHtml += STAR.replace("<svg", '<svg class="' + (i < stars ? "on" : "") + '"'); sHtml += "</div>"; }
    var main = won ? (isLast ? '<a class="mbtn mbtn--main" href="#' + g + '">Başka liste seç</a>' : '<button class="mbtn mbtn--main" type="button" data-act="next">Sonraki seviye</button>')
      : '<button class="mbtn mbtn--main" type="button" data-act="again">Tekrar dene</button>';
    $("#modal-box").innerHTML = sHtml + '<h2 id="m-title">' + esc(o.title) + "</h2><p>" + esc(isLast && won ? o.text + " Bu listenin son seviyesiydi." : o.text) + "</p>" +
      '<div class="res">' + o.res.map(function (r) { return "<div><b>" + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span></div>"; }).join("") + "</div>" + (o.extra || "") +
      '<div class="acts">' + main + (won ? '<button class="mbtn mbtn--soft" type="button" data-act="again">Bu seviyeyi tekrar oyna</button>' : "") +
      '<a class="mbtn mbtn--link" href="#' + g + '">Liste değiştir</a></div>';
    lastFocus = document.activeElement;
    $("#modal").hidden = false;
    var f = $("#modal-box .mbtn"); if (f) f.focus();
  }
  function closeModal() {
    $("#modal").hidden = true;
    var c = document.querySelector(".confetti"); if (c) c.remove();
  }
  $("#modal").addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (b) { var g = cur.g, id = cur.list, l = cur.lvl + (b.dataset.act === "next" ? 1 : 0); stopGame(); play(g, id, l); return; }
    if (e.target.closest("a")) closeModal();
  });
  function confetti() {
    if (REDUCED) return;
    var box = document.createElement("div"), cols = ["#1f5fbf", "#c0432f", "#12806f", "#ffce00", "#ffffff"];
    box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 70; i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      p.style.animationDelay = Math.random() * 0.5 + "s";
      p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      box.appendChild(p);
    }
    $("#modal").insertBefore(box, $("#modal-box"));
    setTimeout(function () { box.remove(); }, 4200);
  }

  /* ---------- controls ---------- */
  $("#lvl-prev").addEventListener("click", function () { var c = cur; stopGame(); play(c.g, c.list, c.lvl - 1); });
  $("#lvl-next").addEventListener("click", function () { var c = cur; stopGame(); play(c.g, c.list, c.lvl + 1); });
  var snd = $("#snd");
  snd.setAttribute("aria-pressed", String(store.sound));
  snd.addEventListener("click", function () {
    store.sound = !store.sound; save();
    snd.setAttribute("aria-pressed", String(store.sound));
    if (!store.sound) hush(); else if (cur) prefetch(cur.list, levels(cur.g, cur.list)[cur.lvl]);
  });
  document.addEventListener("keydown", function (e) {
    if (!$("#modal").hidden) {
      if (e.key === "Escape") { location.hash = cur ? cur.g : ""; }
      if (e.key === "Tab") { /* keep focus inside the result */
        var f = document.querySelectorAll("#modal-box .mbtn"), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (!st || st.g !== "artikel" || e.metaKey || e.ctrlKey || e.altKey) return;
    var map = { "1": "der", "2": "die", "3": "das", ArrowLeft: "der", ArrowDown: "die", ArrowRight: "das" };
    if (map[e.key]) { e.preventDefault(); answer(map[e.key]); }
    else if ((e.key === "Enter" || e.key === " ") && st.busy && st.go) { e.preventDefault(); answer(null); }
  });

  /* ---------- routing ---------- */
  function route() {
    stopGame();
    var h = location.hash.replace("#", "").split("/"), g = h[0];
    if (!GAMES[g]) { show("hub"); return; }
    ready().then(function () {
      if (h[1] && cat(h[1])) play(g, h[1]); else pick(g);
    }).catch(function () { show("hub"); });
  }
  window.addEventListener("hashchange", route);
  route();
})();
