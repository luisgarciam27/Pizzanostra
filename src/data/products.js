/**
 * Catálogo oficial de PIZZA NOSTRA – Sabores de Italia (Huancayo, Perú).
 * Edita precios, descripciones o rutas de imágenes fácilmente desde este archivo.
 * Las imágenes personalizadas se pueden colocar en /public/assets/ y referenciar aquí.
 */

export const BUSINESS_INFO = {
  name: 'PIZZA NOSTRA',
  subtitle: 'Sabores de Italia',
  city: 'Huancayo, Perú',
  whatsappNumber: '51957520968',
  displayPhone: '957 520 968',
  yapeNumber: '957 520 968',
  yapeRawNumber: '957520968',
  openHour: 17,
  openMinute: 30, // 5:30 PM
  closeHour: 22,
  closeMinute: 30, // 10:30 PM
  hoursLabel: '5:30 PM a 10:30 PM',
  phrases: [
    'Hechas con pasión, para momentos inolvidables',
    'El sabor que te hace volver cada vez',
    'Hechas con ingredientes de calidad y mucho amor',
  ],
  districts: [
    'Huancayo Centro',
    'El Tambo',
    'Chilca',
    'San Carlos',
    'Palián',
    'Pilcomayo',
    'Otro',
  ],
};

export const HERO_SLIDES = [
  {
    id: 'slide-oven',
    eyebrow: 'Horno artesanal · Huancayo',
    title: 'Sabores de Italia directo a tu mesa',
    subtitle: 'Hechas con pasión, para momentos inolvidables. Masa madurada, pomodoro italiano y mozzarella fundida.',
    ctaLabel: 'Explorar carta',
    image: '/src/assets/images/pizza_hero_oven_1796708125186.jpg',
    targetTab: 'menu',
  },
  {
    id: 'slide-4x4',
    eyebrow: 'Promo Familiar 4x4 · S/ 40',
    title: '4 sabores en una pizza familiar + gaseosa',
    subtitle: 'Combina tus cuatro especialidades favoritas en 35 cm aprox. Ideal para compartir en casa.',
    ctaLabel: 'Armar mi 4x4',
    image: '/src/assets/images/pizza_peperoni_1796708125759.jpg',
    productId: 'promo-familiar-4x4',
  },
  {
    id: 'slide-combo-americana',
    eyebrow: 'Combo con Pepsi · S/ 25',
    title: 'Americana Familiar + Pepsi 750 ml',
    subtitle: 'Nuestra pizza Americana familiar recién horneada acompañada de una Pepsi helada de 750 ml.',
    ctaLabel: 'Pedir combo S/ 25',
    image: '/assets/aistudio/IMG-20261207-WA0103_07967940.jpg',
    imagePosition: 'object-[center_66%]',
    productId: 'combo-americana-pepsi',
  },
  {
    id: 'slide-combo-hawaiana',
    eyebrow: 'Combo con Pepsi · S/ 30',
    title: 'Hawaiana Familiar + Pepsi 750 ml',
    subtitle: 'El balance perfecto entre jamón, piña y mozzarella fundida junto a tu Pepsi de 750 ml.',
    ctaLabel: 'Pedir combo S/ 30',
    image: '/assets/aistudio/IMG-20261207-WA0104_fd75ca23.jpg',
    imagePosition: 'object-[center_66%]',
    productId: 'combo-hawaiana-pepsi',
  },
  {
    id: 'slide-miercoles',
    eyebrow: 'Promo Miércoles · 50% OFF',
    title: 'La 2da pizza familiar a mitad de precio',
    subtitle: 'Todos los miércoles el descuento se aplica automáticamente al agregar dos o más familiares.',
    ctaLabel: 'Ver familiares',
    image: '/assets/aistudio/IMG-20261207-WA0102_ded4b72c.jpg',
    imagePosition: 'object-[center_90%]',
    targetTab: 'promos',
  },
];

export const PIZZA_FLAVORS = [
  'Margarita',
  'Americana',
  'Peperoni',
  'Hawaiana',
  'Hawaiana Especial',
  'Salame',
  'Bluceli',
  'Vegana',
];

export const PRODUCTS = [
  // === PROMOS Y COMBOS ===
  {
    id: 'promo-familiar-4x4',
    name: 'Promo Familiar 4x4',
    category: 'promos',
    description:
      'Escoge 4 sabores a tu gusto en una pizza familiar (35 cm aprox.) + gaseosa incluida.',
    image: '/src/assets/images/pizza_peperoni_1796708125759.jpg',
    fixedPrice: 40,
    isPromo4x4: true,
    includesDrink: 'Gaseosa incluida',
    tag: '4 sabores + gaseosa',
  },
  {
    id: 'promo-miercoles-info',
    name: 'Promo Miércoles 50% OFF',
    category: 'promos',
    description:
      'Todos los miércoles, la 2da pizza familiar sale a mitad de precio automáticamente en tu canasta.',
    image: '/assets/aistudio/IMG-20261207-WA0102_ded4b72c.jpg',
    imagePosition: 'object-[center_92%]',
    isPromoShowcase: true,
    tag: 'Solo miércoles',
  },
  {
    id: 'combo-americana-pepsi',
    name: 'Combo Americana + Pepsi 750 ml',
    category: 'combos',
    description:
      '1 Pizza Familiar Americana (pomodoro, mozzarella, jamón ahumado y aceitunas verdes) + 1 gaseosa Pepsi de 750 ml.',
    image: '/assets/aistudio/IMG-20261207-WA0103_07967940.jpg',
    imagePosition: 'object-[center_66%]',
    fixedPrice: 25,
    isCombo: true,
    includesDrink: 'Pepsi 750 ml',
    tag: 'Combo Pepsi',
  },
  {
    id: 'combo-hawaiana-pepsi',
    name: 'Combo Hawaiana + Pepsi 750 ml',
    category: 'combos',
    description:
      '1 Pizza Familiar Hawaiana (pomodoro, mozzarella, jamón, piña y pimiento agridulce) + 1 gaseosa Pepsi de 750 ml.',
    image: '/assets/aistudio/IMG-20261207-WA0104_fd75ca23.jpg',
    imagePosition: 'object-[center_66%]',
    fixedPrice: 30,
    isCombo: true,
    includesDrink: 'Pepsi 750 ml',
    tag: 'Combo Pepsi',
  },

  // === PIZZAS (FAMILIARES 35 cm / MEDIANAS 25 cm) ===
  {
    id: 'margarita',
    name: 'Margarita',
    category: 'pizzas',
    description:
      'La clásica y perfecta: pomodoro italiano, mozzarella fundida, albahaca fresca y tomate en rodajas.',
    image: '/src/assets/images/pizza_margarita_1796708124485.jpg',
    priceFamiliar: 26,
    priceMediana: 16,
    tag: 'Clásica italiana',
  },
  {
    id: 'americana',
    name: 'Americana',
    category: 'pizzas',
    description:
      'Deliciosa combinación de pomodoro, mozzarella, jamón ahumado y aceitunas verdes.',
    image: '/src/assets/images/pizza_peperoni_1796708125759.jpg',
    priceFamiliar: 28,
    priceMediana: 17,
    tag: 'Favorita de casa',
  },
  {
    id: 'peperoni',
    name: 'Peperoni',
    category: 'pizzas',
    description:
      'Mucho sabor y carácter con pomodoro, mozzarella, peperoni y pimiento agridulce.',
    image: '/src/assets/images/pizza_peperoni_1796708125759.jpg',
    priceFamiliar: 30,
    priceMediana: 18,
    tag: 'Intensa',
  },
  {
    id: 'hawaiana',
    name: 'Hawaiana',
    category: 'pizzas',
    description:
      'El balance ideal entre dulce y salado: pomodoro, mozzarella, jamón, piña y pimiento agridulce.',
    image: '/src/assets/images/pizza_hawaiana_1796708124951.jpg',
    priceFamiliar: 34,
    priceMediana: 20,
    tag: 'Dulce y salada',
  },
  {
    id: 'hawaiana-especial',
    name: 'Hawaiana Especial',
    category: 'pizzas',
    description:
      'Más irresistible: pomodoro, mozzarella, jamón, duraznos, pimientos agridulces y aceituna.',
    image: '/src/assets/images/pizza_hawaiana_1796708124951.jpg',
    priceFamiliar: 36,
    priceMediana: 23,
    tag: 'Con duraznos',
  },
  {
    id: 'salame',
    name: 'Salame',
    category: 'pizzas',
    description:
      'Intenso y sabroso: pomodoro, mozzarella, salame, pimentón y aceitunas.',
    image: '/src/assets/images/pizza_salame_bluceli_1796708126300.jpg',
    priceFamiliar: 30,
    priceMediana: 18,
    tag: 'Tradicional',
  },
  {
    id: 'bluceli',
    name: 'Bluceli',
    category: 'pizzas',
    description:
      'Jugosa carne molida con pomodoro, mozzarella, aceitunas, chorizo y pimientos agridulces.',
    image: '/src/assets/images/pizza_salame_bluceli_1796708126300.jpg',
    priceFamiliar: 36,
    priceMediana: 23,
    tag: 'Especialidad de carne',
  },
  {
    id: 'vegana',
    name: 'Vegana',
    category: 'pizzas',
    description:
      'Fresca y nutritiva: pomodoro, mozzarella, cebolla, espárragos, champiñones y pimiento agridulce.',
    image: '/src/assets/images/pizza_vegana_1796708126098.jpg',
    priceFamiliar: 36,
    priceMediana: 23,
    tag: 'Vegetales frescos',
  },
];
