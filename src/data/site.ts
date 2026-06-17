export const site = {
  name: 'La Chula Tacos',
  tagline: 'Street-gourmet en Navojoa',
  city: 'Navojoa, Sonora',
  rating: 4.9,
  reviewCount: 120,
  whatsapp: 'https://wa.me/526421377999',
  phone: '+52-642-137-7999',
  maps: 'https://maps.google.com/?q=La+Chula+Tacos+Navojoa',
  orderCta: 'Haz tu Pedido',
  hours: 'Mie – Lun · 8:00 AM - 03:00 PM y 5:00 PM – 12:00 AM',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
} as const;

/** SEO centralizado — keywords locales para Navojoa / Sonora */
export const seo = {
  baseUrl: 'https://lachulatacosmx.netlify.app',
  locale: 'es_MX',
  defaultImage: '/imgs/carne-al-carbon.jpg',
  twitterHandle: '@lachulatacos',
  geo: {
    latitude: 27.0706,
    longitude: -109.4437,
  },
  address: {
    locality: 'Navojoa',
    region: 'Sonora',
    country: 'MX',
  },
  keywords: [
    'tacos Navojoa',
    'taquería Navojoa',
    'carne asada Navojoa',
    'La Chula Tacos',
    'tacos premium Sonora',
    'restaurante Navojoa',
    'street food Navojoa',
  ],
  pages: {
    home: {
      title: 'La Chula Tacos | Taquería Premium y Carne Asada en Navojoa, Sonora',
      description:
        'Tacos de carne asada premium, terraza al aire libre y barra infinita de salsas en Navojoa. 4.9★ en Google. Menú, ubicación y pedidos por WhatsApp.',
    },
    menu: {
      title: 'Menú Completo | Tacos y Carne Asada — La Chula Tacos Navojoa',
      description:
        'Menú de La Chula Tacos en Navojoa: tacos de asada premium, sirloin, entradas, clásicos, bebidas artesanales y coyota con nieve. Precios en MXN.',
    },
    nosotros: {
      title: 'Nosotros | Historia de La Chula Tacos — Street-Gourmet Navojoa',
      description:
        'Conoce La Chula Tacos: taquería street-gourmet en Navojoa con carne asada premium, terraza al aire libre y ambiente nocturno junto al fuego.',
    },
    galeria: {
      title: 'Galería | Fotos de Parrilla y Platillos — La Chula Tacos Navojoa',
      description:
        'Galería de La Chula Tacos: parrilla, tacos, terraza y ambiente en Navojoa, Sonora. Momentos junto al fuego en la mejor taquería de la ciudad.',
    },
  },
} as const;

export const navLinks = [
  { label: 'Menú Completo', href: '/menu' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Galería', href: '/galeria' },
  { label: 'Ubicación', href: '/#ubicacion' },
] as const;

export const aboutPage = {
  hero: {
    eyebrow: 'La Chula Tacos',
    title: 'Nacimos del fuego.',
    subtitle:
      'Una taquería street-gourmet en Navojoa donde la carne asada premium, el ambiente al aire libre y el trato cercano conviven en la misma brasa.',
    image: '/imgs/carne-al-carbon.jpg',
  },
  chapters: [
    {
      id: 'origen',
      number: '01',
      title: 'Por qué encendimos la parrilla',
      lead: 'Creemos que un taco puede ser tan memorable como un buen corte.',
      body: 'La Chula nació con una idea simple: respetar la carne, servir generoso y crear un rincón donde cada visita se sienta especial. No buscamos ser los más grandes — buscamos ser los que recuerdas cuando se antoja algo real, jugoso y hecho al momento.',
    },
    {
      id: 'horizonte',
      number: '02',
      title: 'Hacia dónde vamos',
      lead: 'Queremos ser el punto de encuentro nocturno de Navojoa.',
      body: 'Imaginamos un lugar que siempre huela a parrilla, donde familias, amigos y vecinos compartan mesa bajo el cielo abierto. Seguiremos elevando la experiencia: mejor música, mejor servicio, mejores cortes — sin perder el alma de barrio que nos hizo abrir las puertas.',
    },
  ],
  stats: [
    { value: '4.9★', label: 'Google Reviews' },
    { value: 'Navojoa', label: 'Sonora, MX' },
    { value: '100%', label: 'Terraza al aire libre' },
  ],
  pillars: [
    {
      icon: 'flame',
      title: 'Carne con respeto',
      description: 'Cortes premium, asados a los tres cuartos, servidos al gusto en tortilla recién hecha.',
    },
    {
      icon: 'generous',
      title: 'Mesa generosa',
      description: 'De un taco salen dos: porciones que honran el hambre y la confianza de quien nos visita.',
    },
    {
      icon: 'vibe',
      title: 'Ambiente vivo',
      description: 'Terraza, buena música, barra de salsas infinita y espacio para los pequeños de la casa.',
    },
    {
      icon: 'local',
      title: 'Sabor local',
      description: 'Coyota con nieve, cebada artesanal y recetas que celebran lo nuestro de Sonora.',
    },
  ],
  quote: {
    text: 'No vendemos tacos. Compartimos noches junto al fuego.',
    attribution: '— La Chula Tacos',
  },
} as const;

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'platillos' | 'parrilla' | 'ambiente' | 'postres';
  featured?: boolean;
};

export const galleryPage = {
  hero: {
    title: 'Momentos',
    titleHighlight: 'junto al fuego',
    subtitle:
      'Platillos, parrilla, terraza y noches en Navojoa. Así se vive La Chula cuando el humo sube y las mesas se llenan.',
  },
  filters: [
    { id: 'all', label: 'Todo' },
    { id: 'platillos', label: 'Platillos' },
    { id: 'parrilla', label: 'Parrilla' },
    { id: 'ambiente', label: 'Ambiente' },
    { id: 'postres', label: 'Postres' },
  ],
  items: [
    {
      id: 'asada-hero',
      src: '/imgs/carne-al-carbon.jpg',
      alt: 'Carne asada a la parrilla',
      caption: 'Cortes premium a los tres cuartos',
      category: 'parrilla',
      featured: true,
    },
    {
      id: 'barra-salsas',
      src: '/imgs/barra.jpg',
      alt: 'Barra de salsas y complementos',
      caption: 'Barra infinita de salsas',
      category: 'ambiente',
      featured: true,
    },
    {
      id: 'coyota',
      src: '/imgs/coyota.jpg',
      alt: 'Coyota con nieve',
      caption: 'El gran final de la casa',
      category: 'postres',
    },
    {
      id: 'tacos-mesa',
      src: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&q=80&auto=format&fit=crop',
      alt: 'Tacos servidos en mesa',
      caption: 'Tacos bien servidos, listos para armar',
      category: 'platillos',
    },
    {
      id: 'tacos-close',
      src: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80&auto=format&fit=crop',
      alt: 'Primer plano de tacos',
      caption: 'El Intocable y los clásicos',
      category: 'platillos',
    },
    {
      id: 'parrilla-humo',
      src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80&auto=format&fit=crop',
      alt: 'Carne en parrilla con humo',
      caption: 'El fuego nunca se apaga',
      category: 'parrilla',
    },
    {
      id: 'terraza-noche',
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80&auto=format&fit=crop',
      alt: 'Terraza al aire libre de noche',
      caption: 'Terraza bajo las estrellas',
      category: 'ambiente',
    },
    {
      id: 'bebidas',
      src: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=900&q=80&auto=format&fit=crop',
      alt: 'Bebidas artesanales',
      caption: 'Cebada y aguas naturales',
      category: 'ambiente',
    },
    {
      id: 'familia',
      src: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=900&q=80&auto=format&fit=crop',
      alt: 'Ambiente familiar en el restaurante',
      caption: 'Mesa para todos',
      category: 'ambiente',
    },
    {
      id: 'postre',
      src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=80&auto=format&fit=crop',
      alt: 'Postre artesanal',
      caption: 'Dulce cierre de la noche',
      category: 'postres',
    },
  ] satisfies GalleryItem[],
} as const;

export type MenuDish = {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuDish[];
};

export const fullMenu: MenuCategory[] = [
  {
    id: 'tacos',
    title: 'Tacos y Carnes',
    subtitle: 'Cortes premium asados a los tres cuartos, servidos al gusto.',
    items: [
      {
        id: 'taco-asada',
        name: 'Taco de Asada Premium',
        description: 'Carne suave y jugosa en tortilla recién hecha. El favorito de la casa.',
        price: '$45',
        tag: 'Más pedido',
        image: '/imgs/carne-al-carbon.jpg',
      },
      {
        id: 'taco-sirloin',
        name: 'Taco de Sirloin',
        description: 'Corte selecto, término medio recomendado, sabor intenso y mantequilloso.',
        price: '$55',
        image: '/imgs/carne-al-carbon.jpg',
      },
      {
        id: 'taco-minero',
        name: 'Taco Minero',
        description: 'Receta clásica de la región con el toque La Chula. Generoso y contundente.',
        price: '$40',
      },
      {
        id: 'orden-asada',
        name: 'Orden de Asada (3 tacos)',
        description: 'Tres tacos de asada premium con barra de salsas incluida.',
        price: '$120',
      },
    ],
  },
  {
    id: 'entradas',
    title: 'Entradas',
    subtitle: 'Para abrir el apetito antes del fuego principal.',
    items: [
      {
        id: 'requeson',
        name: 'Requesón con Chicharrón',
        description: 'Entrada de la casa con salsa especial. Crujiente, cremoso e inolvidable.',
        price: '$40',
        tag: 'Favorito',
      },
      {
        id: 'guacamole',
        name: 'Guacamole Real',
        description: 'Aguacate fresco machacado al momento, servido con totopos.',
        price: '$35',
      },
      {
        id: 'queso',
        name: 'Queso Asado',
        description: 'Queso fundido a la parrilla con tortillas calientes.',
        price: '$38',
      },
    ],
  },
  {
    id: 'clasicos',
    title: 'Clásicos y Antojitos',
    subtitle: 'Los sabores que nunca fallan en Navojoa.',
    items: [
      {
        id: 'papa-asada',
        name: 'Papa Asada',
        description: 'Bien servida, con mantequilla, crema y toppings a tu gusto.',
        price: '$35',
      },
      {
        id: 'gordita',
        name: 'Gordita',
        description: 'Doradita por fuera, suave por dentro. Elige tu guisado favorito.',
        price: '$32',
      },
      {
        id: 'orden-gorditas',
        name: 'Orden de Gorditas (3 pzas)',
        description: 'Tres gorditas recién hechas con salsa de la barra.',
        price: '$90',
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    subtitle: 'Refrescantes, naturales y artesanales.',
    items: [
      {
        id: 'agua-guayaba',
        name: 'Agua de Guayaba',
        description: 'Natural, preparada del día. Dulce y refrescante.',
        price: '$30',
      },
      {
        id: 'cebada',
        name: 'Cebada Artesanal',
        description: 'La famosa de la casa. Receta secreta, burbujeante y única.',
        price: '$35',
        tag: 'De la casa',
      },
      {
        id: 'refresco',
        name: 'Refresco',
        description: 'Variedad de sabores fríos.',
        price: '$25',
      },
      {
        id: 'cerveza',
        name: 'Cerveza',
        description: 'Selección fría para acompañar tus tacos.',
        price: '$45',
      },
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    subtitle: 'El cierre perfecto de la noche.',
    items: [
      {
        id: 'coyota',
        name: 'Coyota con Nieve',
        description: 'Maravilla local: dulce coyota sonorense con nieve artesanal.',
        price: '$35',
        tag: 'Imperdible',
        image: '/imgs/coyota.jpg',
      },
      {
        id: 'flan',
        name: 'Flan de la Casa',
        description: 'Cremoso, con caramelo casero.',
        price: '$30',
      },
    ],
  },
  {
    id: 'extras',
    title: 'Extras y Complementos',
    subtitle: 'Todo lo que necesitas para armar el taco perfecto.',
    items: [
      { id: 'tortillas', name: 'Orden de Tortillas', description: 'Tortillas recién hechas (6 pzas).', price: '$15' },
      { id: 'frijoles', name: 'Frijoles Charros', description: 'Porción generosa de la olla.', price: '$25' },
      { id: 'salsa-extra', name: 'Salsa Extra', description: 'Cualquier salsa de la barra infinita.', price: '$10' },
    ],
  },
];

export const menuItems = [
  {
    id: 'intocable',
    badge: 'El Más Pedido',
    badgeVariant: 'orange' as const,
    title: 'El Intocable',
    description:
      'Tacos de asada premium y Sirloin. Carne suave, jugosa, servida al gusto en tortilla recién hecha. El rey indiscutible de la casa.',
    price: 'Desde $45',
    featured: true,
    image:
      '/imgs/carne-al-carbon.jpg',
  },
  {
    id: 'sorpresa',
    badge: 'Favorito Inesperado',
    badgeVariant: 'green' as const,
    title: 'La Sorpresa',
    description:
      'Entrada de Requesón con Chicharrón y salsa de la casa. La combinación que nadie espera y todos repiten.',
    price: 'Desde $40',
    image:
      'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'clasicos',
    badge: 'Los de Siempre',
    badgeVariant: 'muted' as const,
    title: 'Los Clásicos',
    description:
      'Papa asada bien servida, Taco Minero y Gorditas doraditas. Los sabores que nunca fallan.',
    price: 'Desde $35',
    image:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'sed',
    badge: 'Refrescante',
    badgeVariant: 'green' as const,
    title: 'Para la Sed',
    description:
      'Agua de Guayaba natural y nuestra famosa Cebada artesanal. El maridaje perfecto para cualquier taco.',
    price: 'Desde $30',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&q=80&auto=format&fit=crop',
  },
  {
    id: 'final',
    badge: 'Imperdible',
    badgeVariant: 'orange' as const,
    title: 'El Gran Final',
    description:
      'Coyota con Nieve — la maravilla local que cierra la noche con broche de oro. Dulce, caliente, fría, perfecta.',
    price: 'Desde $35',
    wide: true,
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=80&auto=format&fit=crop',
  },
] as const;

export const experienceFeatures = [
  {
    icon: 'terrace',
    title: 'Terraza al Aire Libre',
    description:
      'Patio amplio bajo las estrellas. El humo de la parrilla, mesas cómodas y el cielo de Navojoa como techo.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: 'music',
    title: 'Música & Ambiente',
    description:
      'Playlist curada, luces cálidas y un ambiente impecable que convierte cada visita en ritual.',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: 'kids',
    title: 'Área de Juegos Kids',
    description:
      'Los pequeños se divierten mientras tú disfrutas. Familia completa, sin comprometer la experiencia gourmet.',
    image:
      'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&q=80&auto=format&fit=crop',
  },
] as const;

export const salsaBarImage = '/imgs/barra.jpg';

export const salsaTags = [
  'Guacamole Real',
  'Salsa Verde',
  'Salsa Roja',
  'Pico de Gallo',
  'Cebollitas Asadas',
  '+5 más',
] as const;

export const testimonials = [
  {
    quote:
      'Los mejores tacos de Navojoa, de un taco salen dos de lo bien servidos que están.',
    author: 'Miguel V.',
    role: 'Cliente frecuente',
    initials: 'MV',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80&auto=format&fit=crop',
  },
  {
    quote:
      'Excelente servicio, la carne riquísima y la coyota con nieve es una maravilla.',
    author: 'Cecilia P.',
    role: 'Cliente frecuente',
    initials: 'CP',
    image:
      '/imgs/coyota.jpg',
  },
  {
    quote:
      'La entrada de requesón con chicharrón fue una combinación que no me esperaba y me sorprendió para bien.',
    author: 'Cliente Satisfecho',
    role: 'Google Reviews',
    initials: 'CS',
    image:
      'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&q=80&auto=format&fit=crop',
  },
] as const;
