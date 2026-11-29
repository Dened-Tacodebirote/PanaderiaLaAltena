import { ArrowDown, ArrowRight } from 'lucide-react';
import heroPhoto from '../../../../attached_assets/generated_images/altena-hero.jpg';

export function HeroSection() {
  return (
    <section id="inicio" className="hero-photo relative flex min-h-[580px] items-center bg-[#59402f] md:min-h-[660px]" style={{ backgroundImage: `url(${heroPhoto})` }} aria-label="Pan recién horneado en La Alteña">
      <div className="hero-shade absolute inset-0" />
      <div className="grain absolute inset-0 opacity-40" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
        <div className="fade-up max-w-[670px] text-[#fff8ec]">
          <p className="eyebrow mb-5 text-[10px] font-semibold text-[#e9c98f] sm:text-xs">PANADERÍA DE BARRIO · TEPATITLÁN, JALISCO</p>
          <h1 className="serif max-w-[640px] text-[clamp(3.2rem,8vw,6.6rem)] leading-[.98] tracking-[-.045em]">Panificadora<br /><span className="italic text-[#ead1a5]">La Alteña</span> Gourmet</h1>
          <p className="mt-6 max-w-[470px] text-[15px] leading-7 text-[#f5ead9] md:text-[17px]">Calidad y tradición en cada horneada. Un lugar cercano donde el aroma del pan siempre invita a volver.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#menu" className="button-warm inline-flex items-center gap-3 rounded-full bg-[#d3ad70] px-6 py-3.5 text-sm font-semibold text-[#49372c]" data-testid="link-hero-menu">Conoce nuestro menú <ArrowRight size={16} /></a>
            <a href="#visitanos" className="rounded-full border border-white/45 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10" data-testid="link-hero-visitanos">Cómo llegar</a>
          </div>
        </div>
      </div>
      <a href="#bienvenidos" className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[.2em] text-white/75 sm:flex" aria-label="Desplazarse hacia abajo"><ArrowDown size={15} /> Descubre La Alteña</a>
      <div className="absolute bottom-0 right-0 z-10 hidden bg-[#f5f0e7] px-8 py-4 text-[10px] font-semibold tracking-[.18em] text-[#78583c] md:block">TRADICIÓN QUE SE COMPARTE</div>
    </section>
  );
}
