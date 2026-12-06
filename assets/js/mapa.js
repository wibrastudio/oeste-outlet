/* Oeste Outlet — plano interactivo, redibujado del cartel del shopping */
(function () {
  "use strict";
  var D = window.OESTE, U = window.OESTE_UTIL;
  var lienzo = document.getElementById("plano"), lista = document.getElementById("mapa-lista"), info = document.getElementById("mapa-info");
  var input = document.getElementById("mapa-q"), chipsCat = document.getElementById("mapa-cat");
  var st = { sel: null, q: "", cat: "" };
  var NS = "http://www.w3.org/2000/svg";

  /*
    Plano calcado del cartel del shopping, con la misma forma y orientación: planta baja vertical
    y el primer piso arriba a la derecha. Cada local es un polígono [[x, y], ...] medido sobre la
    foto del cartel; corregir() endereza la perspectiva de la foto.
    La clave es el número de local; para mover o sumar un local alcanza con editar esta tabla.
  */
  function R(x1, y1, x2, y2) { return [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]; }
  // Parte superior de un círculo, cortada por una línea horizontal (el 53, al fondo del pasillo)
  function arco(cx, cy, r, yCorte) {
    var a0 = Math.asin((yCorte - cy) / r), pts = [];
    for (var i = 0; i <= 24; i++) { var a = Math.PI - a0 + (Math.PI + 2 * a0) * i / 24; pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
    return pts;
  }
  var FORMAS = {
    "1": [[256, 684], [321, 684], [340, 704], [336, 714], [318, 722], [290, 725], [268, 720], [256, 708]],
    "2": R(256, 653, 321, 684), "3": R(256, 622, 321, 653), "4": R(256, 588, 321, 622), "5": R(256, 559, 321, 588), "6": R(256, 515, 321, 559),
    "7": R(252, 472, 319, 511),
    "8": [[238, 434], [306, 434], [316, 456], [317, 472], [240, 472]],
    "9": [[236, 407], [296, 407], [306, 434], [238, 434]],
    "10": [[228, 268], [315, 268], [315, 330], [292, 342], [280, 365], [280, 401], [228, 401]],
    "12": R(315, 266, 348, 330),
    "13": [[348, 268], [398, 268], [398, 280], [448, 280], [448, 361], [380, 361], [362, 336], [348, 330]],
    "15": [[385, 361], [455, 361], [455, 451], [415, 451], [415, 438], [377, 438], [377, 395]],
    "17": R(377, 440, 415, 488),
    "18": [[360, 505], [382, 505], [382, 531], [396, 531], [396, 559], [362, 559]],
    "19": R(362, 559, 396, 588), "20": R(364, 588, 424, 625),
    "21": [[366, 625], [424, 625], [424, 666], [369, 666]],
    "22": [[369, 668], [556, 668], [556, 688], [568, 688], [568, 726], [388, 726]],
    "23": [[384, 728], [499, 728], [499, 768], [394, 768]],
    "24": [[394, 770], [469, 770], [469, 828], [408, 828]],
    "26": R(406, 830, 471, 875), "27a": R(405, 879, 449, 902), "27b": R(405, 903, 463, 933),
    "28": [[407, 935], [443, 935], [443, 988], [418, 988]], "41": R(444, 935, 463, 988),
    "29": [[418, 990], [468, 990], [468, 1006], [460, 1020], [443, 1026], [426, 1020], [418, 1006]],
    "30": R(431, 1076, 468, 1157),
    "31": [[284, 1096], [431, 1096], [431, 1165], [349, 1168], [347, 1192], [285, 1199], [272, 1192], [272, 1120], [284, 1110]],
    "32": R(271, 1059, 365, 1090), "33": R(268, 1027, 368, 1056), "34": R(265, 994, 374, 1024),
    "35": R(259, 957, 374, 990), "36": R(271, 930, 374, 955), "37": R(331, 874, 371, 927),
    "38": [[262, 824], [262, 806], [270, 790], [285, 781], [300, 780], [371, 780], [371, 868], [299, 868], [299, 826]],
    "42": R(451, 879, 465, 902), "43": R(471, 770, 503, 828),
    "44": R(560, 958, 592, 1000), "45": R(562, 1003, 595, 1028),
    "46": R(505, 788, 578, 842),
    "49": [[534, 1075], [556, 1058], [593, 1062], [593, 1092], [546, 1092]],
    "50": [[560, 1031], [598, 1031], [598, 1062], [556, 1062]],
    "51": [[574, 641], [640, 641], [674, 1152], [600, 1152]],
    "52": [[471, 1102], [518, 1102], [516, 1143], [471, 1143]],
    "53": arco(335, 375, 55, 400),
    "54": [[412, 57], [572, 55], [585, 250], [545, 262], [522, 227], [447, 227], [447, 200], [415, 200]]
  };
  // Islas en los pasillos (locales sin número): se ubican por id del local
  var ISLAS = {
    "hola-canchera": R(382, 946, 398, 1022) // en el pasillo, frente a Ver (34) y 47 Street (35)
  };
  // Contorno del edificio en planta baja (el pasillo queda como fondo)
  var EDIFICIO = [[228, 267], [398, 267], [398, 280], [455, 280], [455, 451], [415, 451], [415, 490], [420, 503], [420, 531], [396, 531], [396, 588], [424, 588], [424, 668], [556, 668], [556, 688], [574, 688], [574, 641], [640, 641], [674, 1152], [600, 1152], [609, 1140], [540, 1140], [518, 1143], [471, 1143], [468, 1157], [431, 1158], [349, 1168], [347, 1192], [285, 1199], [272, 1192], [272, 1120], [284, 1110], [284, 1096], [271, 1090], [268, 1027], [265, 994], [259, 990], [259, 957], [271, 955], [271, 930], [331, 927], [331, 874], [299, 868], [299, 826], [262, 824], [258, 800], [258, 730], [262, 722], [256, 706], [256, 515], [254, 511], [252, 472], [238, 472], [236, 407], [228, 401]];
  // Servicios marcados en el cartel
  var SERVICIOS = [
    { t: "Baños", r: R(382, 505, 420, 530), c: "banos" }, { t: "Baños", r: R(540, 1096, 609, 1140), c: "banos" }, { t: "Baños", r: R(465, 62, 490, 96), c: "banos" },
    { t: "Escalera mecánica", r: R(333, 411, 351, 445), c: "escalera" }, { t: "Escalera mecánica", r: R(490, 1021, 503, 1049), c: "escalera" }, { t: "Escalera mecánica", r: R(497, 203, 514, 222), c: "escalera" }
  ];

  // La foto del cartel está tomada levemente de costado: se compensa el corrimiento hacia la derecha
  function corregir(p) { var k = 0.024 + (p[0] - 160) / 540 * 0.036; return [p[0] - (p[1] - 268) * k, p[1]]; }
  function cor(pts) { return pts.map(corregir); }
  function caja(pts) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    pts.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function d(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + "Z"; }
  function forma(l) { return l.ubicacion.local === "Isla" || /^isla$/i.test(l.ubicacion.local) ? ISLAS[l.id] : FORMAS[l.ubicacion.local]; }
  function esIsla(l) { return !FORMAS[l.ubicacion.local]; }

  function el(tag, attrs, txt) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt) e.textContent = txt;
    return e;
  }

  // Pictograma de baños (hombre | mujer) dibujado en una grilla de 24x24 y centrado en el rectángulo
  function iconoBanos(p) {
    var s = Math.min(p.w, p.h) * 0.82;
    var g = el("g", { class: "serv-ico", transform: "translate(" + (p.x + (p.w - s) / 2) + " " + (p.y + (p.h - s) / 2) + ") scale(" + s / 24 + ")", "aria-hidden": "true" });
    g.appendChild(el("circle", { cx: 6.5, cy: 4.2, r: 2.3 }));
    g.appendChild(el("path", { d: "M3.6 8.6Q3.6 7.4 4.8 7.4H8.2Q9.4 7.4 9.4 8.6V14.2H8.4V21.2Q8.4 22 7.6 22H7.2V14.8H5.8V22H5.4Q4.6 22 4.6 21.2V14.2H3.6Z" }));
    g.appendChild(el("rect", { x: 11.55, y: 2, width: 0.9, height: 20, rx: 0.45 }));
    g.appendChild(el("circle", { cx: 17.5, cy: 4.2, r: 2.3 }));
    g.appendChild(el("path", { d: "M16.1 7.4H18.9Q19.8 7.4 20.1 8.3L21.6 15.6H19.2V22H18.8Q18.1 22 18.1 21.2V15.6H16.9V21.2Q16.9 22 16.2 22H15.8V15.6H13.4L14.9 8.3Q15.2 7.4 16.1 7.4Z" }));
    return g;
  }

  // Nombres cortos para que entren en los locales chicos
  var CORTO = { "pigmento": "Pigmento", "carrousel": "Carrousel", "365-kioscos": "365", "xl-extra-large": "XL", "cristobal-colon": "Colón", "betos-lomitos": "Betos" };
  var ANCHO_LETRA = 0.56; // ancho medio de una letra, en proporción al tamaño de la fuente

  // Número (como en el cartel) y, debajo, el nombre del local con el tamaño más grande que entre
  function etiquetar(g, l, p, cx, cy) {
    var num = l.ubicacion.local, nombre = CORTO[l.id] || l.nombre, pal = nombre.split(" ");
    var fn = Math.min(13, p.h * 0.36, (p.w - 3) / (num.length * 0.62));
    var libre = p.h - fn - 7, opciones = [];
    // a) una línea horizontal
    opciones.push({ tipo: "h", lineas: [nombre], f: Math.min(9, (p.w - 4) / (nombre.length * ANCHO_LETRA), libre) });
    // b) dos líneas horizontales
    if (pal.length > 1) {
      var m = 1, mejor = 1e9;
      for (var i = 1; i < pal.length; i++) { var a = pal.slice(0, i).join(" ").length, b = pal.slice(i).join(" ").length; if (Math.max(a, b) < mejor) { mejor = Math.max(a, b); m = i; } }
      opciones.push({ tipo: "h", lineas: [pal.slice(0, m).join(" "), pal.slice(m).join(" ")], f: Math.min(9, (p.w - 4) / (mejor * ANCHO_LETRA), libre / 2.2) });
    }
    // c) vertical, a lo largo del local (locales angostos y altos)
    if (p.h > p.w) opciones.push({ tipo: "v", lineas: [nombre], f: Math.min(9, (libre - 2) / (nombre.length * ANCHO_LETRA), (p.w - 3) * 0.8) });
    var o = opciones.sort(function (x, y) { return y.f - x.f; })[0], f = Math.max(3.5, o.f);
    if (o.tipo === "h") {
      var alto = fn + 2 + o.lineas.length * f * 1.1, y = cy - alto / 2 + fn * 0.8;
      g.appendChild(el("text", { class: "num", x: cx, y: y, "text-anchor": "middle", "font-size": fn.toFixed(1) }, num));
      o.lineas.forEach(function (t, i) { g.appendChild(el("text", { class: "nom", x: cx, y: y + 2 + (i + 1) * f * 1.1, "text-anchor": "middle", "font-size": f.toFixed(1) }, t)); });
    } else {
      var yn = p.y + 3 + fn * 0.85, my = (yn + 3 + p.y + p.h) / 2;
      g.appendChild(el("text", { class: "num", x: cx, y: yn, "text-anchor": "middle", "font-size": fn.toFixed(1) }, num));
      g.appendChild(el("text", { class: "nom", x: cx, y: my + f * 0.35, "text-anchor": "middle", "font-size": f.toFixed(1), transform: "rotate(-90 " + cx.toFixed(1) + " " + my.toFixed(1) + ")" }, o.lineas[0]));
    }
  }

  function dibujar() {
    var ed = cor(EDIFICIO), pa = cor(FORMAS["54"]), bE = caja(ed), bP = caja(pa);
    var x0 = bE.x - 14, y0 = bP.y - 34, x1 = Math.max(bE.x + bE.w, bP.x + bP.w) + 14, y1 = bE.y + bE.h + 14;
    var svg = el("svg", { viewBox: [x0, y0, x1 - x0, y1 - y0].map(function (n) { return n.toFixed(1); }).join(" "), class: "plano", role: "group", "aria-label": "Plano del shopping: planta baja y primer piso" });
    // Rótulos de planta, como en el cartel
    svg.appendChild(el("text", { class: "rotulo", x: bP.x, y: bP.y - 12 }, "PRIMER PISO"));
    svg.appendChild(el("text", { class: "rotulo", x: bE.x, y: bE.y - 12 }, "PLANTA BAJA"));
    svg.appendChild(el("path", { class: "zona", d: d(ed) }));
    // Patio de comidas
    var pc = corregir([510, 940]);
    svg.appendChild(el("text", { class: "rotulo rotulo--chico", x: pc[0], y: pc[1], "text-anchor": "middle" }, "PATIO"));
    svg.appendChild(el("text", { class: "rotulo rotulo--chico", x: pc[0], y: pc[1] + 13, "text-anchor": "middle" }, "DE COMIDAS"));

    var ls = D.locales.filter(function (l) { return forma(l); });
    // El 53 (redondo, al fondo del pasillo) se dibuja encima de sus vecinos
    // y el 51 (largo, a la derecha) primero, para que no tape los locales chicos que lo tocan
    function orden(l) { return l.ubicacion.local === "53" ? 2 : l.ubicacion.local === "51" ? 0 : 1; }
    ls.sort(function (a, b) { return orden(a) - orden(b); });
    ls.forEach(function (l) {
      var pts = cor(forma(l)), p = caja(pts), isla = esIsla(l);
      var g = el("g", { class: "local cat-" + l.categoria + (isla ? " es-isla" : ""), tabindex: "0", role: "button", "data-id": l.id, "aria-label": l.nombre + (isla ? ", isla" : ", local " + l.ubicacion.local) });
      var tenue = (st.cat && l.categoria !== st.cat) || (st.q && U.buscar(st.q, [l]).length === 0);
      if (tenue) g.classList.add("is-tenue");
      if (st.sel === l.id) g.classList.add("is-activo");
      g.appendChild(el("title", {}, l.nombre + (isla ? " · isla" : " · local " + l.ubicacion.local)));
      g.appendChild(el("path", { class: "forma", d: d(pts) }));
      var cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      if (l.ubicacion.local === "53") cy += 4;
      if (l.ubicacion.local === "18") { var c18 = corregir([379, 545]); cx = c18[0]; cy = c18[1]; p = { x: cx - 16, y: cy - 14, w: 32, h: 28 }; } // debajo del baño
      if (isla) {
        // Isla: sin número, el nombre a lo largo de la isla
        var rot = p.h > p.w, largo = rot ? p.h : p.w, fs = Math.min(10, (largo - 6) / (l.nombre.length * 0.6));
        g.appendChild(el("text", { class: "nom", x: cx, y: cy + fs * 0.35, "text-anchor": "middle", "font-size": fs.toFixed(1), transform: rot ? "rotate(-90 " + cx + " " + cy + ")" : "" }, l.nombre));
      } else {
        etiquetar(g, l, p, cx, cy);
      }
      svg.appendChild(g);
    });
    SERVICIOS.forEach(function (s) {
      var p = caja(cor(s.r)), gs = el("g", {});
      gs.appendChild(el("title", {}, s.t));
      gs.appendChild(el("rect", { class: "serv serv--" + s.c, x: p.x, y: p.y, width: p.w, height: p.h, rx: 4 }));
      if (s.c === "banos") gs.appendChild(iconoBanos(p));
      svg.appendChild(gs);
    });
    lienzo.innerHTML = "";
    lienzo.appendChild(svg);
  }

  function pintarLista() {
    var ls = U.buscar(st.q).filter(function (l) { return !st.cat || l.categoria === st.cat; });
    lista.innerHTML = ls.length ? ls.map(function (l) {
      return '<li><button type="button" data-id="' + l.id + '" aria-pressed="' + (st.sel === l.id) + '"><span>' + U.esc(l.nombre) + "</span><small>" + (l.ubicacion.planta === "PA" ? "PA" : "PB") + " · " + U.esc(l.ubicacion.local) + "</small></button></li>";
    }).join("") : '<li style="padding:14px 6px">No hay locales con ese nombre.</li>';
  }

  function seleccionar(id, desdeLista) {
    var l = U.local(id); if (!l) return;
    st.sel = id;
    dibujar(); pintarLista();
    info.hidden = false;
    info.innerHTML = '<span class="tag">' + U.esc(U.cat(l.categoria).nombre) + '</span><p class="d3">' + U.esc(l.nombre) + "</p><p>" + U.plantaTxt(l.ubicacion.planta) + (/^isla$/i.test(l.ubicacion.local) ? " · En una isla" : " · Local " + U.esc(l.ubicacion.local)) + "</p>" + U.estadoHTML(l) + '<a class="btn btn--claro" href="marcas.html#' + l.id + '" style="justify-self:start;margin-top:6px">Ver ficha y horarios</a>';
    history.replaceState(null, "", "?local=" + id);
    // Si el local quedó fuera de la pantalla, se lleva el plano hasta él
    var act = lienzo.querySelector(".is-activo");
    if (desdeLista && act) {
      var r = act.getBoundingClientRect(), alto = window.innerHeight;
      if (r.top < 90 || r.bottom > alto - 20) act.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  chipsCat.innerHTML = '<button class="chip" type="button" data-c="" aria-pressed="true">Todos</button>' + D.categorias.map(function (c) { return '<button class="chip" type="button" data-c="' + c.id + '" aria-pressed="false">' + U.esc(c.corto) + "</button>"; }).join("");
  chipsCat.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    st.cat = b.getAttribute("data-c");
    Array.prototype.forEach.call(chipsCat.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    dibujar(); pintarLista();
  });
  input.addEventListener("input", function () { st.q = input.value; dibujar(); pintarLista(); });
  lista.addEventListener("click", function (e) { var b = e.target.closest("button[data-id]"); if (b) seleccionar(b.getAttribute("data-id"), true); });
  lienzo.addEventListener("click", function (e) { var g = e.target.closest(".local"); if (g) seleccionar(g.getAttribute("data-id")); });
  lienzo.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("local")) { e.preventDefault(); seleccionar(e.target.getAttribute("data-id")); var n = lienzo.querySelector('[data-id="' + e.target.getAttribute("data-id") + '"]'); if (n) n.focus(); } });

  var inicial = new URLSearchParams(location.search).get("local");
  dibujar(); pintarLista();
  if (inicial) seleccionar(inicial, true);
})();
