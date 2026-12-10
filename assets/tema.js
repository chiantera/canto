/* Selettore del tema: chiaro, scuro o come il sistema.
   La scelta resta in questo browser (localStorage); senza, vale il sistema. */
(function () {
  var root = document.documentElement;
  var gruppo = document.querySelector(".tema");
  if (!gruppo) return;
  var pulsanti = gruppo.querySelectorAll("button");
  var meta = document.querySelectorAll('meta[name="theme-color"]');
  var colori = { light: "#e3e6df", dark: "#141b21" };

  function applica(tema) {
    var forzato = tema === "light" || tema === "dark";
    if (forzato) root.setAttribute("data-theme", tema);
    else root.removeAttribute("data-theme");
    for (var i = 0; i < pulsanti.length; i++) {
      var b = pulsanti[i];
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tema") === (forzato ? tema : "auto")));
    }
    for (var j = 0; j < meta.length; j++) {
      var m = meta[j];
      var scuro = (m.getAttribute("media") || "").indexOf("dark") > -1;
      m.setAttribute("content", forzato ? colori[tema] : (scuro ? colori.dark : colori.light));
    }
  }

  var salvato = null;
  try { salvato = localStorage.getItem("tema"); } catch (e) {}
  applica(salvato);
  gruppo.hidden = false;

  for (var k = 0; k < pulsanti.length; k++) {
    pulsanti[k].addEventListener("click", function () {
      var tema = this.getAttribute("data-tema");
      try {
        if (tema === "auto") localStorage.removeItem("tema");
        else localStorage.setItem("tema", tema);
      } catch (e) {}
      applica(tema);
    });
  }
})();
