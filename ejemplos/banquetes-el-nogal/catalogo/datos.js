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

// Precio por persona. Cambia la foto por la tuya en la carpeta img.
const MENU = [
  { id: "crema", tiempo: "Entradas", nombre: "Crema de nuez", detalle: "Con crutones y un toque de queso", precio: 55, foto: "img/crema.svg" },
  { id: "ensalada", tiempo: "Entradas", nombre: "Ensalada de la casa", detalle: "Hojas verdes, manzana y nuez", precio: 50, foto: "img/ensalada.svg" },
  { id: "asado", tiempo: "Platos fuertes", nombre: "Asado de puerco", detalle: "En salsa de chile rojo", precio: 115, foto: "img/asado.svg" },
  { id: "pechuga", tiempo: "Platos fuertes", nombre: "Pechuga en salsa de nuez", detalle: "Rellena de espinaca y queso", precio: 125, foto: "img/pechuga.svg" },
  { id: "arrachera", tiempo: "Platos fuertes", nombre: "Arrachera a las brasas", detalle: "En tiras, con cebolla asada", precio: 165, foto: "img/arrachera.svg" },
  { id: "arroz", tiempo: "Guarniciones", nombre: "Arroz a la mexicana", detalle: "Con chícharo y zanahoria", precio: 25, foto: "img/arroz.svg" },
  { id: "frijoles", tiempo: "Guarniciones", nombre: "Frijoles charros", detalle: "Servidos en cazuela", precio: 30, foto: "img/frijoles.svg" },
  { id: "papa", tiempo: "Guarniciones", nombre: "Papas al romero", detalle: "Doradas al horno", precio: 30, foto: "img/papa.svg" },
  { id: "agua", tiempo: "Bebidas", nombre: "Agua de jamaica", detalle: "En jarra al centro", precio: 20, foto: "img/agua.svg" },
  { id: "cafe", tiempo: "Bebidas", nombre: "Café de olla", detalle: "Con canela y piloncillo", precio: 25, foto: "img/cafe.svg" },
  { id: "pastel", tiempo: "Postres", nombre: "Pastel de nuez", detalle: "Con betún de vainilla", precio: 45, foto: "img/pastel.svg" },
  { id: "pan", tiempo: "Postres", nombre: "Pan de pulque", detalle: "Estilo Saltillo, con nuez", precio: 25, foto: "img/pan.svg" },
];
