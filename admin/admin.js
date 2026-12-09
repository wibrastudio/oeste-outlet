/*
  Oeste Outlet — panel de administración.
  Lee y escribe assets/js/data.js en el repositorio de GitHub del sitio (GitHub Pages se republica solo).
  - Los cambios se guardan como borrador en este navegador hasta que se publican.
  - Publicar crea un único commit con data.js y los logos nuevos.
  - Con ?local (en localhost) funciona sin GitHub: lee el data.js local y simula la publicación.
*/
(function () {
  "use strict";

  var REPO = { owner: "wibrastudio", repo: "oeste-outlet", branch: "main" };
  var RUTA_DATOS = "assets/js/data.js";
  var CLAVE_TOKEN = "oeste-admin-token";
  var CLAVE_BORRADOR = "oeste-admin-borrador";
  var LOCAL = /[?&]local\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

  var DIAS = [["lun", "Lunes"], ["mar", "Martes"], ["mie", "Miércoles"], ["jue", "Jueves"], ["vie", "Viernes"], ["sab", "Sábado"], ["dom", "Domingo"]];
  function semana(a, b, finde, dom) { var h = {}; DIAS.forEach(function (d) { h[d[0]] = [a, b]; }); if (finde) { h.vie = finde.slice(); h.sab = finde.slice(); } h.dom = dom === undefined ? [a, b] : dom; return h; }
  var PLANTILLAS = [
    ["Tienda (10 a 21, vie y sáb hasta 22)", semana("10:00", "21:00", ["10:00", "22:00"], ["11:00", "21:00"])],
    ["Gastronomía (10 a 00, vie y sáb hasta 01)", semana("10:00", "00:00", ["10:00", "01:00"])],
    ["Café (8 a 22)", semana("08:00", "22:00", ["08:00", "23:00"], ["09:00", "22:00"])],
    ["Heladería (12 a 00)", semana("12:00", "00:00", ["12:00", "01:00"])],
    ["Kiosco (8 a 23)", semana("08:00", "23:00", null, ["09:00", "23:00"])],
    ["Cine (13 a 01)", semana("13:00", "01:00", ["13:00", "02:00"], ["11:00", "01:00"])],
    ["Juegos (11 a 22)", semana("11:00", "22:00", ["11:00", "23:00"], ["10:00", "22:00"])],
    ["De lunes a sábado (10 a 21)", semana("10:00", "21:00", null, null)]
  ];
  var COLORES_PROMO = [["naranja", "Naranja"], ["amarillo", "Amarillo"], ["tinta", "Negro"]];
  var COLORES_LOGO = [["", "Normal (se ve tal cual)"], ["blanco", "Es blanco y sin fondo (se muestra en negro)"], ["blanco-con-fondo", "Es blanco sobre un fondo de color (se muestra en negro)"]];

  var I = {
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    quitar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arriba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    abajo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    subir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M6 10l6-6 6 6M5 20h14"/></svg>'
  };

  var st = {
    token: null,
    datos: null,       // contenido en edición
    original: "",      // JSON publicado, para saber si hay cambios
    cabecera: "",      // comentario inicial de data.js
    base: null,        // { blob } sha de data.js al abrir el panel
    subidas: {},       // logos nuevos sin publicar: ruta -> dataURL
    recientes: {},     // logos recién publicados (GitHub Pages tarda en servirlos)
    vista: "locales",
    filtro: { q: "", cat: "" },
    editor: null       // { tipo, id, inicial, logo }
  };

  /* ---------- Utilidades ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function slug(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " y ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item"; }
  function unico(base, lista, actual) { var id = base, n = 2; while (lista.some(function (x) { return x.id === id && x !== actual; })) id = base + "-" + n++; return id; }
  function cat(id) { return st.datos.categorias.filter(function (c) { return c.id === id; })[0] || { id: id, nombre: id, corto: id }; }
  function local(id) { return st.datos.locales.filter(function (l) { return l.id === id; })[0]; }
  // Igual que en el sitio: las categorías elegidas; si no hay, las de las marcas; sin ninguna, "general" (todo el shopping)
  function catsPromo(p) {
    if (p.categorias && p.categorias.length) return p.categorias.slice();
    var cs = [];
    (p.marcas || []).forEach(function (id) { var l = local(id); if (l && cs.indexOf(l.categoria) < 0) cs.push(l.categoria); });
    return cs.length ? cs : ["general"];
  }
  function nombreCat(id) {
    if (id === "general") return "Todo el shopping";
    var c = st.datos.categorias.filter(function (x) { return x.id === id; })[0];
    return c ? c.nombre : id;
  }
  function rutaImg(p) { if (!p) return ""; if (st.subidas[p]) return st.subidas[p]; if (st.recientes[p]) return st.recientes[p]; return /^(data:|https?:)/.test(p) ? p : "../" + p; }
  function plantaTxt(p) { return p === "PA" ? "Primer piso" : "Planta baja"; }
  function fechaTxt(f) { return f ? f.split("-").reverse().join("/") : ""; }

  var tAviso;
  function aviso(msg, tipo) {
    var el = $("#aviso"); el.textContent = msg; el.setAttribute("data-tipo", tipo || ""); el.setAttribute("data-visible", "true");
    clearTimeout(tAviso); tAviso = setTimeout(function () { el.setAttribute("data-visible", "false"); }, tipo === "error" ? 6000 : 3200);
  }
  function confirmar(titulo, texto, opciones) {
    opciones = opciones || {};
    var d = $("#dialogo");
    $("#dialogo-titulo").textContent = titulo; $("#dialogo-texto").textContent = texto;
    $("#dialogo-si").textContent = opciones.si || "Aceptar"; $("#dialogo-no").textContent = opciones.no || "Cancelar";
    return new Promise(function (ok) {
      d.returnValue = "";
      d.addEventListener("close", function f() { d.removeEventListener("close", f); ok(d.returnValue === "si"); });
      d.showModal(); $("#dialogo-no").focus();
    });
  }

  /* ---------- GitHub ---------- */
  function b64aTexto(b64) { var bin = atob(b64.replace(/\s/g, "")); var u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); }
  var API = {
    pedir: function (metodo, ruta, cuerpo) {
      return fetch("https://api.github.com/repos/" + REPO.owner + "/" + REPO.repo + ruta, {
        method: metodo, cache: "no-store",
        headers: { "Authorization": "Bearer " + st.token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" },
        body: cuerpo ? JSON.stringify(cuerpo) : undefined
      }).then(function (r) {
        if (r.ok) return r.json();
        return r.json().catch(function () { return {}; }).then(function (j) { var e = new Error(j.message || ("Error " + r.status)); e.status = r.status; throw e; });
      });
    },
    verificar: function () {
      if (LOCAL) return Promise.resolve(true);
      // r.permissions son los de la cuenta, no los de la clave: se prueba escribir un blob suelto (no cambia el sitio)
      return API.pedir("GET", "").then(function () { return API.pedir("POST", "/git/blobs", { content: "verificacion", encoding: "utf-8" }); }).then(function () { return true; });
    },
    leerDatos: function () {
      if (LOCAL) return fetch("../" + RUTA_DATOS + "?t=" + Date.now()).then(function (r) { return r.text(); }).then(function (t) { return { texto: t, sha: "local" }; });
      return API.pedir("GET", "/contents/" + RUTA_DATOS + "?ref=" + REPO.branch + "&t=" + Date.now()).then(function (r) { return { texto: b64aTexto(r.content), sha: r.sha }; });
    },
    publicar: function (archivos, mensaje) {
      if (LOCAL) { window.__publicado = { archivos: archivos, mensaje: mensaje }; return new Promise(function (ok) { setTimeout(function () { ok({ datosSha: "local" }); }, 600); }); }
      var padre, datosSha;
      return API.pedir("GET", "/git/ref/heads/" + REPO.branch).then(function (ref) {
        padre = ref.object.sha;
        return API.pedir("GET", "/git/commits/" + padre);
      }).then(function (c) {
        return archivos.reduce(function (p, f) {
          return p.then(function (arbol) {
            return API.pedir("POST", "/git/blobs", f.base64 ? { content: f.base64, encoding: "base64" } : { content: f.texto, encoding: "utf-8" }).then(function (b) {
              if (f.ruta === RUTA_DATOS) datosSha = b.sha;
              arbol.push({ path: f.ruta, mode: "100644", type: "blob", sha: b.sha }); return arbol;
            });
          });
        }, Promise.resolve([])).then(function (arbol) { return API.pedir("POST", "/git/trees", { base_tree: c.tree.sha, tree: arbol }); });
      }).then(function (t) {
        return API.pedir("POST", "/git/commits", { message: mensaje, tree: t.sha, parents: [padre] });
      }).then(function (nuevo) {
        return API.pedir("PATCH", "/git/refs/heads/" + REPO.branch, { sha: nuevo.sha });
      }).then(function () { return { datosSha: datosSha }; });
    }
  };
  function mensajeError(e) {
    if (e.status === 401) return "La clave no es válida o venció. Generá una nueva en GitHub.";
    if (e.status === 403) return "La clave no tiene permiso para modificar el sitio (Contents: Read and write).";
    if (e.status === 404) return "No se encontró el repositorio. Revisá que la clave tenga acceso a oeste-outlet.";
    if (e.status === 409 || e.status === 422) return "GitHub rechazó el cambio porque el sitio se modificó al mismo tiempo. Probá publicar de nuevo.";
    if (e instanceof TypeError) return "No hay conexión con GitHub. Revisá internet y probá de nuevo.";
    return e.message || "Algo salió mal.";
  }

  /* ---------- Datos ---------- */
  function parsear(texto) {
    var i = texto.indexOf("window.OESTE"); if (i < 0) throw new Error("data.js no tiene el formato esperado");
    st.cabecera = texto.slice(0, i);
    return JSON.parse(texto.slice(texto.indexOf("{", i), texto.lastIndexOf("}") + 1));
  }
  function serializar(d) { return (st.cabecera || "") + "window.OESTE = " + JSON.stringify(d, null, 2) + ";\n"; }
  function hayCambios() { return JSON.stringify(st.datos) !== st.original; }

  function resumen() {
    var antes = JSON.parse(st.original), ahora = st.datos, out = [];
    function comparar(clave, sing, plur, fem) {
      var a = {}, n = 0, m = 0, e = 0;
      (antes[clave] || []).forEach(function (x) { a[x.id] = JSON.stringify(x); });
      (ahora[clave] || []).forEach(function (x) { if (!(x.id in a)) n++; else if (a[x.id] !== JSON.stringify(x)) m++; delete a[x.id]; });
      e = Object.keys(a).length;
      function t(k, verbo) { if (k) out.push(k + " " + (k === 1 ? sing : plur) + " " + verbo + (fem ? (k === 1 ? "a" : "as") : (k === 1 ? "o" : "os"))); }
      t(n, fem ? "nuev" : "nuev"); t(m, "modificad"); t(e, "eliminad");
      var orden = function (l) { return (l || []).map(function (x) { return x.id; }).filter(function (id) { return (antes[clave] || []).some(function (y) { return y.id === id; }); }).join(","); };
      if (!n && !m && !e && orden(antes[clave]) !== orden(ahora[clave])) out.push("orden de " + plur + " cambiado");
    }
    comparar("locales", "local", "locales", false);
    comparar("promos", "promo", "promos", true);
    comparar("categorias", "categoría", "categorías", true);
    if (JSON.stringify(antes.centro) !== JSON.stringify(ahora.centro)) out.push("datos del shopping");
    return out.map(function (s) { return s.replace(/^(\d+) (\S+) nuevo(s?)$/, "$1 $2 nuevo$3"); });
  }

  function guardarBorrador() {
    try {
      if (hayCambios()) localStorage.setItem(CLAVE_BORRADOR, JSON.stringify({ datos: st.datos, subidas: st.subidas, base: st.base, ts: Date.now() }));
      else localStorage.removeItem(CLAVE_BORRADOR);
    } catch (e) { aviso("No se pudo guardar el borrador en este navegador (logos muy pesados). Publicá pronto para no perder cambios.", "error"); }
    pintarEstado();
  }
  function pintarEstado() {
    var cambios = hayCambios(), r = cambios ? resumen() : [];
    var el = $("#estado-cambios");
    el.textContent = cambios ? (r.length ? r.join(" · ").replace(/^./, function (c) { return c.toUpperCase(); }) : "Cambios sin publicar") : "Todo publicado";
    $("#publicar").setAttribute("data-cambios", String(cambios));
    $("#btn-publicar").disabled = !cambios;
    $("#btn-descartar").hidden = !cambios;
    $("#n-locales").textContent = st.datos.locales.length;
    $("#n-promos").textContent = st.datos.promos.length;
    $("#n-categorias").textContent = st.datos.categorias.length;
  }
  function cambiar(fn, msg) { fn(); guardarBorrador(); render(); if (msg) aviso(msg); }

  /* ---------- Ingreso ---------- */
  function leerToken() { return localStorage.getItem(CLAVE_TOKEN) || sessionStorage.getItem(CLAVE_TOKEN); }
  function mostrarIngreso(error) {
    $("#app").hidden = true; $("#ingreso").hidden = false;
    var e = $("#error-ingreso"); e.hidden = !error; e.textContent = error || "";
    setTimeout(function () { $("#token").focus(); }, 50);
  }
  $("#form-ingreso").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var t = $("#token").value.trim(); if (!t) return;
    st.token = t;
    var btn = $("button[type=submit]", ev.target); btn.disabled = true; btn.textContent = "Verificando…";
    API.verificar().then(function () {
      ($("#recordar").checked ? localStorage : sessionStorage).setItem(CLAVE_TOKEN, t);
      $("#token").value = "";
      iniciar();
    }).catch(function (e) { mostrarIngreso(mensajeError(e)); }).then(function () { btn.disabled = false; btn.textContent = "Ingresar"; });
  });
  $("#btn-salir").addEventListener("click", function () {
    var salir = function () { localStorage.removeItem(CLAVE_TOKEN); sessionStorage.removeItem(CLAVE_TOKEN); st.token = null; mostrarIngreso(); };
    if (hayCambios()) confirmar("¿Salir del panel?", "Tus cambios sin publicar quedan guardados en este navegador para la próxima vez.", { si: "Salir" }).then(function (ok) { if (ok) salir(); });
    else salir();
  });

  function iniciar() {
    $("#ingreso").hidden = true; $("#app").hidden = false;
    $("#principal").innerHTML = '<div class="cargando"><span></span></div>';
    API.verificar().then(API.leerDatos).then(function (r) {
      st.datos = parsear(r.texto);
      st.original = JSON.stringify(st.datos);
      st.base = { blob: r.sha };
      var b = null; try { b = JSON.parse(localStorage.getItem(CLAVE_BORRADOR) || "null"); } catch (e) {}
      if (b && b.datos && JSON.stringify(b.datos) !== st.original) {
        var d = new Date(b.ts), cuando = d.toLocaleDateString("es-AR", { day: "numeric", month: "numeric" }) + " a las " + d.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
        var otro = b.base && b.base.blob !== r.sha ? " Ojo: desde entonces se publicó otra versión del sitio; si seguís y publicás, la reemplazás." : "";
        return confirmar("Tenés cambios sin publicar", "Los guardaste el " + cuando + "." + otro + " ¿Querés seguir con esos cambios?", { si: "Seguir con mis cambios", no: "Descartarlos" }).then(function (ok) {
          if (ok) { st.datos = b.datos; st.subidas = b.subidas || {}; } else localStorage.removeItem(CLAVE_BORRADOR);
        });
      }
    }).then(function () { pintarEstado(); render(); }).catch(function (e) {
      if (e.status === 401 || e.status === 403 || e.status === 404) { localStorage.removeItem(CLAVE_TOKEN); sessionStorage.removeItem(CLAVE_TOKEN); mostrarIngreso(mensajeError(e)); }
      else $("#principal").innerHTML = '<div class="cargando"><p class="error">' + esc(mensajeError(e)) + '</p><button class="btn btn--tinta" type="button" onclick="location.reload()">Reintentar</button></div>';
    });
  }

  /* ---------- Navegación ---------- */
  $$(".nav button").forEach(function (b) {
    b.addEventListener("click", function () {
      st.vista = b.getAttribute("data-vista");
      $$(".nav button").forEach(function (x) { x.setAttribute("aria-current", String(x === b)); });
      render(); $("#principal").focus({ preventScroll: true }); window.scrollTo(0, 0);
    });
  });
  function render() {
    if (!st.datos) return;
    ({ locales: vistaLocales, promos: vistaPromos, shopping: vistaShopping, categorias: vistaCategorias })[st.vista]();
  }
  function cabecera(titulo, n, texto, boton) {
    return '<header class="cab"><div><h1 class="cab__titulo">' + esc(titulo) + (n != null ? "<small>" + n + "</small>" : "") + "</h1>" + (texto ? "<p>" + texto + "</p>" : "") + "</div>" +
      (boton ? '<button class="btn btn--naranja" type="button" data-accion="' + boton[0] + '">' + I.mas + esc(boton[1]) + "</button>" : "") + "</header>";
  }

  /* ---------- Vista: locales ---------- */
  function vistaLocales() {
    var q = st.filtro.q.trim() ? slug(st.filtro.q).replace(/-/g, " ") : "";
    var lista = st.datos.locales.filter(function (l) {
      if (st.filtro.cat && l.categoria !== st.filtro.cat) return false;
      if (!q) return true;
      return slug([l.nombre, l.rubro, l.ubicacion.local, cat(l.categoria).nombre].join(" ")).replace(/-/g, " ").indexOf(q) > -1;
    });
    $("#principal").innerHTML = cabecera("Locales", st.datos.locales.length, "Altas, bajas y cambios de cada local: datos, logo, horarios y fechas especiales.", ["nuevo-local", "Nuevo local"]) +
      '<div class="herramientas"><input type="search" id="buscar-local" placeholder="Buscar por nombre, rubro o número" value="' + esc(st.filtro.q) + '" aria-label="Buscar local">' +
      '<div class="chips" id="chips-cat"><button class="chip" type="button" data-cat="" aria-pressed="' + !st.filtro.cat + '">Todas</button>' +
      st.datos.categorias.map(function (c) { return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' + (st.filtro.cat === c.id) + '">' + esc(c.corto || c.nombre) + "</button>"; }).join("") + "</div></div>" +
      '<div class="lista">' + (lista.length ? lista.map(filaLocal).join("") : '<p class="vacio">No hay locales con ese filtro.</p>') + "</div>";
    var b = $("#buscar-local");
    b.addEventListener("input", function () { st.filtro.q = b.value; var pos = b.selectionStart; vistaLocales(); var n = $("#buscar-local"); n.focus(); n.setSelectionRange(pos, pos); });
    $("#chips-cat").addEventListener("click", function (e) { var c = e.target.closest("[data-cat]"); if (!c) return; st.filtro.cat = c.getAttribute("data-cat"); vistaLocales(); });
  }
  function logoHTML(l, clase) {
    return '<span class="' + clase + '" data-color="' + esc(l.logoColor || "") + '">' + (l.logo ? '<img src="' + esc(rutaImg(l.logo)) + '" alt="" loading="lazy">' : "<span>" + esc((l.nombre || "?").charAt(0)) + "</span>") + "</span>";
  }
  function filaLocal(l) {
    return '<button class="fila" type="button" data-accion="editar-local" data-id="' + esc(l.id) + '">' + logoHTML(l, "fila__logo") +
      '<span class="fila__nombre">' + esc(l.nombre) + "</span>" +
      '<span class="fila__dato">' + esc(cat(l.categoria).nombre) + (l.rubro ? " · " + esc(l.rubro) : "") + "</span>" +
      '<span class="fila__dato">' + plantaTxt(l.ubicacion.planta) + " · " + (/^\d/.test(l.ubicacion.local) ? "Local " : "") + esc(l.ubicacion.local) + "</span>" +
      '<span class="fila__marcas">' + (l.destacado ? '<span class="etiqueta etiqueta--amarillo">En la home</span>' : "") + (l.aConfirmar ? '<span class="etiqueta etiqueta--naranja">Horario a confirmar</span>' : "") + "</span></button>";
  }

  /* ---------- Editores reutilizables ---------- */
  function horarioHTML(h, aConfirmar) {
    h = h || {};
    return '<div class="horarios" data-horario>' + DIAS.map(function (d) {
      var v = h[d[0]], abierto = !!v;
      return '<div class="dia" data-dia="' + d[0] + '" data-cerrado="' + !abierto + '"><span class="dia__nombre">' + d[1] + "</span>" +
        '<label class="interruptor" title="Abre este día"><input type="checkbox" data-abierto ' + (abierto ? "checked" : "") + ' aria-label="' + d[1] + ': abre"><span></span></label>' +
        '<input type="time" data-abre value="' + (v ? v[0] : "10:00") + '" aria-label="' + d[1] + ': abre a las"' + (abierto ? "" : " disabled") + ">" +
        '<input type="time" data-cierra value="' + (v ? v[1] : "21:00") + '" aria-label="' + d[1] + ': cierra a las"' + (abierto ? "" : " disabled") + "></div>";
    }).join("") +
      '<div class="horarios__acciones"><select data-plantilla aria-label="Aplicar un horario tipo"><option value="">Aplicar un horario tipo…</option>' + PLANTILLAS.map(function (p, i) { return '<option value="' + i + '">' + esc(p[0]) + "</option>"; }).join("") + "</select>" +
      '<button class="btn btn--linea btn--chico" type="button" data-accion="copiar-lunes">Copiar el lunes a todos</button></div>' +
      (aConfirmar !== undefined ? '<label class="check"><input type="checkbox" name="aConfirmar" ' + (aConfirmar ? "checked" : "") + "> Horario de muestra (en la web aparece “a confirmar”)</label>" : "") +
      '<p class="bloque__nota">Si cierra después de medianoche, poné la hora igual (por ejemplo 01:00): el sitio entiende que es la madrugada siguiente.</p></div>';
  }
  function leerHorario(cont) {
    var h = {}, error = null;
    $$("[data-dia]", cont).forEach(function (f) {
      var d = f.getAttribute("data-dia");
      if (!$("[data-abierto]", f).checked) { h[d] = null; return; }
      var a = $("[data-abre]", f).value, c = $("[data-cierra]", f).value;
      if (!a || !c) error = "Completá el horario de apertura y cierre de los días que abre.";
      h[d] = [a, c];
    });
    return { horario: h, error: error };
  }
  function especialHTML(e) {
    e = e || {};
    return '<div class="item" data-especial><input type="date" data-fecha value="' + esc(e.fecha || "") + '" aria-label="Fecha">' +
      '<label class="check"><input type="checkbox" data-cerrado ' + (e.cerrado ? "checked" : "") + "> Cerrado</label>" +
      '<input type="time" data-abre value="' + esc(e.abre || "10:00") + '" aria-label="Abre"' + (e.cerrado ? " disabled" : "") + ">" +
      '<input type="time" data-cierra value="' + esc(e.cierra || "18:00") + '" aria-label="Cierra"' + (e.cerrado ? " disabled" : "") + ">" +
      '<input type="text" data-nota value="' + esc(e.nota || "") + '" placeholder="Motivo (ej: Navidad)" aria-label="Motivo">' +
      '<button class="quitar" type="button" data-accion="quitar-item" aria-label="Quitar fecha">' + I.quitar + "</button></div>";
  }
  function especialesHTML(lista) {
    return '<div class="repetible" data-especiales>' + (lista || []).map(especialHTML).join("") + "</div>" +
      '<button class="btn btn--linea btn--chico" type="button" data-accion="agregar-especial">' + I.mas + "Agregar fecha</button>";
  }
  function leerEspeciales(cont) {
    var out = [], error = null;
    $$("[data-especial]", cont).forEach(function (f) {
      var fecha = $("[data-fecha]", f).value, nota = $("[data-nota]", f).value.trim();
      if (!fecha) { error = "Cada fecha especial necesita un día."; return; }
      if ($("[data-cerrado]", f).checked) out.push({ fecha: fecha, cerrado: true, nota: nota });
      else out.push({ fecha: fecha, abre: $("[data-abre]", f).value, cierra: $("[data-cierra]", f).value, nota: nota });
    });
    out.sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });
    return { lista: out, error: error };
  }
  function campo(etq, html, nota) { return '<label class="campo"><span>' + etq + "</span>" + html + (nota ? "<small>" + nota + "</small>" : "") + "</label>"; }
  function txt(nombre, valor, extra) { return '<input type="text" name="' + nombre + '" value="' + esc(valor || "") + '"' + (extra || "") + ">"; }
  function opciones(lista, valor) { return lista.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === (valor || "") ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join(""); }

  // Delegación: interruptores, plantillas, listas repetibles
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches("[data-abierto]")) { var f = t.closest("[data-dia]"); f.setAttribute("data-cerrado", String(!t.checked)); $$("input[type=time]", f).forEach(function (i) { i.disabled = !t.checked; }); }
    if (t.matches("[data-especial] [data-cerrado]")) { $$("input[type=time]", t.closest("[data-especial]")).forEach(function (i) { i.disabled = t.checked; }); }
    if (t.matches("[data-plantilla]") && t.value !== "") {
      var h = PLANTILLAS[+t.value][1], cont = t.closest("[data-horario]");
      DIAS.forEach(function (d) { var f = $('[data-dia="' + d[0] + '"]', cont), v = h[d[0]], ch = $("[data-abierto]", f); ch.checked = !!v; f.setAttribute("data-cerrado", String(!v)); if (v) { $("[data-abre]", f).value = v[0]; $("[data-cierra]", f).value = v[1]; } $$("input[type=time]", f).forEach(function (i) { i.disabled = !v; }); });
      t.value = "";
    }
  });
  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if ((e.key === "Enter" || e.key === " ") && t.matches && t.matches('[role="button"][data-accion]')) { e.preventDefault(); t.click(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-accion]"); if (!b) return;
    var a = b.getAttribute("data-accion");
    if (a === "copiar-lunes") {
      var cont = b.closest("[data-horario]"), lun = $('[data-dia="lun"]', cont);
      $$("[data-dia]", cont).forEach(function (f) { if (f === lun) return; var ab = $("[data-abierto]", lun).checked; $("[data-abierto]", f).checked = ab; f.setAttribute("data-cerrado", String(!ab)); $("[data-abre]", f).value = $("[data-abre]", lun).value; $("[data-cierra]", f).value = $("[data-cierra]", lun).value; $$("input[type=time]", f).forEach(function (i) { i.disabled = !ab; }); });
    }
    else if (a === "agregar-especial") { var r = b.previousElementSibling; r.insertAdjacentHTML("beforeend", especialHTML({})); $("[data-especial]:last-child [data-fecha]", r).focus(); }
    else if (a === "agregar-red") { var r2 = b.previousElementSibling; r2.insertAdjacentHTML("beforeend", redHTML({})); $("[data-red]:last-child input", r2).focus(); }
    else if (a === "quitar-item") { b.closest("[data-especial],[data-red]").remove(); }
    else if (a === "nuevo-local") abrirLocal(null);
    else if (a === "editar-local") abrirLocal(b.getAttribute("data-id"));
    else if (a === "nueva-promo") abrirPromo(null);
    else if (a === "editar-promo") abrirPromo(b.getAttribute("data-id"));
    else if (a === "mover-promo") { e.stopPropagation(); moverPromo(b.getAttribute("data-id"), +b.getAttribute("data-dir")); }
    else if (a === "nueva-categoria") abrirCategoria(null);
    else if (a === "editar-categoria") abrirCategoria(b.getAttribute("data-id"));
    else if (a === "quitar-logo") { st.editor.logo = { quitar: true }; pintarLogo(); }
  });

  /* ---------- Hoja lateral ---------- */
  var focoPrevio = null;
  function abrirHoja(titulo, html, opciones) {
    focoPrevio = document.activeElement;
    $("#hoja-titulo").textContent = titulo;
    $("#hoja-form").innerHTML = html;
    $("#hoja-borrar").hidden = !opciones.borrar;
    $("#hoja-borrar").disabled = !!opciones.noBorrable;
    $("#hoja-borrar").title = opciones.noBorrable || "";
    $("#velo").hidden = false; $("#hoja").hidden = false;
    $("#hoja-form").scrollTop = 0;
    st.editor.inicial = estadoForm();
    setTimeout(function () { var p = $("#hoja-form input:not([type=hidden]):not([disabled]), #hoja-form textarea"); if (p) p.focus(); }, 60);
  }
  function estadoForm() { return $$("#hoja-form input, #hoja-form select, #hoja-form textarea").map(function (i) { return i.type === "checkbox" || i.type === "radio" ? i.checked : i.value; }).join("|") + "|" + $$("#hoja-form [data-especial],#hoja-form [data-red]").length + JSON.stringify(st.editor.logo || null); }
  function cerrarHoja(forzar) {
    if (!forzar && st.editor && st.editor.inicial !== estadoForm()) {
      return confirmar("¿Descartar los cambios?", "Hay datos en el formulario que todavía no guardaste.", { si: "Descartar", no: "Seguir editando" }).then(function (ok) { if (ok) cerrarHoja(true); });
    }
    $("#velo").hidden = true; $("#hoja").hidden = true; st.editor = null;
    if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus();
  }
  $("#hoja-cerrar").addEventListener("click", function () { cerrarHoja(); });
  $("#hoja-cancelar").addEventListener("click", function () { cerrarHoja(); });
  $("#velo").addEventListener("click", function () { cerrarHoja(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("#hoja").hidden && !$("#dialogo").open) cerrarHoja(); });
  $("#hoja-form").addEventListener("submit", function (e) { e.preventDefault(); if (st.editor && st.editor.guardar) st.editor.guardar(); });
  $("#hoja-borrar").addEventListener("click", function () { if (st.editor && st.editor.borrar) st.editor.borrar(); });
  function falta(nombre, msg) { var i = $('#hoja-form [name="' + nombre + '"]'); if (i) { i.setAttribute("aria-invalid", "true"); i.focus(); i.addEventListener("input", function f() { i.removeAttribute("aria-invalid"); i.removeEventListener("input", f); }); } aviso(msg, "error"); }

  /* ---------- Editor de local ---------- */
  function abrirLocal(id) {
    var l = id ? local(id) : null, nuevo = !l;
    l = l || { id: "", nombre: "", categoria: st.filtro.cat || st.datos.categorias[0].id, rubro: null, ubicacion: { planta: "PB", local: "" }, horarios: copia(PLANTILLAS[0][1]), especiales: [], aConfirmar: true, destacado: false };
    st.editor = { tipo: "local", id: id, logo: null, actual: l };
    var html =
      '<div class="bloque"><h3 class="bloque__titulo">Datos</h3>' +
      campo("Nombre", txt("nombre", l.nombre, ' required maxlength="60" placeholder="Ej: Nike"'), nuevo ? "" : "Dirección de la ficha: marcas.html#" + esc(l.id)) +
      '<div class="dos">' + campo("Categoría", '<select name="categoria">' + opciones(st.datos.categorias.map(function (c) { return [c.id, c.nombre]; }), l.categoria) + "</select>") +
      campo("Rubro", txt("rubro", l.rubro, ' maxlength="50" placeholder="Ej: Hamburguesas"'), "Opcional. Se muestra debajo del nombre.") + "</div>" +
      '<div class="tres">' + campo("Planta", '<select name="planta">' + opciones([["PB", "Planta baja"], ["PA", "Primer piso"]], l.ubicacion.planta) + "</select>") +
      campo("Número de local", txt("local", l.ubicacion.local, ' maxlength="20" placeholder="Ej: 38 o Isla"'), "Para ubicarlo en el plano.") +
      campo("Teléfono", '<input type="tel" name="telefono" value="' + esc(l.telefono || "") + '" placeholder="Opcional">') + "</div>" +
      '<div class="dos">' + campo("Link del botón", '<input type="url" name="web" value="' + esc(l.web || "") + '" placeholder="https://…">', "Opcional. Sitio, tienda online o venta de entradas.") +
      campo("Texto del botón", txt("webTexto", l.webTexto, ' maxlength="30" placeholder="Sitio oficial"')) + "</div>" +
      '<label class="check"><input type="checkbox" name="destacado" ' + (l.destacado ? "checked" : "") + "> Mostrar en la home (marcas destacadas)</label></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Logo</h3><div class="logo-editor"><div class="logo-vista" id="logo-vista"></div><div class="logo-editor__datos">' +
      '<div class="horarios__acciones"><span class="btn btn--tinta btn--chico subir">' + I.subir + 'Subir logo<input type="file" id="logo-archivo" accept="image/svg+xml,image/png,image/jpeg,image/webp" aria-label="Subir logo"></span>' +
      '<button class="link-boton" type="button" data-accion="quitar-logo" id="btn-quitar-logo">Quitar logo</button></div>' +
      '<small class="bloque__nota" style="margin:0">Ideal: SVG o PNG con fondo transparente.</small>' +
      campo("Tamaño dentro del recuadro", '<input type="range" name="logoEscala" min="0.7" max="1.8" step="0.1" value="' + (l.logoEscala || 1) + '">') +
      campo("Colores del logo", '<select name="logoColor">' + opciones(COLORES_LOGO, l.logoColor) + "</select>") + "</div></div></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Horarios</h3>' + horarioHTML(l.horarios, !!l.aConfirmar) + "</div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Fechas especiales</h3><p class="bloque__nota">Feriados o días con otro horario. Si el local no tiene, usa las fechas generales del shopping.</p>' + especialesHTML(l.especiales) + "</div>";
    abrirHoja(nuevo ? "Nuevo local" : l.nombre, html, { borrar: !nuevo });
    pintarLogo();
    $("#logo-archivo").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      procesarLogo(f).then(function (r) { st.editor.logo = r; pintarLogo(); }).catch(function (err) { aviso(err.message, "error"); });
      e.target.value = "";
    });
    $('#hoja-form [name="logoEscala"]').addEventListener("input", pintarLogo);
    $('#hoja-form [name="logoColor"]').addEventListener("change", pintarLogo);
    $('#hoja-form [name="nombre"]').addEventListener("input", function () { if (!st.editor.logo && !st.editor.actual.logo) pintarLogo(); });

    st.editor.guardar = function () {
      var f = $("#hoja-form"), v = function (n) { return f.elements[n].value.trim(); };
      if (!v("nombre")) return falta("nombre", "Poné el nombre del local.");
      if (!v("local")) return falta("local", "Poné el número de local (o “Isla”, “a confirmar”).");
      var h = leerHorario(f); if (h.error) return aviso(h.error, "error");
      var es = leerEspeciales(f); if (es.error) return aviso(es.error, "error");
      var o = copia(l);
      o.nombre = v("nombre"); o.categoria = v("categoria"); o.rubro = v("rubro") || null;
      o.ubicacion = { planta: v("planta"), local: v("local") };
      o.horarios = h.horario; o.especiales = es.lista;
      o.aConfirmar = f.elements.aConfirmar.checked; o.destacado = f.elements.destacado.checked;
      if (v("telefono")) o.telefono = v("telefono"); else delete o.telefono;
      if (v("web") && !/^https?:\/\//i.test(v("web"))) return falta("web", "El link tiene que empezar con https://");
      if (v("web")) o.web = v("web"); else delete o.web;
      if (v("web") && v("webTexto")) o.webTexto = v("webTexto"); else delete o.webTexto;
      var esc_ = +f.elements.logoEscala.value; if (esc_ && esc_ !== 1) o.logoEscala = esc_; else delete o.logoEscala;
      if (v("logoColor")) o.logoColor = v("logoColor"); else delete o.logoColor;
      if (nuevo) o.id = unico(slug(o.nombre), st.datos.locales);
      if (st.editor.logo && st.editor.logo.quitar) delete o.logo;
      else if (st.editor.logo && st.editor.logo.dataURL) {
        var ruta = "assets/img/logos/" + o.id + "-" + Date.now().toString(36) + "." + st.editor.logo.ext;
        if (o.logo && st.subidas[o.logo]) delete st.subidas[o.logo];
        st.subidas[ruta] = st.editor.logo.dataURL; o.logo = ruta;
      }
      cambiar(function () {
        var L = st.datos.locales;
        if (nuevo) {
          var ult = -1; L.forEach(function (x, i) { if (x.categoria === o.categoria) ult = i; });
          L.splice(ult < 0 ? L.length : ult + 1, 0, o);
        } else L[L.indexOf(l)] = o;
      }, (nuevo ? "Local creado" : "Cambios guardados") + ". Falta publicar.");
      cerrarHoja(true);
    };
    st.editor.borrar = function () {
      var enPromos = st.datos.promos.filter(function (p) { return (p.marcas || []).indexOf(l.id) > -1; }).length;
      confirmar("Eliminar " + l.nombre, "Se quita del directorio, del plano y de la home" + (enPromos ? ", y de " + enPromos + (enPromos === 1 ? " promo" : " promos") : "") + ". Hasta que publiques, podés descartar los cambios.", { si: "Eliminar" }).then(function (ok) {
        if (!ok) return;
        cambiar(function () {
          st.datos.locales.splice(st.datos.locales.indexOf(l), 1);
          st.datos.promos.forEach(function (p) { if (p.marcas) p.marcas = p.marcas.filter(function (m) { return m !== l.id; }); });
          if (l.logo && st.subidas[l.logo]) delete st.subidas[l.logo];
        }, l.nombre + " eliminado. Falta publicar.");
        cerrarHoja(true);
      });
    };
  }
  function pintarLogo() {
    var vista = $("#logo-vista"); if (!vista) return;
    var l = st.editor.actual, f = $("#hoja-form"), lg = st.editor.logo;
    var src = lg && lg.quitar ? "" : lg && lg.dataURL ? lg.dataURL : rutaImg(l.logo);
    vista.style.setProperty("--escala", f.elements.logoEscala.value);
    vista.setAttribute("data-color", f.elements.logoColor.value);
    vista.innerHTML = src ? '<img src="' + esc(src) + '" alt="Vista previa del logo">' : "<span>" + esc((f.elements.nombre.value || "?").charAt(0).toUpperCase()) + "</span>";
    $("#btn-quitar-logo").hidden = !src;
  }
  function procesarLogo(file) {
    return new Promise(function (ok, mal) {
      if (file.size > 8e6) return mal(new Error("El archivo pesa más de 8 MB. Probá con uno más liviano."));
      var lector = new FileReader();
      if (file.type === "image/svg+xml" || /\.svg$/i.test(file.name)) {
        lector.onload = function () {
          var t = lector.result;
          if (!/<svg[\s>]/i.test(t)) return mal(new Error("El SVG no es válido."));
          if (/<script|on\w+\s*=/i.test(t)) return mal(new Error("El SVG tiene código: exportalo de nuevo como SVG simple."));
          ok({ dataURL: "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(t))), ext: "svg" });
        };
        lector.readAsText(file);
        return;
      }
      lector.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 600, k = Math.min(1, max / Math.max(img.width, img.height));
          var c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          var g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, c.width, c.height);
          ok({ dataURL: c.toDataURL("image/png"), ext: "png" });
        };
        img.onerror = function () { mal(new Error("No se pudo leer la imagen.")); };
        img.src = lector.result;
      };
      lector.readAsDataURL(file);
    });
  }

  /* ---------- Vista y editor: promociones ---------- */
  function promoVencida(p) { if (!p.hasta) return false; var hoy = new Date(); hoy.setHours(0, 0, 0, 0); return new Date(p.hasta + "T23:59:59") < hoy; }
  function vistaPromos() {
    var P = st.datos.promos;
    $("#principal").innerHTML = cabecera("Promociones", P.length, "Se muestran en este orden; las primeras también aparecen en la home. Las vencidas u ocultas no se ven en la web.", ["nueva-promo", "Nueva promo"]) +
      (P.length ? '<div class="promos">' + P.map(function (p, i) {
        var apagada = p.oculta || promoVencida(p);
        var marcas = (p.marcas || []).map(function (id) { var l = local(id); return l ? l.nombre : null; }).filter(Boolean);
        return '<div class="promo promo--' + esc(p.color || "naranja") + '" role="button" tabindex="0" aria-label="Editar ' + esc(p.titulo) + '" data-accion="editar-promo" data-id="' + esc(p.id) + '" data-apagada="' + !!apagada + '">' +
          '<span class="promo__orden">' +
          '<button type="button" data-accion="mover-promo" data-dir="-1" data-id="' + esc(p.id) + '" aria-label="Subir"' + (i === 0 ? " disabled" : "") + ">" + I.arriba + "</button>" +
          '<button type="button" data-accion="mover-promo" data-dir="1" data-id="' + esc(p.id) + '" aria-label="Bajar"' + (i === P.length - 1 ? " disabled" : "") + ">" + I.abajo + "</button></span>" +
          '<span class="promo__tipo">' + esc(catsPromo(p).map(nombreCat).join(" · ")) + "</span><h2 class=\"promo__titulo\">" + esc(p.titulo) + '</h2><p class="promo__detalle">' + esc(p.detalle) + "</p>" +
          '<span class="promo__pie">' + (marcas.length ? '<span class="etiqueta">' + esc(marcas.slice(0, 3).join(", ") + (marcas.length > 3 ? " y " + (marcas.length - 3) + " más" : "")) + "</span>" : "") +
          (p.vigencia ? '<span class="etiqueta">' + esc(p.vigencia) + "</span>" : "") + (p.hasta ? '<span class="etiqueta">Hasta el ' + fechaTxt(p.hasta) + "</span>" : "") +
          (p.ejemplo ? '<span class="etiqueta">Ejemplo</span>' : "") + (p.oculta ? '<span class="etiqueta">Oculta</span>' : "") + (promoVencida(p) ? '<span class="etiqueta">Vencida</span>' : "") + "</span></div>";
      }).join("") + "</div>" : '<p class="vacio">Todavía no hay promociones. Creá la primera.</p>');
  }
  function moverPromo(id, dir) {
    var P = st.datos.promos, i = P.findIndex(function (p) { return p.id === id; }), j = i + dir;
    if (i < 0 || j < 0 || j >= P.length) return;
    cambiar(function () { var t = P[i]; P[i] = P[j]; P[j] = t; });
  }
  function abrirPromo(id) {
    var p = id ? st.datos.promos.filter(function (x) { return x.id === id; })[0] : null, nuevo = !p;
    p = p || { id: "", titulo: "", detalle: "", marcas: [], vigencia: "", color: "naranja" };
    st.editor = { tipo: "promo", id: id };
    var elegidas = p.categorias || [];
    var html =
      '<div class="bloque"><h3 class="bloque__titulo">Contenido</h3>' +
      campo("Título", txt("titulo", p.titulo, ' required maxlength="60" placeholder="Ej: Semana del deporte"')) +
      campo("Detalle", '<textarea name="detalle" maxlength="220" placeholder="Qué incluye y cómo se aprovecha">' + esc(p.detalle) + "</textarea>") +
      campo("Color", '<div class="colores">' + COLORES_PROMO.map(function (c) { return '<label class="color" title="' + c[1] + '"><input type="radio" name="color" value="' + c[0] + '"' + ((p.color || "naranja") === c[0] ? " checked" : "") + ' aria-label="' + c[1] + '"><span style="background:var(--' + c[0] + ')"></span></label>'; }).join("") + "</div>") + "</div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Marcas adheridas</h3><p class="bloque__nota">Opcional. Si no elegís ninguna, la tarjeta muestra la vigencia.</p><div class="marcas-sel">' +
      '<input type="search" id="filtro-marcas" placeholder="Buscar marca" aria-label="Buscar marca"><div class="marcas-sel__lista" id="lista-marcas">' +
      st.datos.locales.map(function (l) { return '<label class="marca-chip" data-nombre="' + esc(slug(l.nombre)) + '"><input type="checkbox" name="marcas" value="' + esc(l.id) + '"' + ((p.marcas || []).indexOf(l.id) > -1 ? " checked" : "") + ">" + esc(l.nombre) + "</label>"; }).join("") + "</div></div></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Categoría</h3><p class="bloque__nota">Para el filtro de la web. Si no marcás ninguna, se toma de las marcas adheridas; sin marcas, va a “Todo el shopping”.</p><div class="marcas-sel__lista">' +
      st.datos.categorias.map(function (c) { return '<label class="marca-chip"><input type="checkbox" name="categorias" value="' + esc(c.id) + '"' + (elegidas.indexOf(c.id) > -1 ? " checked" : "") + ">" + esc(c.nombre) + "</label>"; }).join("") + "</div></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Vigencia</h3><div class="dos">' +
      campo("Texto de vigencia", txt("vigencia", p.vigencia, ' maxlength="40" placeholder="Ej: Diciembre a febrero"')) +
      campo("Se oculta después del", '<input type="date" name="hasta" value="' + esc(p.hasta || "") + '">', "Opcional. Al día siguiente deja de verse sola.") + "</div>" +
      '<label class="check"><input type="checkbox" name="oculta" ' + (p.oculta ? "checked" : "") + "> Ocultar de la web (queda guardada acá)</label>" +
      '<label class="check"><input type="checkbox" name="ejemplo" ' + (p.ejemplo ? "checked" : "") + "> Marcar como ejemplo (“Ejemplo · a confirmar”)</label></div>";
    abrirHoja(nuevo ? "Nueva promo" : p.titulo, html, { borrar: !nuevo });
    var fm = $("#filtro-marcas");
    fm.addEventListener("input", function () { var q = slug(fm.value); $$("#lista-marcas .marca-chip").forEach(function (c) { c.hidden = !!q && fm.value.trim() && c.getAttribute("data-nombre").indexOf(q) < 0; }); });
    fm.addEventListener("keydown", function (e) { if (e.key === "Enter") e.preventDefault(); });
    st.editor.guardar = function () {
      var f = $("#hoja-form"), v = function (n) { return f.elements[n].value.trim(); };
      if (!v("titulo")) return falta("titulo", "Poné un título.");
      var o = copia(p);
      o.titulo = v("titulo"); o.detalle = v("detalle"); o.vigencia = v("vigencia");
      delete o.tipo; // reemplazado por las categorías
      var cats = $$('[name="categorias"]:checked', f).map(function (c) { return c.value; });
      if (cats.length) o.categorias = cats; else delete o.categorias;
      o.color = (f.querySelector('[name="color"]:checked') || {}).value || "naranja";
      o.marcas = $$('[name="marcas"]:checked', f).map(function (c) { return c.value; });
      if (v("hasta")) o.hasta = v("hasta"); else delete o.hasta;
      if (f.elements.oculta.checked) o.oculta = true; else delete o.oculta;
      if (f.elements.ejemplo.checked) o.ejemplo = true; else delete o.ejemplo;
      if (nuevo) o.id = unico(slug(o.titulo), st.datos.promos);
      cambiar(function () { var P = st.datos.promos; if (nuevo) P.unshift(o); else P[P.indexOf(p)] = o; }, (nuevo ? "Promo creada" : "Cambios guardados") + ". Falta publicar.");
      cerrarHoja(true);
    };
    st.editor.borrar = function () {
      confirmar("Eliminar promo", "“" + p.titulo + "” deja de verse en la web cuando publiques. Si solo querés pausarla, usá “Ocultar de la web”.", { si: "Eliminar" }).then(function (ok) {
        if (!ok) return;
        cambiar(function () { st.datos.promos.splice(st.datos.promos.indexOf(p), 1); }, "Promo eliminada. Falta publicar.");
        cerrarHoja(true);
      });
    };
  }

  /* ---------- Vista: shopping ---------- */
  function redHTML(r) {
    return '<div class="item item--red" data-red><input type="text" data-r="red" value="' + esc(r.red || "") + '" placeholder="Red (ej: Instagram)" aria-label="Red">' +
      '<input type="text" data-r="usuario" value="' + esc(r.usuario || "") + '" placeholder="@usuario" aria-label="Usuario">' +
      '<input type="url" data-r="url" value="' + esc(r.url || "") + '" placeholder="https://…" aria-label="Enlace">' +
      '<button class="quitar" type="button" data-accion="quitar-item" aria-label="Quitar red">' + I.quitar + "</button></div>";
  }
  function vistaShopping() {
    var c = st.datos.centro, k = c.contacto || {};
    $("#principal").innerHTML = cabecera("Shopping", null, "Datos generales de Oeste Outlet. La dirección, el link de Google Maps y las redes se actualizan en el menú y el pie de todas las páginas.") +
      '<form id="form-shopping" novalidate>' +
      '<div class="tarjeta"><div class="bloque"><h3 class="bloque__titulo">Datos generales</h3>' +
      '<div class="dos">' + campo("Nombre", txt("nombre", c.nombre)) + campo("Bajada", txt("bajada", c.bajada)) + "</div>" +
      '<div class="dos">' + campo("Lema", txt("lema", c.lema)) + campo("Dirección", txt("direccion", c.direccion)) + "</div>" +
      '<div class="dos">' + campo("Zona", txt("zona", c.zona)) + campo("Referencia", txt("referencia", c.referencia)) + "</div>" +
      campo("Link de Google Maps", '<input type="url" name="mapsUrl" value="' + esc(c.mapsUrl) + '">') + "</div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Servicios</h3><div class="tres">' + campo("Estacionamiento", txt("cocheras", c.cocheras)) + campo("Patio gastronómico", txt("patio", c.patio)) + campo("Propuestas gastronómicas", txt("propuestas", c.propuestas)) + "</div></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Contacto</h3><div class="dos">' + campo("Email", '<input type="email" name="email" value="' + esc(k.email || "") + '" placeholder="Opcional">') + campo("Teléfono", '<input type="tel" name="telefono" value="' + esc(k.telefono || "") + '" placeholder="Opcional">') + "</div></div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Redes sociales</h3><div class="repetible" data-redes>' + (c.redes || []).map(redHTML).join("") + '</div><button class="btn btn--linea btn--chico" type="button" data-accion="agregar-red">' + I.mas + "Agregar red</button></div></div>" +
      '<div class="tarjeta"><div class="bloque"><h3 class="bloque__titulo">Horario general</h3>' + horarioHTML(c.horarioGeneral, !!c.horarioGeneralAConfirmar) + "</div>" +
      '<div class="bloque"><h3 class="bloque__titulo">Fechas especiales generales</h3><p class="bloque__nota">Valen para todos los locales que no tengan una fecha propia ese día.</p>' + especialesHTML(c.especiales) + "</div></div>" +
      '<div class="acciones-pie"><button class="btn btn--tinta" type="submit">Guardar cambios</button></div></form>';
    $("#form-shopping").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target, v = function (n) { return f.elements[n].value.trim(); };
      var h = leerHorario(f); if (h.error) return aviso(h.error, "error");
      var es = leerEspeciales(f); if (es.error) return aviso(es.error, "error");
      var redes = $$("[data-red]", f).map(function (r) { var o = {}; $$("[data-r]", r).forEach(function (i) { o[i.getAttribute("data-r")] = i.value.trim(); }); o.aConfirmar = false; return o; }).filter(function (r) { return r.red && r.url; });
      if (!v("direccion")) { f.elements.direccion.focus(); return aviso("La dirección no puede quedar vacía.", "error"); }
      cambiar(function () {
        var c2 = st.datos.centro;
        ["nombre", "bajada", "lema", "direccion", "zona", "referencia", "mapsUrl", "cocheras", "patio", "propuestas"].forEach(function (n) { c2[n] = v(n); });
        c2.horarioGeneral = h.horario; c2.horarioGeneralAConfirmar = f.elements.aConfirmar.checked; c2.especiales = es.lista; c2.redes = redes;
        c2.contacto = { email: v("email") || null, telefono: v("telefono") || null };
      }, "Datos del shopping guardados. Falta publicar.");
    });
  }

  /* ---------- Vista y editor: categorías ---------- */
  function vistaCategorias() {
    $("#principal").innerHTML = cabecera("Categorías", st.datos.categorias.length, "Los rubros del directorio y de los filtros.", ["nueva-categoria", "Nueva categoría"]) +
      '<div class="lista">' + st.datos.categorias.map(function (c) {
        var n = st.datos.locales.filter(function (l) { return l.categoria === c.id; }).length;
        return '<button class="fila" type="button" data-accion="editar-categoria" data-id="' + esc(c.id) + '" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) auto">' +
          '<span class="fila__nombre">' + esc(c.nombre) + '</span><span class="fila__dato">Corto: ' + esc(c.corto) + '</span><span class="fila__marcas"><span class="etiqueta">' + n + (n === 1 ? " local" : " locales") + "</span></span></button>";
      }).join("") + "</div>";
  }
  function abrirCategoria(id) {
    var c = id ? cat(id) : null, nuevo = !c;
    c = c || { id: "", nombre: "", corto: "" };
    var n = nuevo ? 0 : st.datos.locales.filter(function (l) { return l.categoria === c.id; }).length;
    st.editor = { tipo: "categoria", id: id };
    var html = '<div class="bloque">' + campo("Nombre", txt("nombre", c.nombre, ' required maxlength="40" placeholder="Ej: Indumentaria y calzado"')) +
      campo("Nombre corto", txt("corto", c.corto, ' required maxlength="12" placeholder="Ej: Moda"'), "Para lugares chicos, como los botones de la ficha.") + "</div>";
    abrirHoja(nuevo ? "Nueva categoría" : c.nombre, html, { borrar: !nuevo, noBorrable: n ? "Tiene " + n + " locales: pasalos a otra categoría antes de eliminarla" : "" });
    st.editor.guardar = function () {
      var f = $("#hoja-form"), v = function (k) { return f.elements[k].value.trim(); };
      if (!v("nombre")) return falta("nombre", "Poné el nombre.");
      if (!v("corto")) return falta("corto", "Poné el nombre corto.");
      cambiar(function () {
        if (nuevo) st.datos.categorias.push({ id: unico(slug(v("nombre")), st.datos.categorias), nombre: v("nombre"), corto: v("corto") });
        else { c.nombre = v("nombre"); c.corto = v("corto"); }
      }, (nuevo ? "Categoría creada" : "Cambios guardados") + ". Falta publicar.");
      cerrarHoja(true);
    };
    st.editor.borrar = function () {
      if (n) return;
      confirmar("Eliminar categoría", "“" + c.nombre + "” no tiene locales. Se quita de los filtros.", { si: "Eliminar" }).then(function (ok) {
        if (!ok) return;
        cambiar(function () { st.datos.categorias.splice(st.datos.categorias.indexOf(c), 1); }, "Categoría eliminada. Falta publicar.");
        cerrarHoja(true);
      });
    };
  }

  /* ---------- Vista previa, descartar y publicar ---------- */
  $("#btn-previa").addEventListener("click", function () {
    try { localStorage.setItem(CLAVE_BORRADOR, JSON.stringify({ datos: st.datos, subidas: st.subidas, base: st.base, ts: Date.now() })); } catch (e) {}
    window.open("../index.html?borrador", "_blank", "noopener");
    if (!hayCambios()) setTimeout(guardarBorrador, 3000);
  });
  $("#btn-descartar").addEventListener("click", function () {
    confirmar("Descartar cambios", "Se borran todos los cambios sin publicar y vuelve a quedar lo que está en la web.", { si: "Descartar" }).then(function (ok) {
      if (!ok) return;
      st.datos = JSON.parse(st.original); st.subidas = {};
      localStorage.removeItem(CLAVE_BORRADOR); pintarEstado(); render(); aviso("Cambios descartados.");
    });
  });
  $("#btn-publicar").addEventListener("click", function () {
    var r = resumen();
    confirmar("Publicar cambios", (r.length ? r.join(", ").replace(/^./, function (c) { return c.toUpperCase(); }) + ". " : "") + "Se ven en el sitio en uno o dos minutos.", { si: "Publicar" }).then(function (ok) {
      if (!ok) return;
      var btn = $("#btn-publicar"); btn.disabled = true; btn.textContent = "Publicando…";
      API.leerDatos().then(function (rem) {
        if (rem.sha !== st.base.blob) return confirmar("Hay una versión más nueva", "Mientras editabas se publicó otra versión del sitio. Si seguís, la tuya la reemplaza.", { si: "Publicar igual" });
        return true;
      }).then(function (seguir) {
        if (!seguir) return null;
        var usados = {}; st.datos.locales.forEach(function (l) { if (l.logo) usados[l.logo] = 1; });
        var archivos = [{ ruta: RUTA_DATOS, texto: serializar(st.datos) }];
        Object.keys(st.subidas).forEach(function (ruta) { if (usados[ruta]) archivos.push({ ruta: ruta, base64: st.subidas[ruta].split(",")[1] }); });
        return API.publicar(archivos, "Panel: " + (r.length ? r.join(", ") : "cambios de contenido")).then(function (res) {
          Object.keys(st.subidas).forEach(function (k) { st.recientes[k] = st.subidas[k]; });
          st.subidas = {}; st.original = JSON.stringify(st.datos); st.base = { blob: res.datosSha };
          localStorage.removeItem(CLAVE_BORRADOR);
          aviso("¡Publicado! El sitio se actualiza en uno o dos minutos.");
          render();
        });
      }).catch(function (e) { aviso(mensajeError(e), "error"); }).then(function () { btn.textContent = "Publicar cambios"; pintarEstado(); });
    });
  });

  /* ---------- Arranque ---------- */
  st.token = leerToken();
  if (LOCAL) { st.token = "local"; iniciar(); }
  else if (st.token) iniciar();
  else mostrarIngreso();
})();
