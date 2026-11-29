import { businessAddress, businessPhone, businessPhoneLink, mapsHref } from '../data/business';

export function SiteFooter() {
  return (
    <footer className="bg-[#382a22] px-6 py-7 text-[#d9cbb8]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <a href="#inicio" className="serif text-lg text-[#f3e7d5]" data-testid="link-footer-brand">La Alteña <span className="font-sans text-[9px] tracking-[.18em] text-[#c5a36e]">GOURMET</span></a>
        <nav className="flex gap-5 text-[11px]" aria-label="Navegación del pie de página">
          <a href="#inicio" className="hover:text-white" data-testid="link-footer-inicio">Inicio</a><a href="#menu" className="hover:text-white" data-testid="link-footer-menu">Menú</a><a href="#resenas" className="hover:text-white" data-testid="link-footer-resenas">Reseñas</a><a href="#visitanos" className="hover:text-white" data-testid="link-footer-contacto">Contacto</a>
        </nav>
        <div className="flex flex-col gap-1 text-[10px]">
          <a href={mapsHref} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="link-footer-address">{businessAddress}</a>
          <a href={businessPhoneLink} className="hover:text-white" data-testid="link-footer-phone">{businessPhone}</a>
        </div>
      </div>
    </footer>
  );
}
