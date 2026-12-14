export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  plataforma: string;
  descripcion: string;
  precio: number;
  /**
   * Imagen del producto. Guarda el archivo en public/img/productos/
   * con EXACTAMENTE este nombre (jpg, png o webp).
   */
  imagen: string;
  /** "cover" llena toda la zona (portadas de juegos).
   *  "contain" muestra el objeto completo (fotos de accesorios o cajas). */
  ajuste?: "cover" | "contain";
  /** Color de fondo que se ve detrás de las imágenes "contain". */
  fondo: string;
}

// Precios referenciales para el proyecto académico.
export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Hollow Knight",
    categoria: "Aventura",
    plataforma: "PC · Switch",
    descripcion: "Aventura de acción en un reino subterráneo de insectos, con exploración y combates desafiantes.",
    precio: 14.99,
    imagen: "/img/productos/hollow-knight.jpg",
    ajuste: "cover",
    fondo: "#181a2e",
  },
  {
    id: 2,
    nombre: "Stardew Valley",
    categoria: "Simulación",
    plataforma: "PC · Consola · Móvil",
    descripcion: "Hereda una granja, cultiva, cría animales y haz amistad con la gente del pueblo.",
    precio: 13.99,
    imagen: "/img/productos/stardew-valley.jpg",
    ajuste: "cover",
    fondo: "#181a2e",
  },
  {
    id: 3,
    nombre: "Forza Horizon 5",
    categoria: "Carreras",
    plataforma: "PC · Xbox",
    descripcion: "Carreras de mundo abierto ambientadas en México, con cientos de autos para conducir.",
    precio: 59.99,
    imagen: "/img/productos/forza-horizon-5.jpg",
    ajuste: "cover",
    fondo: "#181a2e",
  },
  {
    id: 4,
    nombre: "DOOM Eternal",
    categoria: "Acción",
    plataforma: "PC · Consola",
    descripcion: "Shooter en primera persona de ritmo frenético: enfrenta a hordas de demonios con un gran arsenal.",
    precio: 39.99,
    imagen: "/img/productos/doom-eternal.jpg",
    ajuste: "cover",
    fondo: "#181a2e",
  },
  {
    id: 5,
    nombre: "The Witcher 3: Wild Hunt",
    categoria: "RPG",
    plataforma: "PC · Consola",
    descripcion: "RPG de mundo abierto: acompaña a Geralt de Rivia en una épica historia de monstruos y decisiones.",
    precio: 39.99,
    imagen: "/img/productos/witcher-3.jpg",
    ajuste: "cover",
    fondo: "#181a2e",
  },
  {
    id: 6,
    nombre: "Microsoft Office Hogar y Estudiantes 2024",
    categoria: "Software",
    plataforma: "Windows · Mac",
    descripcion: "Word, Excel y PowerPoint con licencia de pago único para un equipo.",
    precio: 149.99,
    imagen: "/img/productos/office-2024.jpg",
    ajuste: "contain",
    fondo: "#f1f2f8",
  },
  {
    id: 7,
    nombre: "Bitdefender Total Security",
    categoria: "Software",
    plataforma: "Windows · Mac · Android · iOS",
    descripcion: "Antivirus y protección multidispositivo con licencia de 1 año.",
    precio: 39.99,
    imagen: "/img/productos/bitdefender.png",
    ajuste: "contain",
    fondo: "#f1f2f8",
  },
  {
    id: 8,
    nombre: "Control inalámbrico Xbox",
    categoria: "Accesorios",
    plataforma: "Xbox · PC · Móvil",
    descripcion: "Control con Bluetooth compatible con Xbox, PC, Android e iOS.",
    precio: 59.99,
    imagen: "/img/productos/control-xbox.webp",
    ajuste: "contain",
    fondo: "#f1f2f8",
  },
  {
    id: 9,
    nombre: "Logitech G502 HERO",
    categoria: "Accesorios",
    plataforma: "PC · Mac",
    descripcion: "Mouse gamer con sensor HERO de alta precisión y pesas ajustables.",
    precio: 39.99,
    imagen: "/img/productos/logitech-g502.webp",
    ajuste: "contain",
    fondo: "#f1f2f8",
  },
];
