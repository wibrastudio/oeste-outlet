/* Oeste Outlet — plano interactivo, redibujado del cartel del shopping */
(function () {
  "use strict";
  var D = window.OESTE, U = window.OESTE_UTIL;
  var lienzo = document.getElementById("plano"), lista = document.getElementById("mapa-lista"), info = document.getElementById("mapa-info");
  var input = document.getElementById("mapa-q"), chipsPlanta = document.getElementById("mapa-planta"), chipsCat = document.getElementById("mapa-cat");
  var st = { planta: "PB", sel: null, q: "", cat: "" };
  var NS = "http://www.w3.org/2000/svg";

  /*
    Geometría tomada del cartel del shopping: cada local es [x1, y1, x2, y2] medido sobre el cartel
    (vertical, con los locales 10-12-13 arriba). Se gira 90° para que el plano entre apaisado en la página.
    La clave es el número de local; para mover o sumar un local alcanza con editar esta tabla.
  */
  var CARTEL = {
    PB: {
      "1": [518, 920, 582, 952], "2": [518, 893, 582, 920], "3": [518, 866, 582, 893], "4": [518, 838, 582, 866],
      "5": [518, 810, 582, 838], "6": [518, 775, 582, 808], "7": [518, 730, 582, 765], "8": [510, 700, 570, 728],
      "9": [510, 672, 565, 700], "10": [510, 545, 588, 665], "12": [590, 548, 622, 605], "13": [622, 555, 713, 640],
      "15": [648, 645, 713, 718], "17": [640, 708, 668, 738], "18": [617, 790, 645, 810], "19": [617, 810, 645, 838],
      "20": [617, 838, 668, 870], "21": [617, 870, 668, 905], "22": [625, 910, 795, 958], "23": [635, 965, 725, 995],
      "24": [655, 997, 700, 1050], "25": [640, 1055, 695, 1090], "27a": [640, 1095, 675, 1116], "27b": [640, 1118, 675, 1146],
      "28": [640, 1148, 658, 1190], "29": [640, 1192, 680, 1218], "30": [640, 1262, 675, 1330], "31": [505, 1270, 638, 1350],
      "32": [505, 1240, 595, 1268], "33": [505, 1213, 595, 1240], "34": [505, 1188, 595, 1213], "35": [505, 1160, 595, 1188],
      "36": [510, 1135, 595, 1160], "37": [568, 1088, 600, 1125], "38": [508, 998, 600, 1080], "41": [658, 1148, 680, 1190],
      "42": [676, 1095, 690, 1116], "43": [701, 1008, 727, 1042], "44": [770, 1180, 795, 1208], "45": [766, 1210, 795, 1234],
      "46": [728, 1020, 795, 1052], "49": [745, 1260, 787, 1286], "50": [760, 1236, 792, 1258], "51": [802, 895, 858, 1335],
      "52": [677, 1290, 725, 1326], "53": [568, 608, 645, 668]
    },
    PA: { "54": [700, 350, 846, 540] }
  };
  // Islas en los pasillos (locales sin número): se ubican por id del local
  var ISLAS = {
    PB: { "hola-canchera": [603, 1156, 632, 1217] } // en el pasillo, frente a Ver (34) y 47 Street (35)
  };
  // Servicios marcados en el cartel (baños y escaleras mecánicas)
  var SERVICIOS = {
    PB: [
      { t: "Baños", r: [632, 765, 670, 788], c: "banos" }, { t: "Baños", r: [738, 1290, 800, 1320], c: "banos" },
      { t: "Escalera", r: [596, 676, 618, 704], c: "escalera" }, { t: "Escalera", r: [698, 1218, 714, 1244], c: "escalera" }
    ],
    PA: [{ t: "Escalera", r: [762, 486, 784, 506], c: "escalera" }]
  };
  var OX = 500, OY = 540, ANCHO = 365, S = 1.15, MX = 30, MY = 70;
  // Pasa un rectángulo del cartel (vertical) al plano apaisado
  function caja(r) { return { x: MX + (r[1] - OY) * S, y: MY + (ANCHO - (r[2] - OX)) * S, w: (r[3] - r[1]) * S, h: (r[2] - r[0]) * S }; }

  function layout(planta) {
    var islas = ISLAS[planta] || {};
    function rect(l) { return CARTEL[planta][l.ubicacion.local] || islas[l.id]; }
    var ls = D.locales.filter(function (l) { return l.ubicacion.planta === planta && rect(l); });
    var pos = {};
    ls.forEach(function (l) {
      var r = rect(l);
      // El primer piso tiene un solo local: se muestra centrado y más grande
      pos[l.id] = planta === "PA" ? { x: 360, y: 90, w: 280, h: 330 } : caja(r);
    });
    return { locales: ls, pos: pos };
  }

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

  function dibujar() {
    var L = layout(st.planta);
    var svg = el("svg", { viewBox: "0 40 1000 480", class: "plano", role: "group", "aria-label": "Plano de " + U.plantaTxt(st.planta) });
    svg.appendChild(el("rect", { class: "zona", x: 10, y: 50, width: 980, height: 460, rx: 36 }));
    if (st.planta === "PB") {
      // Patio de comidas, donde lo marca el cartel
      var pc = caja([685, 1062, 800, 1258]);
      svg.appendChild(el("rect", { class: "patio", x: pc.x, y: pc.y, width: pc.w, height: pc.h, rx: 18 }));
      svg.appendChild(el("text", { class: "rotulo", x: pc.x + pc.w / 2, y: pc.y + pc.h / 2 - 4, "text-anchor": "middle" }, "PATIO"));
      svg.appendChild(el("text", { class: "rotulo", x: pc.x + pc.w / 2, y: pc.y + pc.h / 2 + 14, "text-anchor": "middle" }, "DE COMIDAS"));
    } else {
      svg.appendChild(el("text", { class: "rotulo", x: 500, y: 470, "text-anchor": "middle" }, "PRIMER PISO"));
    }
    (SERVICIOS[st.planta] || []).forEach(function (s) {
      var p = caja(s.r);
      if (st.planta === "PA") p = { x: 600, y: 386, w: 30, h: 24 };
      var gs = el("g", {});
      gs.appendChild(el("title", {}, s.t));
      gs.appendChild(el("rect", { class: "serv serv--" + s.c, x: p.x, y: p.y, width: p.w, height: p.h, rx: 6 }));
      if (s.c === "banos") gs.appendChild(iconoBanos(p));
      svg.appendChild(gs);
    });
    L.locales.forEach(function (l) {
      var p = L.pos[l.id];
      var g = el("g", { class: "local cat-" + l.categoria, tabindex: "0", role: "button", "data-id": l.id, "aria-label": l.nombre + (CARTEL[st.planta][l.ubicacion.local] ? ", local " + l.ubicacion.local : ", isla") });
      var tenue = (st.cat && l.categoria !== st.cat) || (st.q && U.buscar(st.q, [l]).length === 0);
      if (tenue) g.classList.add("is-tenue");
      if (st.sel === l.id) g.classList.add("is-activo");
      g.appendChild(el("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: Math.min(8, p.w / 4, p.h / 4) }));
      var cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      if (!CARTEL[st.planta][l.ubicacion.local]) {
        // Isla: sin número, se muestra el nombre (en dos líneas si no entra en una)
        var pal = l.nombre.split(" "), lineas = [l.nombre];
        if (pal.length > 1 && l.nombre.length * 6.4 > p.w - 6) { var m = Math.ceil(pal.length / 2); lineas = [pal.slice(0, m).join(" "), pal.slice(m).join(" ")]; }
        lineas.forEach(function (t, i) { g.appendChild(el("text", { class: "nom", x: cx, y: cy + 4 + (i - (lineas.length - 1) / 2) * 12, "text-anchor": "middle" }, t)); });
        g.appendChild(el("title", {}, l.nombre + " · isla"));
        svg.appendChild(g);
        return;
      }
      // Siempre el número, como en el cartel; el nombre solo si entra
      var nombre = l.nombre.length > 14 ? l.nombre.split(" ").pop() : l.nombre;
      var conNombre = p.w >= nombre.length * 8 + 14 && p.h >= 44;
      g.appendChild(el("text", { class: "num", x: cx, y: cy + (conNombre ? -3 : 5), "text-anchor": "middle" }, l.ubicacion.local));
      if (conNombre) g.appendChild(el("text", { class: "nom", x: cx, y: cy + 14, "text-anchor": "middle" }, nombre));
      g.appendChild(el("title", {}, l.nombre + " · local " + l.ubicacion.local));
      svg.appendChild(g);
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
    if (l.ubicacion.planta !== st.planta) { st.planta = l.ubicacion.planta; pintarPlanta(); }
    dibujar(); pintarLista();
    info.hidden = false;
    info.innerHTML = '<span class="tag">' + U.esc(U.cat(l.categoria).nombre) + '</span><p class="d3">' + U.esc(l.nombre) + "</p><p>" + U.plantaTxt(l.ubicacion.planta) + (/^isla$/i.test(l.ubicacion.local) ? " · En una isla" : " · Local " + U.esc(l.ubicacion.local)) + "</p>" + U.estadoHTML(l) + '<a class="btn btn--claro" href="marcas.html#' + l.id + '" style="justify-self:start;margin-top:6px">Ver ficha y horarios</a>';
    history.replaceState(null, "", "?local=" + id);
    var cont = document.getElementById("plano"), act = cont.querySelector(".is-activo");
    if (act && cont.scrollWidth > cont.clientWidth) {
      var r = act.getBoundingClientRect(), c = cont.getBoundingClientRect();
      cont.scrollBy({ left: r.left - c.left - c.width / 2 + r.width / 2, behavior: "smooth" });
    }
    if (desdeLista && window.matchMedia("(max-width: 960px)").matches) lienzo.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function pintarPlanta() {
    Array.prototype.forEach.call(chipsPlanta.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-p") === st.planta)); });
  }

  chipsPlanta.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; st.planta = b.getAttribute("data-p"); pintarPlanta(); dibujar(); });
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
  pintarPlanta(); dibujar(); pintarLista();
  if (inicial) seleccionar(inicial);
})();
