import sweetBreadPhoto from '../../../../attached_assets/generated_images/altena-pan-dulce.jpg';

export function WelcomeSection() {
  return (
    <section id="bienvenidos" className="grain bg-[#f5f0e7] px-6 py-20 md:py-28">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[.95fr_1fr] md:gap-20">
        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-sm">
            <img src={sweetBreadPhoto} alt="Variedad de pan dulce recién horneado sobre una mesa de lino" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-3 bg-[#e8d8bd] px-5 py-4 text-center sm:-right-6 sm:px-7">
            <span className="serif block text-3xl italic text-[#765432]">Desde siempre</span>
            <span className="mt-1 block text-[9px] font-semibold tracking-[.18em] text-[#896c4e]">EN NUESTRA MESA</span>
          </div>
        </div>
        <div className="pb-2 md:pl-2">
          <p className="eyebrow mb-4 text-[10px] font-semibold text-[#a47b4e]">UN SABOR QUE SE SIENTE CERCANO</p>
          <h2 className="serif max-w-lg text-4xl leading-[1.13] tracking-tight text-[#523c2d] md:text-[52px]">El gusto sencillo de lo bien hecho.</h2>
          <p className="mt-6 max-w-lg text-[15px] leading-7 text-[#735e4c]">En Panificadora La Alteña Gourmet creemos en el valor de los buenos momentos y en el pan que los acompaña. Somos una panadería de barrio en Tepatitlán, lista para recibirte con calidez.</p>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#735e4c]">Cada visita es una invitación a descubrir nuestro espacio y conocer lo que ofrecemos. Acércate; aquí siempre hay un lugar para compartir.</p>
          <a href="#visitanos" className="mt-8 inline-flex items-center gap-3 border-b border-[#b78a55] pb-2 text-[12px] font-semibold tracking-wide text-[#754f31] transition-colors hover:text-[#a47b4e]" data-testid="link-about-contact">Ven a conocernos <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
