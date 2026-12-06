/*
  Oeste Outlet — contenido administrable.
  Este archivo replica la forma de los datos que entregaría un CMS headless
  (Sanity, Strapi, WordPress REST). Para conectar el CMS alcanza con
  reemplazar window.OESTE por la respuesta de la API, manteniendo los campos.

  Esquema de un local:
  {
    id:          "nike",                 // slug único, se usa en la URL (marcas.html#nike)
    nombre:      "Nike",
    categoria:   "deporte",              // id de OESTE.categorias
    rubro:       "Indumentaria deportiva" | null,
    ubicacion:   { planta: "PB" | "PA", local: "38" }, // PB = planta baja, PA = primer piso
    horarios:    { lun: ["10:00","21:00"], ..., dom: null },  // null = cerrado ese día
    especiales:  [{ fecha: "2026-12-24", abre: "10:00", cierra: "18:00", nota: "Nochebuena" }],
    aConfirmar:  true,                   // horarios/ubicación de muestra hasta que el cliente los cargue
    destacado:   true,                   // aparece en la home
    logo:        "assets/img/logos/nike.svg", // opcional; sin logo se muestra un monograma provisorio
    telefono:    "011 4000-0000",        // opcional; sin teléfono la ficha muestra "A confirmar"
    logoEscala:  1.4,                    // opcional; agranda el logo dentro del recuadro (1 = tamaño equilibrado)
    logoColor:   "blanco"                // opcional; "blanco" = logo blanco sin fondo, "blanco-con-fondo" = logo blanco sobre un fondo de color. Los dos se muestran en negro sobre blanco
  }
*/
(function () {
  // Horarios de muestra por tipo de local (a confirmar con cada marca).
  var H = {
    tiendas:  { lun: ["10:00", "21:00"], mar: ["10:00", "21:00"], mie: ["10:00", "21:00"], jue: ["10:00", "21:00"], vie: ["10:00", "22:00"], sab: ["10:00", "22:00"], dom: ["11:00", "21:00"] },
    comidas:  { lun: ["10:00", "00:00"], mar: ["10:00", "00:00"], mie: ["10:00", "00:00"], jue: ["10:00", "00:00"], vie: ["10:00", "01:00"], sab: ["10:00", "01:00"], dom: ["10:00", "00:00"] },
    cafe:     { lun: ["08:00", "22:00"], mar: ["08:00", "22:00"], mie: ["08:00", "22:00"], jue: ["08:00", "22:00"], vie: ["08:00", "23:00"], sab: ["09:00", "23:00"], dom: ["09:00", "22:00"] },
    helados:  { lun: ["12:00", "00:00"], mar: ["12:00", "00:00"], mie: ["12:00", "00:00"], jue: ["12:00", "00:00"], vie: ["12:00", "01:00"], sab: ["12:00", "01:00"], dom: ["12:00", "00:00"] },
    kiosco:   { lun: ["08:00", "23:00"], mar: ["08:00", "23:00"], mie: ["08:00", "23:00"], jue: ["08:00", "23:00"], vie: ["08:00", "23:00"], sab: ["08:00", "23:00"], dom: ["09:00", "23:00"] },
    cine:     { lun: ["13:00", "01:00"], mar: ["13:00", "01:00"], mie: ["13:00", "01:00"], jue: ["13:00", "01:00"], vie: ["13:00", "02:00"], sab: ["11:00", "02:00"], dom: ["11:00", "01:00"] },
    juegos:   { lun: ["11:00", "22:00"], mar: ["11:00", "22:00"], mie: ["11:00", "22:00"], jue: ["11:00", "22:00"], vie: ["11:00", "23:00"], sab: ["10:00", "23:00"], dom: ["10:00", "22:00"] },
    colchones:{ lun: ["10:00", "21:00"], mar: ["10:00", "21:00"], mie: ["10:00", "21:00"], jue: ["10:00", "21:00"], vie: ["10:00", "21:00"], sab: ["10:00", "21:00"], dom: null }
  };

  // Fechas especiales generales (aplican a todos salvo que el local tenga las suyas).
  var ESPECIALES = [
    { fecha: "2026-12-24", abre: "10:00", cierra: "18:00", nota: "Nochebuena" },
    { fecha: "2026-12-25", cerrado: true, nota: "Navidad" },
    { fecha: "2026-12-31", abre: "10:00", cierra: "18:00", nota: "Fin de año" },
    { fecha: "2027-01-01", cerrado: true, nota: "Año Nuevo" }
  ];

  function L(id, nombre, categoria, rubro, planta, local, horarios, extra) {
    var o = { id: id, nombre: nombre, categoria: categoria, rubro: rubro, ubicacion: { planta: planta, local: local }, horarios: horarios, especiales: [], aConfirmar: true, destacado: false };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  window.OESTE = {
    centro: {
      nombre: "Oeste Outlet",
      bajada: "El primer Premium Outlet del Oeste",
      lema: "Todo tuyo.",
      direccion: "Av. Dr. Luis Güemes 369",
      zona: "Haedo, Buenos Aires",
      referencia: "Cerca del cruce con Av. Presidente Perón",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Oeste+Outlet+Av.+Dr.+Luis+G%C3%BCemes+369+Haedo",
      cocheras: "Más de mil cocheras cubiertas",
      patio: "Patio gastronómico para unas 750 personas",
      propuestas: "Más de diez propuestas gastronómicas",
      horarioGeneral: H.tiendas,
      horarioGeneralAConfirmar: true,
      especiales: ESPECIALES,
      redes: [
        { red: "Instagram", usuario: "@oesteoutlet.oficial", url: "https://www.instagram.com/oesteoutlet.oficial/", aConfirmar: false }
      ],
      contacto: { email: null, telefono: null } // a cargar por el cliente
    },

    categorias: [
      { id: "moda", nombre: "Indumentaria y calzado", corto: "Moda" },
      { id: "deporte", nombre: "Deporte", corto: "Deporte" },
      { id: "accesorios", nombre: "Accesorios y belleza", corto: "Belleza" },
      { id: "hogar", nombre: "Hogar, regalos y juguetes", corto: "Hogar" },
      { id: "tecnologia", nombre: "Tecnología y música", corto: "Tecno" },
      { id: "kiosco", nombre: "Kioscos", corto: "Kiosco" },
      { id: "gastronomia", nombre: "Gastronomía", corto: "Comer" },
      { id: "entretenimiento", nombre: "Cine y entretenimiento", corto: "Planes" }
    ],

    /*
      Números de local según el directorio del cartel del shopping (fotografiado en el lugar).
      Todo está en planta baja (PB) salvo Neverland, en el primer piso (PA).
      Los horarios siguen siendo de muestra (aConfirmar).
    */
    locales: [
      // Indumentaria, calzado y deporte
      L("nike", "Nike", "deporte", "Nike Factory Store", "PB", "38", H.tiendas, { destacado: true, logo: "assets/img/logos/nike.svg" }),
      L("adidas", "Adidas", "deporte", null, "PB", "22", H.tiendas, { destacado: true, logo: "assets/img/logos/adidas.svg" }),
      L("puma", "Puma", "deporte", null, "PB", "13", H.tiendas, { destacado: true, logo: "assets/img/logos/puma.svg" }),
      L("addnice", "Addnice", "moda", null, "PB", "23", H.tiendas, { logo: "assets/img/logos/addnice.png" }),
      L("levis", "Levi's", "moda", null, "PB", "20", H.tiendas, { destacado: true, logo: "assets/img/logos/levis.svg" }),
      L("cuesta-blanca", "Cuesta Blanca", "moda", null, "PB", "24", H.tiendas, { destacado: true, logo: "assets/img/logos/cuesta-blanca.svg", logoColor: "blanco" }),
      L("portsaid", "Portsaid", "moda", null, "PB", "36", H.tiendas, { destacado: true, logo: "assets/img/logos/portsaid.svg" }),
      L("equus", "Equus", "moda", null, "PB", "6", H.tiendas, { logo: "assets/img/logos/equus.svg", logoColor: "blanco" }),
      L("macowens", "Macowens", "moda", null, "PB", "4", H.tiendas, { logo: "assets/img/logos/macowens.png" }),
      L("47-street", "47 Street", "moda", null, "PB", "35", H.tiendas, { destacado: true, logo: "assets/img/logos/47-street.png" }),
      L("ver", "Ver", "moda", null, "PB", "34", H.tiendas, { logo: "assets/img/logos/ver.png" }),
      L("selu", "Selú", "moda", null, "PB", "17", H.tiendas, { logo: "assets/img/logos/selu.png" }),
      L("rusty", "Rusty", "moda", null, "PB", "12", H.tiendas, { destacado: true, logo: "assets/img/logos/rusty.png" }),
      L("cristobal-colon", "Cristóbal Colón", "moda", null, "PB", "15", H.tiendas, { logo: "assets/img/logos/cristobal-colon.png", logoEscala: 1.4 }),
      L("enzo", "Enzo", "moda", null, "PB", "18", H.tiendas, { logo: "assets/img/logos/enzo.png", logoColor: "blanco-con-fondo" }),
      L("kevingston", "Kevingston", "moda", null, "PB", "25", H.tiendas, { destacado: true, logo: "assets/img/logos/kevingston.png" }),
      L("stone", "Stone", "moda", null, "PB", "a confirmar", H.tiendas, { logo: "assets/img/logos/stone.png", logoColor: "blanco" }), // no figura en el cartel del shopping
      L("boardriders", "Boardriders", "moda", null, "PB", "3", H.tiendas, { logo: "assets/img/logos/boardriders.png" }),
      L("cheeky", "Cheeky", "moda", null, "PB", "21", H.tiendas, { logo: "assets/img/logos/cheeky.svg" }),
      L("soho", "Soho", "moda", null, "PB", "2", H.tiendas, { logo: "assets/img/logos/soho.png" }),
      L("atomik", "Atomik", "moda", null, "PB", "33", H.tiendas, { logo: "assets/img/logos/atomik.svg" }),
      L("santa-bohemia", "Santa Bohemia", "moda", null, "PB", "7", H.tiendas, { logo: "assets/img/logos/santa-bohemia.svg", logoColor: "blanco" }),
      L("carters", "Carter's", "moda", null, "PB", "9", H.tiendas, { logo: "assets/img/logos/carters.svg" }),

      // Accesorios, belleza, hogar y otros
      L("prune", "Prüne", "accesorios", null, "PB", "5", H.tiendas, { destacado: true, logo: "assets/img/logos/prune.png" }),
      L("xl-extra-large", "XL Extra Large", "accesorios", null, "PB", "19", H.tiendas, { logo: "assets/img/logos/xl-extra-large.png" }),
      L("rouge", "Rouge", "accesorios", null, "PB", "1", H.tiendas, { destacado: true, logo: "assets/img/logos/rouge.svg" }),
      L("pigmento", "Perfumerías Pigmento", "accesorios", "Perfumería", "PB", "37", H.tiendas, { logo: "assets/img/logos/pigmento.png" }),
      L("optical-world", "Optical World", "accesorios", "Óptica", "PB", "27a", H.tiendas, { logo: "assets/img/logos/optical-world.png" }),
      L("todo-moda", "Todo Moda", "accesorios", null, "PB", "27b", H.tiendas, { logo: "assets/img/logos/todo-moda.png" }),
      L("hola-canchera", "Hola Canchera", "accesorios", "Accesorios y moda", "PB", "Isla", H.tiendas, { logo: "assets/img/logos/hola-canchera.png" }), // en una isla del shopping
      L("miniso", "Miniso", "hogar", null, "PB", "10", H.tiendas, { destacado: true, logo: "assets/img/logos/miniso.svg" }),
      L("momo-store", "Momo Store", "hogar", null, "PB", "31", H.tiendas, { logo: "assets/img/logos/momo-store.png" }),
      L("carrousel", "Jugueterías Carrousel", "hogar", "Juguetería", "PB", "32", H.tiendas, { logo: "assets/img/logos/carrousel.png", logoEscala: 1.4 }),
      L("simmons", "Simmons", "hogar", "Colchones", "PB", "8", H.colchones, { logo: "assets/img/logos/simmons.png" }),
      L("magicstore", "Magicstore", "hogar", null, "PB", "28", H.tiendas, { logo: "assets/img/logos/magicstore.png", logoColor: "blanco" }),
      L("thonet-vander", "Thonet & Vander", "tecnologia", "Audio y tecnología", "PB", "Isla", H.tiendas, { logo: "assets/img/logos/thonet-vander.png" }), // en una isla del shopping
      L("plaza-musica", "Plaza Música", "tecnologia", "Vinilos", "PB", "Isla", H.tiendas, { logo: "assets/img/logos/plaza-musica.svg" }), // en una isla del shopping
      L("365-kioscos", "365 Kioscos Argentinos", "kiosco", "Kiosco", "PB", "42", H.kiosco, { logo: "assets/img/logos/365-kioscos.png", logoEscala: 1.4 }),

      // Gastronomía
      L("mcdonalds", "McDonald's", "gastronomia", "Hamburguesas", "PB", "30", H.comidas, { destacado: true, logo: "assets/img/logos/mcdonalds.svg" }),
      L("kfc", "KFC", "gastronomia", "Pollo frito", "PB", "46", H.comidas, { destacado: true, logo: "assets/img/logos/kfc.svg" }),
      L("burger-king", "Burger King", "gastronomia", "Hamburguesas", "PB", "49", H.comidas, { destacado: true, logo: "assets/img/logos/burger-king.svg" }),
      L("betos-lomitos", "Betos Lomitos", "gastronomia", "Lomitos", "PB", "50", H.comidas, { destacado: true, logo: "assets/img/logos/betos-lomitos.png", logoEscala: 1.4 }),
      L("cafe-martinez", "Café Martínez", "gastronomia", "Café", "PB", "53", H.cafe, { destacado: true, logo: "assets/img/logos/cafe-martinez.svg" }),
      L("don-antonio", "Don Antonio", "gastronomia", "Pizzas y empanadas", "PB", "43", H.comidas, { destacado: true, logo: "assets/img/logos/don-antonio.png", logoEscala: 1.4 }),
      L("tiprendo", "Tiprendo", "gastronomia", "Heladería", "PB", "29", H.helados, { destacado: true, logo: "assets/img/logos/tiprendo.png" }),
      L("punto-verona", "Punto Verona", "gastronomia", null, "PB", "44", H.comidas, { logo: "assets/img/logos/punto-verona.png", logoColor: "blanco-con-fondo" }),
      L("al-amir", "Al Amir", "gastronomia", "Shawarma", "PB", "45", H.comidas, { logo: "assets/img/logos/al-amir.png" }),
      L("mostaza", "Mostaza", "gastronomia", "Hamburguesas", "PB", "52", H.comidas, { logo: "assets/img/logos/mostaza.png", logoColor: "blanco" }),
      L("subway", "Subway", "gastronomia", "Sándwiches", "PB", "Isla", H.comidas, { logo: "assets/img/logos/subway.webp" }), // en una isla del shopping

      // Cine y entretenimiento
      L("showcase", "Showcase", "entretenimiento", "Cine", "PB", "51", H.cine, { destacado: true, logo: "assets/img/logos/showcase.svg", logoColor: "blanco" }),
      L("funpoint", "Funpoint", "entretenimiento", null, "PB", "41", H.juegos),
      L("neverland", "Neverland", "entretenimiento", "Sport & Play", "PA", "54", H.juegos, { destacado: true, logo: "assets/img/logos/neverland.svg" })
    ],

    // Promociones: contenido de EJEMPLO para mostrar el sistema. Se reemplaza desde el CMS.
    promos: [
      { id: "temporada", ejemplo: true, tipo: "Campaña", titulo: "Temporada de verano", detalle: "Las marcas renuevan stock con precios de outlet. Cada local publica sus beneficios.", marcas: [], vigencia: "Diciembre a febrero", color: "naranja" },
      { id: "deporte", ejemplo: true, tipo: "Por marca", titulo: "Semana del deporte", detalle: "Calzado y ropa deportiva con beneficios en las marcas adheridas.", marcas: ["nike", "adidas", "puma"], vigencia: "A confirmar", color: "amarillo" },
      { id: "banco", ejemplo: true, tipo: "Beneficio", titulo: "Cuotas y reintegros con tarjeta", detalle: "Bancos y billeteras adheridas. Condiciones según cada entidad.", marcas: [], vigencia: "A confirmar", color: "tinta" },
      { id: "patio", ejemplo: true, tipo: "Patio gastronómico", titulo: "Combos del patio", detalle: "Propuestas para compartir en el patio gastronómico.", marcas: ["mcdonalds", "kfc", "burger-king", "betos-lomitos"], vigencia: "A confirmar", color: "naranja" },
      { id: "cine", ejemplo: true, tipo: "Entretenimiento", titulo: "Día de cine", detalle: "Entradas con beneficio un día por semana en Showcase.", marcas: ["showcase"], vigencia: "A confirmar", color: "amarillo" },
      { id: "regalos", ejemplo: true, tipo: "Campaña", titulo: "Regalos de fin de año", detalle: "Ideas para regalar en moda, belleza, hogar y juguetes.", marcas: ["miniso", "carrousel", "rouge", "prune"], vigencia: "Diciembre", color: "tinta" }
    ],

    // Actividades: estructura lista; la única registrada es la inauguración.
    eventos: [
      { id: "inauguracion", titulo: "Gran Apertura", detalle: "Shows en vivo, música, actividades gratuitas y sorteos para estrenar el shopping.", fecha: null, pasado: true }
    ]
  };
})();
