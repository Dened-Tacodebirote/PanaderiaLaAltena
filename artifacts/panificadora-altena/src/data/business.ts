export const businessAddress =
  'Calle Marcelino Champagnat 208, El Pipon, 47670 Tepatitlán de Morelos, Jalisco, México';
export const businessPhone = '378 781 0842';
export const businessPhoneLink = 'tel:+523787810842';
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`;

export const businessHours = [
  ['Lunes a sábado', '7:30 a. m.–9:30 p. m.'],
  ['Domingo', '8:00 a. m.–9:00 p. m.'],
] as const;
