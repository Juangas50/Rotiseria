export const categories = [
  { id: 'pollo', name: 'Pollo', emoji: '🍗' },
  { id: 'carnes', name: 'Carnes', emoji: '🥩' },
  { id: 'acompañamientos', name: 'Acompañamientos', emoji: '🥔' },
  { id: 'bebidas', name: 'Bebidas', emoji: '🥤' },
  { id: 'postres', name: 'Postres', emoji: '🍮' },
  { id: 'promociones', name: 'Promociones', emoji: '🔥' },
];

export const products = [
  {
    id: 1,
    name: 'Pollo Entero',
    description: 'Fresco',
    price: 1299,
    category: 'pollo',
    featured: true,
  },
  {
    id: 2,
    name: 'Cuarto de Pollo',
    description: 'Fresco',
    price: 599,
    category: 'pollo',
  },
  {
    id: 3,
    name: 'Milanesas (3)',
    description: 'Recién frita',
    price: 519,
    originalPrice: 649,
    discount: 20,
    category: 'carnes',
    featured: true,
  },
  {
    id: 4,
    name: 'Costillas',
    description: 'A la parrilla',
    price: 1599,
    category: 'carnes',
  },
  {
    id: 5,
    name: 'Papas Caseras',
    description: 'Caseras',
    price: 299,
    category: 'acompañamientos',
    featured: true,
  },
  {
    id: 6,
    name: 'Ensalada',
    description: 'Fresca',
    price: 199,
    category: 'acompañamientos',
  },
  {
    id: 7,
    name: 'Agua Mineral',
    description: '500ml',
    price: 99,
    category: 'bebidas',
  },
  {
    id: 8,
    name: 'Gaseosa',
    description: '1.5L',
    price: 199,
    category: 'bebidas',
  },
  {
    id: 9,
    name: 'Flan Casero',
    description: 'Con dulce de leche',
    price: 349,
    category: 'postres',
  },
];

export const dailySpecial = {
  title: 'Pollo al horno + papas',
  subtitle: 'Recién asado esta mañana',
};
