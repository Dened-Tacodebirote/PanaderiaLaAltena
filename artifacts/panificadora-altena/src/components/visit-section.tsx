import { ArrowRight, Clock3, MapPin, Phone } from 'lucide-react';
import { businessAddress, businessHours, businessPhone, businessPhoneLink, mapsHref } from '../data/business';

export function VisitSection() {
  return (
    <section id="visitanos" className="bg-[#49372c] px-6 py-16 text-[#f8f0e3] md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-20">
        <div>
          <p className="eyebrow text-[10px] font-semibold text-[#d5b77f]">AQUÍ, EN TEPATITLÁN</p>
          <h2 className="serif mt-3 text-4xl leading-tight md:text-[50px]">Pasa por algo<br /><i>recién hecho.</i></h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#e1d3bf]">Nos encuentras en El Pipon. Será un gusto recibirte en Panificadora La Alteña Gourmet.</p>
          <a href={mapsHref} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#b99a6a] px-5 py-3 text-xs font-semibold text-[#f3e5cb] transition-colors hover:bg-white/10" data-testid="link-google-maps"><MapPin size={15} /> Abrir en Google Maps <ArrowRight size={14} /></a>
        </div>
        <div className="grid gap-8 border-t border-white/20 pt-7 sm:grid-cols-2 md:border-t-0 md:pt-3">
          <div>
            <h3 className="eyebrow flex items-center gap-2 text-[10px] font-semibold text-[#d5b77f]"><MapPin size={14} /> Dirección</h3>
            <a href={mapsHref} target="_blank" rel="noreferrer" className="mt-4 block max-w-[290px] text-sm leading-6 text-[#f3e8d6] underline decoration-white/25 underline-offset-4 hover:decoration-white/70" data-testid="link-address">{businessAddress}</a>
            <h3 className="eyebrow mt-8 flex items-center gap-2 text-[10px] font-semibold text-[#d5b77f]"><Phone size={14} /> Teléfono</h3>
            <a href={businessPhoneLink} className="mt-3 inline-block text-lg text-[#f3e8d6] hover:text-[#e3c58f]" data-testid="link-phone">{businessPhone}</a>
          </div>
          <div>
            <h3 className="eyebrow flex items-center gap-2 text-[10px] font-semibold text-[#d5b77f]"><Clock3 size={14} /> Horarios</h3>
            <dl className="mt-4 space-y-4">
              {businessHours.map(([day, time]) => <div key={day} className="border-b border-white/15 pb-3">
                <dt className="text-[11px] text-[#cfbea5]">{day}</dt><dd className="mt-1 text-sm font-medium text-[#f3e8d6]">{time}</dd>
              </div>)}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
