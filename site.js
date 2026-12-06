/* liminal-space.pro – nur zwei kleine Aufgaben, ohne Bibliotheken (Auftrag Webseite 1):
   1. Umschalter hell/dunkel – gilt nur für die offene Seite; nichts wird auf dem Gerät gespeichert (keine Cookies, kein localStorage).
   2. Knopf „Copy“ der Bewerbungsvorlage – ohne Skript bleibt der Text markierbar. */
(function () {
  var root = document.documentElement;
  function dunkel() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function zeichen(b) { b.textContent = dunkel() ? "☀" : "☾"; }
  var tb = document.querySelectorAll(".theme");
  for (var i = 0; i < tb.length; i++) {
    tb[i].hidden = false;
    zeichen(tb[i]);
    tb[i].addEventListener("click", function () {
      root.setAttribute("data-theme", dunkel() ? "light" : "dark");
      for (var j = 0; j < tb.length; j++) zeichen(tb[j]);
    });
  }
  var c = document.querySelectorAll("[data-copy]");
  for (var k = 0; k < c.length; k++) {
    c[k].hidden = false;
    c[k].addEventListener("click", function () {
      var b = this, t = document.getElementById(b.getAttribute("data-copy")).innerText;
      var fertig = function () { b.textContent = b.getAttribute("data-done"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(fertig, function () {});
      }
    });
  }
})();
