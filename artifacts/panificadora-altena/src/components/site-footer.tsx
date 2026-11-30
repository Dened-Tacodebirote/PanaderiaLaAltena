import { businessAddress, businessPhone, businessPhoneLink, mapsHref } from '../data/business';

export function SiteFooter() {
  return (
    <footer className="bg-[#382a22] px-6 py-7 text-[#d9cbb8]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <p className="serif text-lg text-[#f3e7d5]" data-testid="link-footer-brand">Diego Eduardo González Gutiérrez</p>
        <nav className="flex gap-5 text-[11px]" aria-label="Navegación del pie de página">
          <a href="#inicio" className="hover:text-white" data-testid="link-footer-inicio">Inicio</a>
          <a href="#menu" className="hover:text-white" data-testid="link-footer-menu">Menú</a>
          <a href="#resenas" className="hover:text-white" data-testid="link-footer-resenas">Reseñas</a>
          <a href="#visitanos" className="hover:text-white" data-testid="link-footer-contacto">Contacto</a>
        </nav>
        <div className="flex flex-col gap-1 text-[10px]">
          <p className="hover:text-white" data-testid="link-footer-address">Zeus Emanuel Gutiérrez Cobian</p>
          <p className="hover:text-white" data-testid="link-footer-phone">Desarrollo de Aplicaciones Web en la Nube, 2026B</p>
          <img src="PanaderiaLaAltena\attached_assets\generated_images\Escudo_CUCEI.svg" alt="logo_cucei" width="10" height="10"></img>
        </div>
      </div>
    </footer>
  );
}
