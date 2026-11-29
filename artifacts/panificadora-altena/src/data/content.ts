import sweetBreadPhoto from '../../../../attached_assets/generated_images/altena-pan-dulce.jpg';
import savoryBreadPhoto from '../../../../attached_assets/generated_images/altena-pan-salado.jpg';

export const menuCategories = [
  'Pan dulce',
  'Pan tradicional',
  'Pan salado',
  'Pasteles y repostería',
  'Especialidades',
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export type MenuEntry = {
  id: string;
  name: string;
  category: MenuCategory;
  image: string;
  imageAlt: string;
  description: string;
};

// Catálogo de ejemplos genéricos editables. No implica disponibilidad ni oferta confirmada.
export const bakeryMenu: MenuEntry[] = [
  {
    id: 'sample-dulce',
    name: 'Ejemplo editable de pan dulce',
    category: 'Pan dulce',
    image: sweetBreadPhoto,
    imageAlt: 'Ejemplo visual de piezas de pan dulce sobre una mesa clara',
    description: 'Este texto es una muestra genérica y puede sustituirse por información confirmada por la panadería.',
  },
  {
    id: 'sample-tradicional',
    name: 'Ejemplo editable de pan tradicional',
    category: 'Pan tradicional',
    image: sweetBreadPhoto,
    imageAlt: 'Ejemplo visual de pan horneado artesanal',
    description: 'Descripción de ejemplo editable; consulta directamente sobre los productos disponibles.',
  },
  {
    id: 'sample-salado',
    name: 'Ejemplo editable de pan salado',
    category: 'Pan salado',
    image: savoryBreadPhoto,
    imageAlt: 'Ejemplo visual de pan salado rústico en una canasta',
    description: 'Descripción ilustrativa, no representa un producto confirmado por la panadería.',
  },
  {
    id: 'sample-reposteria',
    name: 'Ejemplo editable de repostería',
    category: 'Pasteles y repostería',
    image: sweetBreadPhoto,
    imageAlt: 'Ejemplo visual de repostería de panadería',
    description: 'Contenido de muestra que puede actualizarse o eliminarse cuando haya información real.',
  },
  {
    id: 'sample-especialidad',
    name: 'Ejemplo editable de especialidad',
    category: 'Especialidades',
    image: savoryBreadPhoto,
    imageAlt: 'Ejemplo visual de pan horneado en tonos dorados',
    description: 'Ejemplo genérico editable. Verifica directamente con el establecimiento qué ofrece.',
  },
];

export type CustomerReview = {
  customerName?: string;
  date?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Mantener vacío hasta contar con reseñas reales y autorización para publicarlas.
export const customerReviews: CustomerReview[] = [];
