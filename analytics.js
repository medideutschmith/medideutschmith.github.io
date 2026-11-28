/* Google Analytics 4 with an opt-in cookie banner (DSGVO).
   Google's script loads only after the visitor clicks "Kabul et".
   Choice is stored in localStorage ("mdm-consent": "yes" | "no").
   Any link with href="#cerez" reopens the banner.
   GA_ID empty = nothing happens (no banner, no tracking). */
(function () {
  var GA_ID = ""; /* e.g. "G-ABC123XYZ" */
  if (!GA_ID) return;

  var KEY = "mdm-consent";
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  var loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }
  function removeCookies() {
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^_ga/.test(n)) {
        var h = location.hostname;
        ["", h, "." + h].forEach(function (d) {
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  var css = ".mdm-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#1c2f5c;color:#fff;border-radius:16px;padding:20px 22px;box-shadow:0 20px 50px -20px rgba(0,0,0,.5);font:inherit;font-size:.98rem;line-height:1.5;display:grid;gap:14px}"
    + ".mdm-cc p{margin:0}.mdm-cc a{color:#ffce00}"
    + ".mdm-cc__row{display:flex;gap:10px;flex-wrap:wrap}"
    + ".mdm-cc button{font:inherit;font-weight:600;border-radius:999px;padding:11px 20px;cursor:pointer;border:2px solid #fff;transition:transform .15s}"
    + ".mdm-cc button:active{transform:scale(.97)}"
    + ".mdm-cc__yes{background:#fff;color:#1c2f5c}.mdm-cc__no{background:transparent;color:#fff}"
    + ".mdm-cc button:focus-visible{outline:3px solid #ffce00;outline-offset:2px}";

  function banner() {
    if (document.querySelector(".mdm-cc")) return;
    if (!document.getElementById("mdm-cc-css")) {
      var st = document.createElement("style"); st.id = "mdm-cc-css"; st.textContent = css; document.head.appendChild(st);
    }
    var b = document.createElement("div");
    b.className = "mdm-cc";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Çerez tercihi");
    b.innerHTML = "<p>Siteyi geliştirmek için kaç kişinin hangi sayfaya girdiğini Google Analytics ile ölçmek istiyoruz. Bunun için çerez kullanılır. Onay vermezseniz hiçbir ölçüm yapılmaz. <a href=\"gizlilik.html\">Gizlilik</a></p>"
      + "<div class=\"mdm-cc__row\"><button type=\"button\" class=\"mdm-cc__yes\">Kabul et</button><button type=\"button\" class=\"mdm-cc__no\">Reddet</button></div>";
    b.querySelector(".mdm-cc__yes").onclick = function () { set("yes"); b.remove(); loadGA(); };
    b.querySelector(".mdm-cc__no").onclick = function () {
      set("no"); b.remove();
      if (loaded) { removeCookies(); location.reload(); }
    };
    document.body.appendChild(b);
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#cerez"]');
    if (a) { e.preventDefault(); banner(); }
  });

  var c = get();
  if (c === "yes") loadGA();
  else if (c !== "no") {
    if (document.body) banner(); else document.addEventListener("DOMContentLoaded", banner);
  }
})();
