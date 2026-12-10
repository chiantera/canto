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

/* Menu della testata su telefono: se scorre in orizzontale, mostra la
   sfumatura a destra e porta in vista la sezione corrente. */
(function () {
  var nav = document.querySelector(".testata nav");
  if (!nav) return;
  function aggiorna() {
    var scorre = nav.scrollWidth > nav.clientWidth + 1;
    nav.classList.toggle("scorre", scorre);
    nav.classList.toggle("fine", scorre && nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
  }
  var corrente = nav.querySelector("a[aria-current]");
  if (corrente && nav.scrollWidth > nav.clientWidth) {
    var destra = corrente.offsetLeft + corrente.offsetWidth - nav.clientWidth + 24;
    if (destra > 0) nav.scrollLeft = destra;
  }
  aggiorna();
  nav.addEventListener("scroll", aggiorna, { passive: true });
  window.addEventListener("resize", aggiorna);
})();
