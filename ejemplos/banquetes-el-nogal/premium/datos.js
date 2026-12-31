/* DATOS DEL NEGOCIO: el único archivo que necesitas editar. */
const NEGOCIO = {
  nombre: "Banquetes El Nogal",
  // Código de país y número, solo dígitos. DEMOSTRACIÓN: es el de imotechnologics.
  whatsapp: "528180867859",
  moneda: "MX$",
  mapa: "https://www.google.com/maps/search/?api=1&query=Boulevard%20Eulalio%20Guti%C3%A9rrez%20Trevi%C3%B1o%201695%2C%20El%20Rosario%2C%2025297%20Saltillo",
  // Cámbialo a false cuando estén tus datos reales.
  catalogoDeEjemplo: true,
};

// Tipos de evento, con el color de sus flores y servilletas.
const EVENTOS = [
  { id: "boda", nombre: "Boda", flor: "#fff6ee", servilleta: "#e9a9b4" },
  { id: "xv", nombre: "XV años", flor: "#e8357f", servilleta: "#f7a6c6" },
  { id: "empresa", nombre: "Empresa", flor: "#ffb629", servilleta: "#22407f" },
  { id: "familia", nombre: "Familia", flor: "#f0532d", servilleta: "#19a08d" },
];

// Precio por persona. "pieza" es cómo se dibuja en la mesa: tipo y colores.
const MENU = [
  { id: "crema", tiempo: "Entradas", nombre: "Crema de nuez", detalle: "Con crutones y un toque de queso", precio: 55, pieza: { tipo: "tazon", a: "#e2bd85", b: "#8a5a2e" } },
  { id: "ensalada", tiempo: "Entradas", nombre: "Ensalada de la casa", detalle: "Hojas verdes, manzana y nuez", precio: 50, pieza: { tipo: "hojas", a: "#5fa03c", b: "#a8703d" } },
  { id: "asado", tiempo: "Platos fuertes", nombre: "Asado de puerco", detalle: "En salsa de chile rojo", precio: 115, pieza: { tipo: "guiso", a: "#a92c14", b: "#7d2413" } },
  { id: "pechuga", tiempo: "Platos fuertes", nombre: "Pechuga en salsa de nuez", detalle: "Rellena de espinaca y queso", precio: 125, pieza: { tipo: "filetes", a: "#e8bb7a", b: "#4f8a3c" } },
  { id: "arrachera", tiempo: "Platos fuertes", nombre: "Arrachera a las brasas", detalle: "En tiras, con cebolla asada", precio: 165, pieza: { tipo: "filetes", a: "#7a3a22", b: "#f4e3c2" } },
  { id: "arroz", tiempo: "Guarniciones", nombre: "Arroz a la mexicana", detalle: "Con chícharo y zanahoria", precio: 25, pieza: { tipo: "monte", a: "#f0813c", b: "#5fa03c" } },
  { id: "frijoles", tiempo: "Guarniciones", nombre: "Frijoles charros", detalle: "Servidos en cazuela", precio: 30, pieza: { tipo: "guiso", a: "#7a3b20", b: "#c96a45" } },
  { id: "papa", tiempo: "Guarniciones", nombre: "Papas al romero", detalle: "Doradas al horno", precio: 30, pieza: { tipo: "platon", a: "#f2c65a", b: "#3f7a35" } },
  { id: "agua", tiempo: "Bebidas", nombre: "Agua de jamaica", detalle: "En jarra al centro", precio: 20, pieza: { tipo: "jarra", a: "#c2183f" } },
  { id: "cafe", tiempo: "Bebidas", nombre: "Café de olla", detalle: "Con canela y piloncillo", precio: 25, pieza: { tipo: "olla", a: "#3a1a0c" } },
  { id: "pastel", tiempo: "Postres", nombre: "Pastel de nuez", detalle: "Con betún de vainilla", precio: 45, pieza: { tipo: "pastel", a: "#c98d4e", b: "#7a4a22" } },
  { id: "pan", tiempo: "Postres", nombre: "Pan de pulque", detalle: "Estilo Saltillo, con nuez", precio: 25, pieza: { tipo: "pan", a: "#c97a35", b: "#7a4a22" } },
  { id: "meseros", tiempo: "Servicio y montaje", nombre: "Meseros", detalle: "Servicio a la mesa durante el evento", precio: 60 },
  { id: "mantel", tiempo: "Servicio y montaje", nombre: "Mantelería blanca", detalle: "Mantel largo y servilletas", precio: 25 },
  { id: "centros", tiempo: "Servicio y montaje", nombre: "Centros de mesa", detalle: "Flores del color de tu evento", precio: 35 },
  { id: "luces", tiempo: "Servicio y montaje", nombre: "Guirnalda de luces", detalle: "Para jardín o terraza", precio: 20 },
];

// Horas para la degustación por día: 0 es domingo. 16.5 significa 4:30 p. m.
const CITAS = {
  mesesAdelante: 4,
  diasDeAnticipacion: 3,
  horario: { 0: [], 1: [], 2: [11, 12.5, 17, 18.5], 3: [11, 12.5, 17, 18.5], 4: [11, 12.5, 17, 18.5], 5: [11, 12.5, 17, 18.5], 6: [11, 12.5] },
};
