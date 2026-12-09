/* Oeste Outlet — comportamiento compartido */
(function () {
  "use strict";
  /* Vista previa del panel (/admin/): con ?borrador se muestra el borrador guardado en este navegador, sin publicar */
  try {
    if (/[?&]borrador\b/.test(location.search)) {
      var borr = JSON.parse(localStorage.getItem("oeste-admin-borrador") || "null");
      if (borr && borr.datos) {
        var subidas = borr.subidas || {};
        borr.datos.locales.forEach(function (l) { if (l.logo && subidas[l.logo]) l.logo = subidas[l.logo]; });
        window.OESTE = borr.datos;
        document.addEventListener("DOMContentLoaded", function () {
          var av = document.createElement("div");
          av.textContent = "Vista previa del borrador · todavía no está publicado";
          av.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;background:#1C1714;color:#fff;font:700 14px/1 Figtree,system-ui,sans-serif;padding:12px 18px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25)";
          document.body.appendChild(av);
        });
        // Los links internos mantienen la vista previa
        document.addEventListener("click", function (e) {
          var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
          var h = a.getAttribute("href");
          if (/^[a-z-]+\.html/.test(h) && h.indexOf("borrador") < 0) a.setAttribute("href", h.replace(/^([^#?]+)(\?[^#]*)?/, function (m, p, q) { return p + (q ? q + "&" : "?") + "borrador"; }));
        }, true);
      }
    }
  } catch (e) {}
  var D = window.OESTE;
  // Promos: las ocultas o vencidas (fecha "hasta" pasada) no se muestran
  (function () {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    D.promos = (D.promos || []).filter(function (p) { return !p.oculta && !(p.hasta && new Date(p.hasta + "T23:59:59") < hoy); });
  })();
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Íconos ---------- */
  var I = {
    flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    mapa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>'
  };

  /* ---------- Trébol (símbolo) ---------- */
  var HOJA = "M0 0L40-40A28.28 28.28 0 0 0 0-80A28.28 28.28 0 0 0-40-40Z";
  function trebol(conTallo) {
    var g = "";
    for (var r = 0; r < 360; r += 90) g += '<path transform="rotate(' + r + ') translate(0 -5)" d="' + HOJA + '"/>';
    /* Hojas en X, como en el logo oficial */
    var tallo = conTallo ? '<path d="M-12 74C-13 96-17 112-36 130" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/>' : "";
    return '<svg viewBox="-100 -100 200 ' + (conTallo ? 240 : 200) + '" fill="currentColor" aria-hidden="true"><g transform="rotate(45)">' + g + "</g>" + tallo + "</svg>";
  }
  /* ---------- Logo oficial (redibujado en SVG desde el archivo de la marca) ---------- */
  var LOGO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="46 27 428 110" width="428" height="110" fill="none" aria-hidden="true" focusable="false"><g fill="currentColor"><path transform="translate(90.25 71.5) rotate(45)" d="M0 8L19.56 -21.82A13 13 0 0 0 0 -38.95A13 13 0 0 0 -19.56 -21.82Z"/><path transform="translate(90.25 71.5) rotate(135)" d="M0 8L19.56 -21.82A13 13 0 0 0 0 -38.95A13 13 0 0 0 -19.56 -21.82Z"/><path transform="translate(90.25 71.5) rotate(225)" d="M0 8L19.56 -21.82A13 13 0 0 0 0 -38.95A13 13 0 0 0 -19.56 -21.82Z"/><path transform="translate(90.25 71.5) rotate(315)" d="M0 8L19.56 -21.82A13 13 0 0 0 0 -38.95A13 13 0 0 0 -19.56 -21.82Z"/></g><path d="M84.5 106C84 116 82 123 74 131" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/><path d="M190.75 71A17.5 18 0 1 1 155.75 71A17.5 18 0 1 1 190.75 71M200.25 76.5H222.75A11.25 11.75 0 1 0 220.66 83.33M248.6 68.6C247.2 66 244.4 64.75 241 64.75C236.6 64.75 233.3 66.9 233.3 70.3C233.3 74 237 75.4 241 76.2C245.4 77.1 249.1 78.7 249.1 82.6C249.1 86.1 245.6 88.25 241 88.25C237.4 88.25 234.3 86.9 232.8 84.2M261.5 55.75V80Q261.5 88.25 269 88.25M258.75 64.75H268.25M277.25 76.5H299.75A11.25 11.75 0 1 0 297.66 83.33M354.75 71.5A17.25 17.75 0 1 1 320.25 71.5A17.25 17.75 0 1 1 354.75 71.5M365.75 64.75V79A9.25 9.25 0 0 0 384.25 79M384.25 64.75V88.25M398.5 55.75V80Q398.5 88.25 406 88.25M395.75 64.75H405.25M417.5 52.75V88.25M427 76.5H449.5A11.25 11.75 0 1 0 447.41 83.33M461.5 55.75V80Q461.5 88.25 469 88.25M458.75 64.75H468.25" stroke="currentColor" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.OESTE_TREBOL = trebol;

  /* ---------- Utilidades ---------- */
  function norm(s) { return (s || "").toString().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").trim(); }
  function esc(s) { return (s == null ? "" : String(s)).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cat(id) { for (var i = 0; i < D.categorias.length; i++) if (D.categorias[i].id === id) return D.categorias[i]; return { id: id, nombre: id, corto: id }; }
  function local(id) { for (var i = 0; i < D.locales.length; i++) if (D.locales[i].id === id) return D.locales[i]; return null; }
  function plantaTxt(p) { return p === "PA" ? "Primer piso" : "Planta baja"; }
  var DIAS = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];
  var DIAS_LARGO = { lun: "Lunes", mar: "Martes", mie: "Miércoles", jue: "Jueves", vie: "Viernes", sab: "Sábado", dom: "Domingo" };
  function aMin(h) { var p = h.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function hhmm(h) { return h === "00:00" ? "00:00" : h; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  // Horario de un día concreto, considerando fechas especiales.
  function franja(l, fecha) {
    var f = iso(fecha);
    var esp = (l.especiales || []).concat(D.centro.especiales || []);
    for (var i = 0; i < esp.length; i++) {
      if (esp[i].fecha === f) return esp[i].cerrado ? { cerrado: true, nota: esp[i].nota } : { abre: esp[i].abre, cierra: esp[i].cierra, nota: esp[i].nota };
    }
    var h = l.horarios[DIAS[fecha.getDay()]];
    return h ? { abre: h[0], cierra: h[1] } : { cerrado: true };
  }
  function intervalo(fr) {
    if (!fr || fr.cerrado) return null;
    var a = aMin(fr.abre), c = aMin(fr.cierra);
    if (c <= a) c += 1440;
    return [a, c];
  }
  function estado(l, ahora) {
    ahora = ahora || new Date();
    var m = ahora.getHours() * 60 + ahora.getMinutes();
    var ayer = new Date(ahora); ayer.setDate(ayer.getDate() - 1);
    var iAyer = intervalo(franja(l, ayer));
    if (iAyer && iAyer[1] > 1440 && m < iAyer[1] - 1440) {
      return { abierto: true, pronto: iAyer[1] - 1440 - m <= 60, texto: "Abierto · cierra " + hhmm(franja(l, ayer).cierra) };
    }
    var hoy = franja(l, ahora), iHoy = intervalo(hoy);
    if (iHoy && m >= iHoy[0] && m < iHoy[1]) return { abierto: true, pronto: iHoy[1] - m <= 60, texto: "Abierto · cierra " + hhmm(hoy.cierra) };
    if (iHoy && m < iHoy[0]) return { abierto: false, texto: "Cerrado · abre a las " + hoy.abre };
    for (var k = 1; k <= 7; k++) {
      var d = new Date(ahora); d.setDate(d.getDate() + k);
      var fr = franja(l, d);
      if (!fr.cerrado) return { abierto: false, texto: "Cerrado · abre " + (k === 1 ? "mañana" : DIAS_LARGO[DIAS[d.getDay()]].toLowerCase()) + " " + fr.abre };
    }
    return { abierto: false, texto: "Cerrado" };
  }
  function estadoHTML(l) {
    var e = estado(l);
    return '<span class="estado" data-abierto="' + e.abierto + '"' + (e.pronto ? ' data-pronto="true"' : "") + ">" + esc(e.texto) + "</span>";
  }
  function abiertos() { var n = 0; D.locales.forEach(function (l) { if (estado(l).abierto) n++; }); return n; }
  function buscar(q, lista) {
    var t = norm(q); if (!t) return lista || D.locales;
    return (lista || D.locales).filter(function (l) {
      var hay = norm(l.nombre + " " + (l.rubro || "") + " " + cat(l.categoria).nombre + " " + l.ubicacion.local);
      return t.split(" ").every(function (w) { return hay.indexOf(w) > -1; });
    });
  }
  window.OESTE_UTIL = { estado: estado, estadoHTML: estadoHTML, cat: cat, local: local, norm: norm, esc: esc, buscar: buscar, plantaTxt: plantaTxt, I: I, franja: franja };

  /* ---------- Header, menú y footer ---------- */
  var PAGINAS = [
    ["marcas.html", "Marcas y locales"],
    ["promociones.html", "Promociones"],
    ["gastronomia.html", "Gastronomía"],
    ["entretenimiento.html", "Entretenimiento"],
    ["mapa.html", "Mapa"],
    ["preguntas.html", "Preguntas"],
    ["contacto.html", "Contacto"]
  ];
  var actual = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function links(cls) {
    return PAGINAS.map(function (p) { return '<a href="' + p[0] + '"' + (cls ? ' class="' + cls + '"' : "") + (actual === p[0] ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; }).join("");
  }
  function montarHeader() {
    var tono = document.body.getAttribute("data-header") || "blanco";
    var h = document.createElement("div");
    h.innerHTML =
      '<a class="skip" href="#contenido">Saltar al contenido</a>' +
      '<header class="top"' + (tono !== "blanco" ? ' data-tono="' + tono + '"' : "") + '><div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="Oeste Outlet, inicio">' + LOGO + "</a>" +
      '<nav class="nav" aria-label="Principal">' + links() + "</nav>" +
      '<a class="btn btn--claro" href="contacto.html#llegar">' + I.pin + "Cómo llegar</a>" +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span></span><b class="sr-only">Abrir menú</b></button>' +
      "</div></header>" +
      '<div class="menu" id="menu" aria-hidden="true"><nav aria-label="Menú">' + '<a href="index.html"' + (actual === "index.html" ? ' aria-current="page"' : "") + ">Inicio</a>" + links() + "</nav>" +
      '<div class="menu__pie"><span>' + esc(D.centro.direccion) + ", " + esc(D.centro.zona) + '</span><a class="btn btn--claro" href="contacto.html#llegar">' + I.pin + "Cómo llegar</a></div></div>" +
      '<nav class="barra-movil" aria-label="Accesos rápidos">' +
      '<a href="marcas.html"' + (actual === "marcas.html" ? ' aria-current="page"' : "") + ">" + I.lupa + "<span>Locales</span></a>" +
      '<a href="mapa.html"' + (actual === "mapa.html" ? ' aria-current="page"' : "") + ">" + I.mapa + "<span>Mapa</span></a>" +
      '<a class="barra-movil__llegar" href="' + esc(D.centro.mapsUrl) + '" target="_blank" rel="noopener">' + I.pin + "<span>Cómo llegar</span></a></nav>";
    while (h.firstChild) document.body.insertBefore(h.firstChild, document.body.firstChild);

    var top = $(".top"), btn = $(".menu-btn"), menu = $("#menu");
    btn.addEventListener("click", function () {
      var abierto = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!abierto));
      $("b", btn).textContent = abierto ? "Abrir menú" : "Cerrar menú";
      menu.classList.toggle("is-abierto", !abierto);
      menu.setAttribute("aria-hidden", String(abierto));
      document.body.classList.toggle("menu-abierto", !abierto);
      document.body.classList.toggle("bloqueado", !abierto);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { btn.click(); btn.focus(); } });

    var ultimo = 0, barra = $(".barra-movil");
    function alScroll() {
      var y = window.scrollY;
      barra.classList.toggle("is-visible", y > window.innerHeight * 0.6 && !document.body.classList.contains("menu-abierto"));
      top.classList.toggle("is-solida", y > 40);
      top.classList.toggle("is-oculta", y > 420 && y > ultimo && !document.body.classList.contains("menu-abierto"));
      ultimo = y;
    }
    window.addEventListener("scroll", alScroll, { passive: true });
    alScroll();
  }
  function montarFooter() {
    var f = document.createElement("footer");
    f.className = "pie g-amarillo";
    f.innerHTML =
      '<div class="wrap"><div class="pie__arriba">' +
      '<div><a class="logo" href="index.html" aria-label="Oeste Outlet, inicio">' + LOGO + "</a>" +
      '<p class="pie__bajada">' + esc(D.centro.bajada) + ".</p>" +
      '<a class="pie__dir" href="' + esc(D.centro.mapsUrl) + '" target="_blank" rel="noopener">' + I.pin + "<span>" + esc(D.centro.direccion) + "<br>" + esc(D.centro.zona) + '</span><span class="sr-only"> (abre Google Maps)</span></a></div>' +
      '<div><h2>Visitá</h2><ul><li><a href="marcas.html">Marcas y locales</a></li><li><a href="gastronomia.html">Gastronomía</a></li><li><a href="entretenimiento.html">Entretenimiento</a></li><li><a href="mapa.html">Mapa del shopping</a></li></ul></div>' +
      '<div><h2>Información</h2><ul><li><a href="promociones.html">Promociones</a></li><li><a href="preguntas.html">Preguntas frecuentes</a></li><li><a href="contacto.html">Contacto</a></li><li><a href="contacto.html#llegar">Cómo llegar</a></li></ul></div>' +
      '<div><h2>Seguinos</h2><ul>' + D.centro.redes.map(function (r) { return '<li><a class="pie__red" href="' + esc(r.url) + '" rel="noopener" target="_blank" aria-label="' + esc(r.red) + " " + esc(r.usuario) + '">' + (r.red === "Instagram" ? I.ig : "") + "<span>" + esc(r.usuario.replace(/^@/, "")) + "</span></a></li>"; }).join("") + "</ul></div>" +
      '</div><div class="pie__legal"><span>© 2026 Oeste Outlet</span><span>Horarios, ubicaciones y promociones marcados como muestra se confirman con cada local.</span><a class="pie__credito" href="https://www.instagram.com/wibrastudio" target="_blank" rel="noopener">Sitio web desarrollado por <b>WIBRA STUDIO</b></a></div>' +
      '<p class="pie__lema revela-lema" aria-hidden="true">' + "Todo tuyo.".split("").map(function (ch, i) { return '<span style="--i:' + i + '">' + (ch === " " ? "&nbsp;" : ch) + "</span>"; }).join("") + "</p></div>";
    document.body.appendChild(f);
  }

  /* ---------- Renders reutilizables ---------- */
  function renderMuro(el) {
    var lista = D.locales.filter(function (l) { return l.destacado && l.categoria !== "gastronomia" && l.categoria !== "entretenimiento"; });
    el.innerHTML = lista.map(function (l) {
      var ab = estado(l).abierto;
      return '<li><a href="marcas.html#' + l.id + '" data-abierto="' + ab + '">' + esc(l.nombre) + "<small>" + esc(cat(l.categoria).nombre) + " · " + (ab ? "Abierto ahora" : "Cerrado ahora") + "</small></a></li>";
    }).join("");
    montarEtiquetaMuro(el);
  }
  /* Etiqueta que sigue al cursor sobre el muro: rubro y si está abierto, sin tapar la línea de abajo */
  function montarEtiquetaMuro(el) {
    var pill = document.createElement("div");
    pill.className = "muro-pill"; pill.setAttribute("aria-hidden", "true"); pill.innerHTML = "<span></span>";
    document.body.appendChild(pill);
    var txt = pill.firstChild, x = 0, y = 0, tx = 0, ty = 0, raf = null;
    function mover() {
      x += (tx - x) * 0.25; y += (ty - y) * 0.25;
      pill.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      raf = (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) ? requestAnimationFrame(mover) : null;
    }
    function mostrar(a, px, py, saltar) {
      txt.textContent = $("small", a).textContent;
      pill.setAttribute("data-abierto", a.getAttribute("data-abierto"));
      tx = px; ty = py;
      if (saltar || !pill.classList.contains("is-on")) { x = tx; y = ty; pill.style.transform = "translate3d(" + x + "px," + y + "px,0)"; }
      else if (!raf) raf = requestAnimationFrame(mover);
      pill.classList.add("is-on");
    }
    var fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fino) {
      el.addEventListener("pointermove", function (e) {
        var a = e.target.closest("a"); if (!a) return;
        if (!pill.classList.contains("is-on")) mostrar(a, e.clientX + 16, e.clientY + 22);
        else { tx = e.clientX + 16; ty = e.clientY + 22; if (!raf) raf = requestAnimationFrame(mover); }
      });
      el.addEventListener("pointerover", function (e) { var a = e.target.closest("a"); if (a && pill.classList.contains("is-on")) { txt.textContent = $("small", a).textContent; pill.setAttribute("data-abierto", a.getAttribute("data-abierto")); } });
      el.addEventListener("pointerout", function (e) { var a = e.target.closest("a"); if (a && !a.contains(e.relatedTarget) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".muro a"))) pill.classList.remove("is-on"); });
    }
    el.addEventListener("focusin", function (e) { var a = e.target.closest("a"); if (!a) return; var r = a.getBoundingClientRect(); mostrar(a, r.left, r.bottom + 6, true); });
    el.addEventListener("focusout", function () { pill.classList.remove("is-on"); });
    window.addEventListener("scroll", function () { if (!fino) pill.classList.remove("is-on"); }, { passive: true });
  }
  /* Logo de la marca: el archivo si existe; si no, un monograma provisorio */
  function iniciales(n) {
    var p = n.replace(/[^\wÀ-ÿ\s]/g, "").split(/[\s/]+/).filter(Boolean);
    return (p.length > 1 ? p[0][0] + p[1][0] : p[0].slice(0, 2)).toUpperCase();
  }
  function logoHTML(l, tam) {
    var cls = "marca-logo" + (tam ? " marca-logo--" + tam : "") + (l.logoColor === "blanco" ? " marca-logo--invertido" : l.logoColor === "blanco-con-fondo" ? " marca-logo--negativo" : "");
    if (l.logo) return '<span class="' + cls + '"><img src="' + esc(l.logo) + '" alt=""' + (l.logoEscala ? ' data-escala="' + l.logoEscala + '"' : "") + (tam ? "" : ' loading="lazy"') + ' decoding="async"></span>';
    return '<span class="' + cls + ' marca-logo--txt" data-cat="' + esc(l.categoria) + '" aria-hidden="true">' + esc(iniciales(l.nombre)) + "</span>";
  }
  // Equilibrio óptico: todos los logos ocupan una superficie parecida dentro del recuadro
  // (los alargados usan todo el ancho, los cuadrados no se ven gigantes).
  function equilibrarLogo(img) {
    var r = img.naturalWidth / img.naturalHeight; if (!r) return;
    var ALTO = 0.6, AREA = 0.25; // recuadro interno de 1 x 0.6
    var escala = +img.getAttribute("data-escala") || 1; // logoEscala en los datos: agranda un logo puntual
    // con escala, el logo puede ocupar también el margen interno del recuadro (sin agrandar el recuadro)
    var w = Math.min(escala > 1 ? 1.15 : 1, ALTO * r * (escala > 1 ? 1.15 : 1), Math.sqrt(AREA * r) * escala);
    if (escala > 1) {
      img.style.maxWidth = "none";
      // tope de alto: el interior del recuadro (8:5), para que el recuadro no crezca
      var c = img.parentNode, cs = getComputedStyle(c);
      var anchoInt = c.offsetWidth - parseFloat(cs.borderLeftWidth) * 2 - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var altoInt = c.offsetWidth * 5 / 8 - parseFloat(cs.borderTopWidth) * 2 - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (anchoInt > 0 && altoInt > 0) w = Math.min(w, (altoInt * r) / anchoInt);
    }
    img.style.width = (w * 100).toFixed(1) + "%";
  }
  document.addEventListener("load", function (e) {
    var t = e.target; if (t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("marca-logo")) equilibrarLogo(t);
  }, true);
  function filaLocal(l, conPlanta) {
    var sub = (l.rubro || cat(l.categoria).nombre) + (conPlanta ? " · " + plantaTxt(l.ubicacion.planta) + (/^isla$/i.test(l.ubicacion.local) ? ", en una isla" : ", local " + l.ubicacion.local) : "");
    return '<li><a href="marcas.html#' + l.id + '"><span class="d4">' + esc(l.nombre) + "</span><small>" + esc(sub) + "</small>" + estadoHTML(l) + "</a></li>";
  }
  function renderLista(el) {
    var c = el.getAttribute("data-cat");
    el.innerHTML = D.locales.filter(function (l) { return l.categoria === c; }).map(function (l) { return filaLocal(l, el.hasAttribute("data-planta")); }).join("");
  }
  // Categorías de una promo: las que se eligen en el panel; si no hay, las de sus marcas. Sin ninguna, vale para todo el shopping.
  function catsPromo(p) {
    if (p.categorias && p.categorias.length) return p.categorias.slice();
    var cs = [];
    (p.marcas || []).forEach(function (id) { var l = local(id); if (l && cs.indexOf(l.categoria) < 0) cs.push(l.categoria); });
    return cs.length ? cs : ["general"];
  }
  function renderPromos(el) {
    var lim = +el.getAttribute("data-limit") || D.promos.length;
    var esLink = el.hasAttribute("data-links");
    el.innerHTML = D.promos.slice(0, lim).map(function (p) {
      var tag = esLink ? "a" : "article";
      var ls = (p.marcas || []).map(local).filter(Boolean);
      var vig = p.vigencia || (p.hasta ? "hasta el " + p.hasta.split("-").reverse().slice(0, 2).join("/") : "a confirmar");
      // Logos de las marcas adheridas al pie, chicos (máximo 6 y "+N")
      var logos = ls.length ? '<div class="promo__logos"><span class="sr-only">Marcas: ' + esc(ls.map(function (l) { return l.nombre; }).join(", ")) + "</span>" +
        ls.slice(0, 6).map(function (l) { return logoHTML(l, "promo").replace('<span class="', '<span title="' + esc(l.nombre) + '" class="'); }).join("") +
        (ls.length > 6 ? '<span class="promo__mas" aria-hidden="true">+' + (ls.length - 6) + "</span>" : "") + "</div>" : "";
      return "<" + tag + ' class="promo promo--' + p.color + '" id="promo-' + p.id + '" data-cats="' + esc(catsPromo(p).join(" ")) + '"' + (esLink ? ' href="promociones.html#promo-' + p.id + '"' : "") + ">" +
        '<span class="promo__hoja" aria-hidden="true"></span>' +
        '<div style="display:grid;gap:18px"><h3 class="d3">' + esc(p.titulo) + "</h3><p>" + esc(p.detalle) + "</p></div>" +
        '<div class="promo__base"><div class="promo__pie"><span>Vigencia: ' + esc(vig) + "</span>" + (p.ejemplo ? '<span class="muestra">Ejemplo · a confirmar</span>' : "") + "</div>" + logos + "</div></" + tag + ">";
    }).join("");
  }
  function renderAbiertos() {
    var n = abiertos();
    $$(".estado[data-abiertos]").forEach(function (el) { // solo los contadores, no el chip "Abiertos ahora" del directorio
      el.setAttribute("data-abierto", String(n > 0));
      el.textContent = n > 0 ? n + " locales abiertos ahora" : "Todos los locales están cerrados ahora";
    });
    $$("[data-estado-de]").forEach(function (el) { var l = local(el.getAttribute("data-estado-de")); if (l) el.outerHTML = estadoHTML(l); });
  }

  /* ---------- Buscador con sugerencias ---------- */
  function montarBuscador(form) {
    var input = $("input", form), sug = $(".sugerencias", form), sel = -1, items = [];
    if (!sug) return;
    function pintar() {
      var q = input.value.trim();
      if (!q) { sug.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
      items = buscar(q).slice(0, 6);
      sel = -1;
      sug.innerHTML = items.length ? items.map(function (l, i) {
        return '<a role="option" id="sug-' + i + '" href="marcas.html#' + l.id + '"><span><b>' + esc(l.nombre) + "</b><small>" + esc(cat(l.categoria).nombre) + " · " + plantaTxt(l.ubicacion.planta) + "</small></span>" + estadoHTML(l) + "</a>";
      }).join("") : '<p class="vacio">No encontramos “' + esc(q) + '”. Probá con otra marca o rubro.</p>';
      sug.hidden = false; input.setAttribute("aria-expanded", "true");
    }
    function marcar() {
      $$("a", sug).forEach(function (a, i) { a.setAttribute("aria-selected", String(i === sel)); });
      if (sel > -1) input.setAttribute("aria-activedescendant", "sug-" + sel); else input.removeAttribute("aria-activedescendant");
    }
    input.addEventListener("input", pintar);
    input.addEventListener("focus", pintar);
    input.addEventListener("keydown", function (e) {
      if (sug.hidden) return;
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, items.length - 1); marcar(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, -1); marcar(); }
      else if (e.key === "Escape") { sug.hidden = true; input.setAttribute("aria-expanded", "false"); }
      else if (e.key === "Enter" && sel > -1) { e.preventDefault(); location.href = "marcas.html#" + items[sel].id; }
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) { sug.hidden = true; input.setAttribute("aria-expanded", "false"); } });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (items.length === 1) location.href = "marcas.html#" + items[0].id;
      else location.href = "marcas.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  /* ---------- Ficha de local (panel) ---------- */
  var ficha, fichaOrigen;
  function montarFicha() {
    ficha = document.createElement("div");
    ficha.className = "ficha";
    ficha.innerHTML = '<button class="ficha__fondo" type="button" tabindex="-1" aria-label="Cerrar ficha"></button><div class="ficha__panel" role="dialog" aria-modal="true" aria-labelledby="ficha-titulo" tabindex="-1"></div>';
    document.body.appendChild(ficha);
    $(".ficha__fondo", ficha).addEventListener("click", cerrarFicha);
    ficha.addEventListener("keydown", function (e) {
      if (e.key === "Escape") cerrarFicha();
      if (e.key === "Tab") {
        var f = $$("a[href], button:not([tabindex='-1'])", $(".ficha__panel", ficha));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
  function abrirFicha(id, origen) {
    var l = local(id); if (!l) return;
    if (!ficha) montarFicha();
    fichaOrigen = origen || document.activeElement;
    var c = cat(l.categoria);
    var tono = l.categoria === "gastronomia" ? "g-naranja" : l.categoria === "entretenimiento" ? "g-tinta" : "g-amarillo";
    var hoy = DIAS[new Date().getDay()];
    var orden = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];
    var filas = orden.map(function (d) {
      var h = l.horarios[d];
      return "<tr" + (d === hoy ? ' aria-current="date"' : "") + '><th scope="row">' + DIAS_LARGO[d] + (d === hoy ? " (hoy)" : "") + "</th><td>" + (h ? h[0] + " a " + h[1] + " h" : "Cerrado") + "</td></tr>";
    }).join("");
    var hoyF = new Date(), prox = (l.especiales || []).concat(D.centro.especiales || []).filter(function (e) {
      var d = new Date(e.fecha + "T12:00:00"); var diff = (d - hoyF) / 864e5; return diff > -1 && diff < 45;
    });
    var esp = prox.length ? '<div style="display:grid;gap:10px"><h3 class="tag">Horarios especiales</h3><table class="semana"><tbody>' + prox.map(function (e) {
      var d = new Date(e.fecha + "T12:00:00");
      return '<tr><th scope="row">' + esc(e.nota) + " · " + d.getDate() + "/" + (d.getMonth() + 1) + "</th><td>" + (e.cerrado ? "Cerrado" : e.abre + " a " + e.cierra + " h") + "</td></tr>";
    }).join("") + "</tbody></table></div>" : "";
    $(".ficha__panel", ficha).innerHTML =
      '<div class="ficha__cabeza ' + tono + '"><button class="ficha__cerrar" type="button" aria-label="Cerrar ficha">' + I.cerrar + "</button>" +
      logoHTML(l, "grande") + '<h2 class="d2" id="ficha-titulo">' + esc(l.nombre) + '</h2><span class="tag">' + esc(c.nombre) + (l.rubro ? " · " + esc(l.rubro) : "") + "</span></div>" +
      '<div class="ficha__cuerpo">' +
      '<div class="ficha__estado">' + estadoHTML(l) + "</div>" +
      (l.aConfirmar ? '<span class="muestra" style="justify-self:start">' + (l.logo ? "Horarios y ubicación" : "Horarios, ubicación y logo") + " de muestra · a confirmar</span>" : "") +
      '<div class="ficha__ubi"><div class="caja"><b>Planta</b><span>' + plantaTxt(l.ubicacion.planta) + '</span></div><div class="caja"><b>Local</b><span>' + esc(l.ubicacion.local) + "</span></div>" +
        '<div class="caja caja--ancha"><b>Teléfono</b>' + (l.telefono ? '<a href="tel:' + esc(l.telefono.replace(/[^\d+]/g, "")) + '">' + esc(l.telefono) + "</a>" : '<span class="caja__pendiente">A confirmar</span>') + "</div></div>" +
      '<div style="display:grid;gap:10px"><h3 class="tag">Horarios de atención</h3><table class="semana"><tbody>' + filas + "</tbody></table></div>" + esp +
      '<div class="acciones">' + (l.web ? '<a class="btn" href="' + esc(l.web) + '" target="_blank" rel="noopener">' + esc(l.webTexto || "Sitio oficial") + "</a>" : "") +
        '<a class="btn' + (l.web ? " btn--linea" : "") + '" href="mapa.html?local=' + l.id + '">' + I.mapa + 'Ver en el mapa</a><a class="btn btn--linea" href="contacto.html#llegar">Cómo llegar</a></div>' +
      "</div>";
    $(".ficha__cerrar", ficha).addEventListener("click", cerrarFicha);
    ficha.classList.add("is-abierta");
    document.body.classList.add("bloqueado");
    if (location.hash !== "#" + l.id) history.replaceState(null, "", "#" + l.id);
    setTimeout(function () { $(".ficha__cerrar", ficha).focus(); }, 60);
  }
  function cerrarFicha() {
    if (!ficha || !ficha.classList.contains("is-abierta")) return;
    ficha.classList.remove("is-abierta");
    document.body.classList.remove("bloqueado");
    history.replaceState(null, "", location.pathname + location.search);
    if (fichaOrigen && fichaOrigen.focus) fichaOrigen.focus();
  }
  window.OESTE_FICHA = { abrir: abrirFicha, cerrar: cerrarFicha };

  /* ---------- Directorio ---------- */
  function montarDirectorio(root) {
    var params = new URLSearchParams(location.search);
    var estadoUI = { q: params.get("q") || "", cat: params.get("cat") || "todas", abiertos: false };
    var input = $("#filtro-q"), chips = $("#filtro-cat"), lista = $("#directorio"), resumen = $("#resumen-n");
    input.value = estadoUI.q;
    chips.innerHTML = '<button class="chip" type="button" data-cat="todas">Todas</button>' + D.categorias.map(function (c) { return '<button class="chip" type="button" data-cat="' + c.id + '">' + esc(c.nombre) + "</button>"; }).join("") + '<button class="chip" type="button" data-abiertos>Abiertos ahora</button>';
    function pintar() {
      $$("[data-cat]", chips).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === estadoUI.cat)); });
      $("[data-abiertos]", chips).setAttribute("aria-pressed", String(estadoUI.abiertos));
      var res = buscar(estadoUI.q).filter(function (l) { return (estadoUI.cat === "todas" || l.categoria === estadoUI.cat) && (!estadoUI.abiertos || estado(l).abierto); });
      resumen.textContent = res.length === 1 ? "1 local" : res.length + " locales";
      if (!res.length) {
        lista.innerHTML = '<div class="vacio-grande"><p class="d3">Nada por acá</p><p class="texto">No hay locales que coincidan con tu búsqueda. Probá con otra marca o sacá algún filtro.</p><button class="btn btn--linea" type="button" id="limpiar">Ver todos los locales</button></div>';
        $("#limpiar").addEventListener("click", function () { estadoUI = { q: "", cat: "todas", abiertos: false }; input.value = ""; pintar(); sync(); });
        return;
      }
      var html = "";
      D.categorias.forEach(function (c) {
        var g = res.filter(function (l) { return l.categoria === c.id; });
        if (!g.length) return;
        html += '<section class="grupo" aria-labelledby="g-' + c.id + '"><h2 class="d3" id="g-' + c.id + '">' + esc(c.nombre) + "</h2><ul>" + g.map(function (l) {
          return '<li><button class="fila" type="button" data-local="' + l.id + '" aria-haspopup="dialog">' + logoHTML(l) + '<span class="fila__nombre">' + esc(l.nombre) + '</span><span class="fila__dato fila__dato--cat">' + esc(l.rubro || "") + '</span><span class="fila__dato fila__dato--ubi">' + plantaTxt(l.ubicacion.planta) + " · " + esc(l.ubicacion.local) + "</span>" + estadoHTML(l) + '<span class="fila__ir" aria-hidden="true">' + I.flecha + "</span></button></li>";
        }).join("") + "</ul></section>";
      });
      lista.innerHTML = html;
    }
    function sync() {
      var p = new URLSearchParams();
      if (estadoUI.q) p.set("q", estadoUI.q);
      if (estadoUI.cat !== "todas") p.set("cat", estadoUI.cat);
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash);
    }
    input.addEventListener("input", function () { estadoUI.q = input.value; pintar(); sync(); });
    $("#form-filtro").addEventListener("submit", function (e) { e.preventDefault(); });
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-abiertos")) estadoUI.abiertos = !estadoUI.abiertos; else estadoUI.cat = b.getAttribute("data-cat");
      pintar(); sync();
    });
    lista.addEventListener("click", function (e) { var b = e.target.closest("[data-local]"); if (b) abrirFicha(b.getAttribute("data-local"), b); });
    pintar();
    function porHash() { var id = location.hash.slice(1); if (id && local(id)) abrirFicha(id); }
    window.addEventListener("hashchange", porHash);
    porHash();
  }

  /* ---------- Promociones: filtro por categoría ---------- */
  function montarFiltroPromos() {
    // El aviso general de "contenido de ejemplo" se va cuando hay al menos una promo real
    var hayReales = D.promos.some(function (p) { return !p.ejemplo; });
    $$("[data-aviso-ejemplo]").forEach(function (el) { el.style.display = hayReales ? "none" : ""; });
    var chips = $("#filtro-promos"), grid = $("#promos-todas"); if (!chips || !grid) return;
    var usadas = {};
    D.promos.forEach(function (p) { catsPromo(p).forEach(function (c) { usadas[c] = true; }); });
    var opciones = D.categorias.filter(function (c) { return usadas[c.id]; }).map(function (c) { return [c.id, c.nombre]; });
    if (usadas.general) opciones.push(["general", "Todo el shopping"]);
    if (opciones.length < 2) { chips.style.display = "none"; return; }
    chips.innerHTML = '<button class="chip" type="button" data-c="" aria-pressed="true">Todas</button>' + opciones.map(function (o) { return '<button class="chip" type="button" data-c="' + o[0] + '" aria-pressed="false">' + esc(o[1]) + "</button>"; }).join("");
    chips.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var c = b.getAttribute("data-c");
      $$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      // style.display y no hidden: .promo tiene display:grid, que le gana al atributo
      $$(".promo", grid).forEach(function (p) { p.style.display = !c || (" " + p.getAttribute("data-cats") + " ").indexOf(" " + c + " ") > -1 ? "" : "none"; });
    });
  }

  /* ---------- Revelado del trébol (un solo momento por página) ---------- */
  function montarCrece() {
    var lema = $(".revela-lema");
    if (lema && "IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { lema.classList.add("is-visible"); io2.disconnect(); } }, { threshold: 0.4 });
      io2.observe(lema);
    } else if (lema) lema.classList.add("is-visible");
    var els = $$(".crece, .revela"); if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-visible"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -15% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- El trébol del hero gira apenas mientras bajás ---------- */
  function montarGiro() {
    var tr = $(".hero__trebol svg");
    if (!tr || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    var pendiente = false;
    function giro() {
      pendiente = false;
      var p = Math.min(window.scrollY / window.innerHeight, 1);
      tr.style.transform = p > 0 ? "rotate(" + (p * 16).toFixed(2) + "deg)" : "";
    }
    window.addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(giro); } }, { passive: true });
  }
  montarGiro();

  /* ---------- «Pasá a recorrerlo»: en desktop la pista avanza de costado con el scroll ---------- */
  function montarLugar() {
    var sec = $(".lugar"); if (!sec) return;
    var pista = $(".lugar__pista", sec), barra = $(".lugar__barra i", sec);
    var mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    var dist = 0, pendiente = false;
    function pintar() {
      pendiente = false;
      if (!sec.classList.contains("lugar--fijo")) return;
      var total = sec.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(Math.max(-sec.getBoundingClientRect().top / total, 0), 1) : 0;
      pista.style.transform = "translate3d(" + (-p * dist).toFixed(1) + "px,0,0)";
      barra.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    function medir() {
      sec.classList.toggle("lugar--fijo", mq.matches);
      if (!mq.matches) { sec.style.height = ""; pista.style.transform = ""; return; }
      dist = Math.max(pista.scrollWidth - window.innerWidth, 0);
      sec.style.height = (dist + window.innerHeight) + "px";
      pintar();
    }
    window.addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
    window.addEventListener("resize", medir);
    if (mq.addEventListener) mq.addEventListener("change", medir);
    $$("img", pista).forEach(function (im) { if (!im.complete) im.addEventListener("load", medir, { once: true }); });
    medir();
  }
  montarLugar();

  /* ---------- Red de seguridad de la entrada: nunca dejar el hero oculto ---------- */
  setTimeout(function () { $$(".entra").forEach(function (e) { e.classList.add("listo"); }); document.documentElement.classList.add("listo"); }, 2200);

  /* ---------- Arranque ---------- */
  montarHeader();
  montarFooter();
  $$("[data-render='muro']").forEach(renderMuro);
  $$("[data-render='lista']").forEach(renderLista);
  $$("[data-render='promos']").forEach(renderPromos);
  $$("[data-trebol]").forEach(function (el) { el.innerHTML = trebol(el.getAttribute("data-trebol") === "tallo"); });
  renderAbiertos();
  $$("form.buscador").forEach(montarBuscador);
  if ($("#directorio")) montarDirectorio();
  montarFiltroPromos();
  montarCrece();
  // Enlaces a fichas desde páginas que no son el directorio: abren el panel en el lugar.
  if (!$("#directorio")) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="marcas.html#"]'); if (!a || e.metaKey || e.ctrlKey) return;
      var id = a.getAttribute("href").split("#")[1];
      if (local(id)) { e.preventDefault(); abrirFicha(id, a); }
    });
  }
  setInterval(renderAbiertos, 60000);
})();
