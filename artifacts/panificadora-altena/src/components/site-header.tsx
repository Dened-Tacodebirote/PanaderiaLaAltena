import { useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { businessPhone, businessPhoneLink } from '../data/business';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <div className="topline hidden sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[10px] font-medium">
          <span>HECHO CON CARIÑO EN TEPATITLÁN DE MORELOS</span>
          <a href={businessPhoneLink} className="transition-opacity hover:opacity-75" data-testid="link-top-phone">{businessPhone}</a>
        </div>
      </div>
      <header className="site-header sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8">
          <a href="#inicio" onClick={closeMenu} className="flex items-center gap-3" aria-label="Panificadora La Alteña Gourmet, ir al inicio" data-testid="link-brand-home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a15c] text-[#875a32]">
              <span className="serif text-xl leading-none">A</span>
            </span>
            <span className="leading-tight">
              <span className="serif block text-[16px] font-semibold tracking-tight text-[#563d2c] md:text-[18px]">La Alteña</span>
              <span className="block pt-0.5 text-[9px] font-semibold tracking-[.2em] text-[#9b7953]">GOURMET · PANIFICADORA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-10 text-[13px] font-medium text-[#634b38] md:flex" aria-label="Navegación principal">
            <a className="nav-link" href="#inicio" data-testid="link-nav-inicio">Inicio</a>
            <a className="nav-link" href="#menu" data-testid="link-nav-menu">Menú</a>
            <a className="nav-link" href="#resenas" data-testid="link-nav-resenas">Reseñas</a>
          </nav>
          <a href="#visitanos" className="button-warm hidden rounded-full bg-[#98683b] px-5 py-2.5 text-[12px] font-semibold text-[#fffaf2] md:inline-flex" data-testid="link-nav-visitanos">Visítanos</a>
          <button type="button" onClick={() => setMobileOpen((open) => !open)} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5b4331] hover:bg-[#eee5d7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a6b3e] md:hidden" aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen} data-testid="button-mobile-menu">
            {mobileOpen ? <X size={21} /> : <MenuIcon size={21} />}
          </button>
        </div>
        {mobileOpen && <nav className="border-t border-[#e9dfd1] bg-[#faf7f0] px-5 py-3 md:hidden" aria-label="Navegación móvil">
          <a onClick={closeMenu} href="#inicio" className="block py-3 text-sm text-[#563d2c]" data-testid="link-mobile-inicio">Inicio</a>
          <a onClick={closeMenu} href="#menu" className="block border-t border-[#eee5d8] py-3 text-sm text-[#563d2c]" data-testid="link-mobile-menu">Menú</a>
          <a onClick={closeMenu} href="#resenas" className="block border-t border-[#eee5d8] py-3 text-sm text-[#563d2c]" data-testid="link-mobile-resenas">Reseñas</a>
        </nav>}
      </header>
    </>
  );
}
