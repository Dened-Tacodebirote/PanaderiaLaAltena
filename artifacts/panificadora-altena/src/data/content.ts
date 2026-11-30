import cuernito from '../../../../attached_assets/generated_images/Cuernito.jpg';
import galletas from '../../../../attached_assets/generated_images/galletas.jpg';
import gelatinaYogurt from '../../../../attached_assets/generated_images/gelatina_yogurt.jpg';
import ninoEnvuelto from '../../../../attached_assets/generated_images/nino_envuelto.jpg';
import panSalado from '../../../../attached_assets/generated_images/pan_salado.jpg';
import pinguino from '../../../../attached_assets/generated_images/pinguino.jpg';
import roscaDeReyes from '../../../../attached_assets/generated_images/roscadereyes.jpg';
import trenzas from '../../../../attached_assets/generated_images/trenzas.jpg';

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
    id: 'cuernito',
    name: 'Cuernitos rellenos de cajeta y chocolate',
    category: 'Pan dulce',
    image: cuernito,
    imageAlt: 'Cuernitos La Alteña',
    description: 'Ricos cuernitos rellenos completamente de cajeta y chocolate, con pan suave hecho de manera tradicional.',
  },
  {
    id: 'galletas',
    name: 'Galletas chocolate',
    category: 'Pan dulce',
    image: galletas,
    imageAlt: 'Galletas de chocolate',
    description: 'Exquisitas Galletas de 15cm de diámetro con chispas de chocolate.',
  },
  {
    id: 'gelatina_yogurt',
    name: 'Gelatina de Yogurt',
    category: 'Pasteles y repostería',
    image: gelatinaYogurt,
    imageAlt: 'Gelatina de Yogurt',
    description: 'Increíble Gelatina hecha con yogurt con frutas y chocolate.',
  },
  {
    id: 'nino_envuelto',
    name: 'Niño Envuelto',
    category: 'Pan tradicional',
    image: ninoEnvuelto,
    imageAlt: 'Niño envuelto',
    description: 'Esplendoroso rol envuelto con relleno a elección y glaseado.',
  },
  {
    id: 'pan_salado',
    name: 'Pan Salado',
    category: 'Pan salado',
    image: panSalado,
    imageAlt: 'pan salado',
    description: 'Delicioso pan artesanal salado, incluyendo desde bolillos hasta bisquets y panes para panini.',
  },
  {
    id: 'pinguino',
    name: 'Pingúinos',
    category: 'Pan dulce',
    image: pinguino,
    imageAlt: 'pinguino',
    description: 'Apetitosos Pingúinos de sabor chocolate con relleno y glaseado.',
  },
  {
    id: 'roscadereyes',
    name: 'Rosca de Reyes',
    category: 'Pan tradicional',
    image: roscaDeReyes,
    imageAlt: 'rosca de reyes',
    description: 'Sabrosa rosca de reyes con relleno de cajeta o chocolate para toda la familia.',
  },
  {
    id: 'trenzas',
    name: 'Trenzas',
    category: 'Especialidades',
    image: trenzas,
    imageAlt: 'trenzas',
    description: 'Ricas trenzas glaseadas con relleno de varios sabores frutales, especialidad de la alteña.',
  },
];

export type CustomerReview = {
  customerName?: string;
  date?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Mantener vacío hasta contar con reseñas reales y autorización para publicarlas.
export const customerReviews: CustomerReview[] = [
  {
    customerName: "Esme Lara",
    date: "07/2026",
    rating:5,
    text: "Delicioso el pan de aquí! Amé el pan relleno de queso crema y mermelada de zarzamora, volveré a Tepa para comprar más",
  },
  {
    customerName: "Jorge Anaya",
    date: "10/2026",
    rating:3,
    text: "El lugar esta lindo, en cuanto precio calidad me parece un poco sobrevalorada. precios de Guadalajara y aún falta mayor calidad y bastante presentación. el pan es rico nada espectacular. buena experiencia",
  },
  {
    customerName: "Rosalinda de Lara",
    date: "11/2026",
    rating:5,
    text: "Me encanta su panadería, tienen mucha variedad, es de buena calidad el pan, hay que ir temprano porque se les acaba. Lo único es que de repente cuesta trabajo encontrar estacionamiento.",
  },
  {
    customerName: "Ana Alcantar",
    date: "08/2026",
    rating:5,
    text: "Muy delicioso el pan que venden ahí. Y todo limpio y muy buen servicio. Nos encanta comprar pan cada vez que visitamos Tepatitlán.",
  },
];
