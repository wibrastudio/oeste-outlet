/*
  Oeste Outlet — contenido del sitio: locales, horarios, promociones y datos del shopping.
  Se edita desde el panel de administración (/admin/), que reescribe este archivo al publicar.
  Si lo editás a mano, mantené JSON válido entre la primera llave y el punto y coma final.
*/
window.OESTE = {
  "centro": {
    "nombre": "Oeste Outlet",
    "bajada": "El primer Premium Outlet del Oeste",
    "lema": "Todo tuyo.",
    "direccion": "Av. Dr. Luis Güemes 369",
    "zona": "Haedo, Buenos Aires",
    "referencia": "Cerca del cruce con Av. Presidente Perón",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Oeste+Outlet+Av.+Dr.+Luis+G%C3%BCemes+369+Haedo",
    "cocheras": "Más de mil cocheras cubiertas",
    "patio": "Patio gastronómico para unas 750 personas",
    "propuestas": "Más de diez propuestas gastronómicas",
    "horarioGeneral": {
      "lun": [
        "10:00",
        "21:00"
      ],
      "mar": [
        "10:00",
        "21:00"
      ],
      "mie": [
        "10:00",
        "21:00"
      ],
      "jue": [
        "10:00",
        "21:00"
      ],
      "vie": [
        "10:00",
        "22:00"
      ],
      "sab": [
        "10:00",
        "22:00"
      ],
      "dom": [
        "11:00",
        "21:00"
      ]
    },
    "horarioGeneralAConfirmar": true,
    "especiales": [
      {
        "fecha": "2026-12-24",
        "abre": "10:00",
        "cierra": "18:00",
        "nota": "Nochebuena"
      },
      {
        "fecha": "2026-12-25",
        "cerrado": true,
        "nota": "Navidad"
      },
      {
        "fecha": "2026-12-31",
        "abre": "10:00",
        "cierra": "18:00",
        "nota": "Fin de año"
      },
      {
        "fecha": "2027-01-01",
        "cerrado": true,
        "nota": "Año Nuevo"
      }
    ],
    "redes": [
      {
        "red": "Instagram",
        "usuario": "@oesteoutlet.oficial",
        "url": "https://www.instagram.com/oesteoutlet.oficial/",
        "aConfirmar": false
      }
    ],
    "contacto": {
      "email": null,
      "telefono": null
    }
  },
  "categorias": [
    {
      "id": "moda",
      "nombre": "Indumentaria y calzado",
      "corto": "Moda"
    },
    {
      "id": "deporte",
      "nombre": "Deporte",
      "corto": "Deporte"
    },
    {
      "id": "accesorios",
      "nombre": "Accesorios y belleza",
      "corto": "Belleza"
    },
    {
      "id": "hogar",
      "nombre": "Hogar, regalos y juguetes",
      "corto": "Hogar"
    },
    {
      "id": "tecnologia",
      "nombre": "Tecnología y música",
      "corto": "Tecno"
    },
    {
      "id": "kiosco",
      "nombre": "Kioscos",
      "corto": "Kiosco"
    },
    {
      "id": "gastronomia",
      "nombre": "Gastronomía",
      "corto": "Comer"
    },
    {
      "id": "entretenimiento",
      "nombre": "Cine y entretenimiento",
      "corto": "Planes"
    }
  ],
  "locales": [
    {
      "id": "nike",
      "nombre": "Nike",
      "categoria": "deporte",
      "rubro": "Nike Factory Store",
      "ubicacion": {
        "planta": "PB",
        "local": "38"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/nike.svg"
    },
    {
      "id": "adidas",
      "nombre": "Adidas",
      "categoria": "deporte",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "22"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/adidas.svg"
    },
    {
      "id": "puma",
      "nombre": "Puma",
      "categoria": "deporte",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "13"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/puma.svg"
    },
    {
      "id": "addnice",
      "nombre": "Addnice",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "23"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/addnice.png"
    },
    {
      "id": "levis",
      "nombre": "Levi's",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "20"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/levis.svg"
    },
    {
      "id": "cuesta-blanca",
      "nombre": "Cuesta Blanca",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "24"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/cuesta-blanca.svg",
      "logoColor": "blanco"
    },
    {
      "id": "portsaid",
      "nombre": "Portsaid",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "36"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/portsaid.svg"
    },
    {
      "id": "equus",
      "nombre": "Equus",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "6"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/equus.svg",
      "logoColor": "blanco"
    },
    {
      "id": "macowens",
      "nombre": "Macowens",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "4"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/macowens.png"
    },
    {
      "id": "47-street",
      "nombre": "47 Street",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "35"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/47-street.png"
    },
    {
      "id": "ver",
      "nombre": "Ver",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "34"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/ver.png"
    },
    {
      "id": "selu",
      "nombre": "Selú",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "17"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/selu.png"
    },
    {
      "id": "rusty",
      "nombre": "Rusty",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "12"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/rusty.png",
      "telefono": "213123"
    },
    {
      "id": "cristobal-colon",
      "nombre": "Cristóbal Colón",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "15"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/cristobal-colon.png",
      "logoEscala": 1.4
    },
    {
      "id": "enzo",
      "nombre": "Enzo",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "18"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/enzo.png",
      "logoColor": "blanco-con-fondo"
    },
    {
      "id": "kevingston",
      "nombre": "Kevingston",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "25"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/kevingston.png"
    },
    {
      "id": "stone",
      "nombre": "Stone",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "a confirmar"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/stone.png",
      "logoColor": "blanco"
    },
    {
      "id": "boardriders",
      "nombre": "Boardriders",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "3"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/boardriders.png"
    },
    {
      "id": "cheeky",
      "nombre": "Cheeky",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "21"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/cheeky.svg"
    },
    {
      "id": "soho",
      "nombre": "Soho",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "2"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/soho.png"
    },
    {
      "id": "atomik",
      "nombre": "Atomik",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "33"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/atomik.svg"
    },
    {
      "id": "santa-bohemia",
      "nombre": "Santa Bohemia",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "7"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/santa-bohemia.svg",
      "logoColor": "blanco"
    },
    {
      "id": "carters",
      "nombre": "Carter's",
      "categoria": "moda",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "9"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/carters.svg"
    },
    {
      "id": "prune",
      "nombre": "Prüne",
      "categoria": "accesorios",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "5"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/prune.png"
    },
    {
      "id": "xl-extra-large",
      "nombre": "XL Extra Large",
      "categoria": "accesorios",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "19"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/xl-extra-large.png"
    },
    {
      "id": "rouge",
      "nombre": "Rouge",
      "categoria": "accesorios",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "1"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/rouge.svg"
    },
    {
      "id": "pigmento",
      "nombre": "Perfumerías Pigmento",
      "categoria": "accesorios",
      "rubro": "Perfumería",
      "ubicacion": {
        "planta": "PB",
        "local": "37"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/pigmento.png"
    },
    {
      "id": "optical-world",
      "nombre": "Optical World",
      "categoria": "accesorios",
      "rubro": "Óptica",
      "ubicacion": {
        "planta": "PB",
        "local": "27a"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/optical-world.png"
    },
    {
      "id": "todo-moda",
      "nombre": "Todo Moda",
      "categoria": "accesorios",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "27b"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/todo-moda.png"
    },
    {
      "id": "hola-canchera",
      "nombre": "Hola Canchera",
      "categoria": "accesorios",
      "rubro": "Accesorios y moda",
      "ubicacion": {
        "planta": "PB",
        "local": "Isla"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/hola-canchera.png"
    },
    {
      "id": "miniso",
      "nombre": "Miniso",
      "categoria": "hogar",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "10"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/miniso.svg"
    },
    {
      "id": "momo-store",
      "nombre": "Momo Store",
      "categoria": "hogar",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "31"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/momo-store.png"
    },
    {
      "id": "carrousel",
      "nombre": "Jugueterías Carrousel",
      "categoria": "hogar",
      "rubro": "Juguetería",
      "ubicacion": {
        "planta": "PB",
        "local": "32"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/carrousel.png",
      "logoEscala": 1.4
    },
    {
      "id": "simmons",
      "nombre": "Simmons",
      "categoria": "hogar",
      "rubro": "Colchones",
      "ubicacion": {
        "planta": "PB",
        "local": "8"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "21:00"
        ],
        "sab": [
          "10:00",
          "21:00"
        ],
        "dom": null
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/simmons.png"
    },
    {
      "id": "magicstore",
      "nombre": "Magicstore",
      "categoria": "hogar",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "28"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/magicstore.png",
      "logoColor": "blanco"
    },
    {
      "id": "thonet-vander",
      "nombre": "Thonet & Vander",
      "categoria": "tecnologia",
      "rubro": "Audio y tecnología",
      "ubicacion": {
        "planta": "PB",
        "local": "Isla"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/thonet-vander.png"
    },
    {
      "id": "plaza-musica",
      "nombre": "Plaza Música",
      "categoria": "tecnologia",
      "rubro": "Vinilos",
      "ubicacion": {
        "planta": "PB",
        "local": "Isla"
      },
      "horarios": {
        "lun": [
          "10:00",
          "21:00"
        ],
        "mar": [
          "10:00",
          "21:00"
        ],
        "mie": [
          "10:00",
          "21:00"
        ],
        "jue": [
          "10:00",
          "21:00"
        ],
        "vie": [
          "10:00",
          "22:00"
        ],
        "sab": [
          "10:00",
          "22:00"
        ],
        "dom": [
          "11:00",
          "21:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/plaza-musica.svg"
    },
    {
      "id": "365-kioscos",
      "nombre": "365 Kioscos Argentinos",
      "categoria": "kiosco",
      "rubro": "Kiosco",
      "ubicacion": {
        "planta": "PB",
        "local": "42"
      },
      "horarios": {
        "lun": [
          "08:00",
          "23:00"
        ],
        "mar": [
          "08:00",
          "23:00"
        ],
        "mie": [
          "08:00",
          "23:00"
        ],
        "jue": [
          "08:00",
          "23:00"
        ],
        "vie": [
          "08:00",
          "23:00"
        ],
        "sab": [
          "08:00",
          "23:00"
        ],
        "dom": [
          "09:00",
          "23:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/365-kioscos.png",
      "logoEscala": 1.4
    },
    {
      "id": "mcdonalds",
      "nombre": "McDonald's",
      "categoria": "gastronomia",
      "rubro": "Hamburguesas",
      "ubicacion": {
        "planta": "PB",
        "local": "30"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/mcdonalds.svg"
    },
    {
      "id": "kfc",
      "nombre": "KFC",
      "categoria": "gastronomia",
      "rubro": "Pollo frito",
      "ubicacion": {
        "planta": "PB",
        "local": "46"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/kfc.svg"
    },
    {
      "id": "burger-king",
      "nombre": "Burger King",
      "categoria": "gastronomia",
      "rubro": "Hamburguesas",
      "ubicacion": {
        "planta": "PB",
        "local": "49"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/burger-king.svg"
    },
    {
      "id": "betos-lomitos",
      "nombre": "Betos Lomitos",
      "categoria": "gastronomia",
      "rubro": "Lomitos",
      "ubicacion": {
        "planta": "PB",
        "local": "50"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/betos-lomitos.png",
      "logoEscala": 1.4
    },
    {
      "id": "cafe-martinez",
      "nombre": "Café Martínez",
      "categoria": "gastronomia",
      "rubro": "Café",
      "ubicacion": {
        "planta": "PB",
        "local": "53"
      },
      "horarios": {
        "lun": [
          "08:00",
          "22:00"
        ],
        "mar": [
          "08:00",
          "22:00"
        ],
        "mie": [
          "08:00",
          "22:00"
        ],
        "jue": [
          "08:00",
          "22:00"
        ],
        "vie": [
          "08:00",
          "23:00"
        ],
        "sab": [
          "09:00",
          "23:00"
        ],
        "dom": [
          "09:00",
          "22:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/cafe-martinez.svg"
    },
    {
      "id": "don-antonio",
      "nombre": "Don Antonio",
      "categoria": "gastronomia",
      "rubro": "Pizzas y empanadas",
      "ubicacion": {
        "planta": "PB",
        "local": "43"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/don-antonio.png",
      "logoEscala": 1.4
    },
    {
      "id": "tiprendo",
      "nombre": "Tiprendo",
      "categoria": "gastronomia",
      "rubro": "Heladería",
      "ubicacion": {
        "planta": "PB",
        "local": "29"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/tiprendo.png"
    },
    {
      "id": "punto-verona",
      "nombre": "Punto Verona",
      "categoria": "gastronomia",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "44"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/punto-verona.png",
      "logoColor": "blanco-con-fondo"
    },
    {
      "id": "al-amir",
      "nombre": "Al Amir",
      "categoria": "gastronomia",
      "rubro": "Shawarma",
      "ubicacion": {
        "planta": "PB",
        "local": "45"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/al-amir.png"
    },
    {
      "id": "mostaza",
      "nombre": "Mostaza",
      "categoria": "gastronomia",
      "rubro": "Hamburguesas",
      "ubicacion": {
        "planta": "PB",
        "local": "52"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/mostaza.png",
      "logoColor": "blanco"
    },
    {
      "id": "subway",
      "nombre": "Subway",
      "categoria": "gastronomia",
      "rubro": "Sándwiches",
      "ubicacion": {
        "planta": "PB",
        "local": "Isla"
      },
      "horarios": {
        "lun": [
          "10:00",
          "00:00"
        ],
        "mar": [
          "10:00",
          "00:00"
        ],
        "mie": [
          "10:00",
          "00:00"
        ],
        "jue": [
          "10:00",
          "00:00"
        ],
        "vie": [
          "10:00",
          "01:00"
        ],
        "sab": [
          "10:00",
          "01:00"
        ],
        "dom": [
          "10:00",
          "00:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false,
      "logo": "assets/img/logos/subway.webp"
    },
    {
      "id": "showcase",
      "nombre": "Showcase",
      "categoria": "entretenimiento",
      "rubro": "Cine",
      "ubicacion": {
        "planta": "PB",
        "local": "51"
      },
      "horarios": {
        "lun": [
          "10:00",
          "01:00"
        ],
        "mar": [
          "10:00",
          "01:00"
        ],
        "mie": [
          "10:00",
          "01:00"
        ],
        "jue": [
          "10:00",
          "01:00"
        ],
        "vie": [
          "10:00",
          "02:00"
        ],
        "sab": [
          "10:00",
          "02:00"
        ],
        "dom": [
          "10:00",
          "01:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/showcase.svg",
      "logoColor": "blanco",
      "web": "https://entradas.todoshowcase.com/showcase/",
      "webTexto": "Comprar entradas"
    },
    {
      "id": "funpoint",
      "nombre": "Funpoint",
      "categoria": "entretenimiento",
      "rubro": null,
      "ubicacion": {
        "planta": "PB",
        "local": "41"
      },
      "horarios": {
        "lun": [
          "11:00",
          "22:00"
        ],
        "mar": [
          "11:00",
          "22:00"
        ],
        "mie": [
          "11:00",
          "22:00"
        ],
        "jue": [
          "11:00",
          "22:00"
        ],
        "vie": [
          "11:00",
          "23:00"
        ],
        "sab": [
          "10:00",
          "23:00"
        ],
        "dom": [
          "10:00",
          "22:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": false
    },
    {
      "id": "neverland",
      "nombre": "Neverland",
      "categoria": "entretenimiento",
      "rubro": "Sport & Play",
      "ubicacion": {
        "planta": "PA",
        "local": "54"
      },
      "horarios": {
        "lun": [
          "11:00",
          "22:00"
        ],
        "mar": [
          "11:00",
          "22:00"
        ],
        "mie": [
          "11:00",
          "22:00"
        ],
        "jue": [
          "11:00",
          "22:00"
        ],
        "vie": [
          "11:00",
          "23:00"
        ],
        "sab": [
          "10:00",
          "23:00"
        ],
        "dom": [
          "10:00",
          "22:00"
        ]
      },
      "especiales": [],
      "aConfirmar": true,
      "destacado": true,
      "logo": "assets/img/logos/neverland.svg"
    }
  ],
  "promos": [
    {
      "id": "5-000-todas-las-entradas",
      "tipo": "Entretenimiento",
      "titulo": "$5.000 todas las entradas",
      "detalle": "Precio outlet, solo en Haedo. Todas las entradas a $5.000 del 3 al 9 de diciembre.",
      "marcas": [
        "showcase"
      ],
      "vigencia": "Del 3 al 9/12",
      "color": "naranja",
      "hasta": "2026-12-09"
    },
    {
      "id": "temporada",
      "ejemplo": true,
      "tipo": "Campaña",
      "titulo": "Temporada de verano",
      "detalle": "Las marcas renuevan stock con precios de outlet. Cada local publica sus beneficios.",
      "marcas": [],
      "vigencia": "Diciembre a febrero",
      "color": "naranja"
    },
    {
      "id": "deporte",
      "ejemplo": true,
      "tipo": "Por marca",
      "titulo": "Semana del deporte",
      "detalle": "Calzado y ropa deportiva con beneficios en las marcas adheridas.",
      "marcas": [
        "nike",
        "adidas",
        "puma"
      ],
      "vigencia": "A confirmar",
      "color": "amarillo"
    },
    {
      "id": "banco",
      "ejemplo": true,
      "tipo": "Beneficio",
      "titulo": "Cuotas y reintegros con tarjeta",
      "detalle": "Bancos y billeteras adheridas. Condiciones según cada entidad.",
      "marcas": [],
      "vigencia": "A confirmar",
      "color": "tinta"
    },
    {
      "id": "patio",
      "ejemplo": true,
      "tipo": "Patio gastronómico",
      "titulo": "Combos del patio",
      "detalle": "Propuestas para compartir en el patio gastronómico.",
      "marcas": [
        "mcdonalds",
        "kfc",
        "burger-king",
        "betos-lomitos"
      ],
      "vigencia": "A confirmar",
      "color": "naranja"
    },
    {
      "id": "cine",
      "ejemplo": true,
      "tipo": "Entretenimiento",
      "titulo": "Día de cine",
      "detalle": "Entradas con beneficio un día por semana en Showcase.",
      "marcas": [
        "showcase"
      ],
      "vigencia": "A confirmar",
      "color": "amarillo"
    },
    {
      "id": "regalos",
      "ejemplo": true,
      "tipo": "Campaña",
      "titulo": "Regalos de fin de año",
      "detalle": "Ideas para regalar en moda, belleza, hogar y juguetes.",
      "marcas": [
        "miniso",
        "carrousel",
        "rouge",
        "prune"
      ],
      "vigencia": "Diciembre",
      "color": "tinta"
    }
  ],
  "eventos": [
    {
      "id": "inauguracion",
      "titulo": "Gran Apertura",
      "detalle": "Shows en vivo, música, actividades gratuitas y sorteos para estrenar el shopping.",
      "fecha": null,
      "pasado": true
    }
  ]
};
