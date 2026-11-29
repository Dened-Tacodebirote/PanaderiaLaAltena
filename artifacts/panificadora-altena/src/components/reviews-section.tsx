import { customerReviews } from '../data/content';

export function ReviewsSection() {
  return (
    <section id="resenas" className="bg-[#f8f5ee] px-6 py-20 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="eyebrow text-[10px] font-semibold text-[#a47b4e]">VOCES DE NUESTRA COMUNIDAD</p>
          <h2 className="serif mt-3 text-4xl tracking-tight text-[#523c2d] md:text-[50px]">Reseñas</h2>
        </div>
        {customerReviews.length === 0 ? <div className="mx-auto mt-9 max-w-3xl border-y border-[#ded3c3] px-5 py-10 text-center">
          <span className="serif text-5xl text-[#c5a36e]" aria-hidden="true">“</span>
          <p className="serif mt-1 text-2xl text-[#604832]">Tu experiencia también tiene un lugar aquí.</p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#806b55]">Las reseñas reales de nuestros clientes aparecerán aquí cuando estén disponibles. Por ahora, esta sección permanece abierta para futuras opiniones auténticas.</p>
        </div> : <div className="mx-auto mt-9 grid max-w-5xl gap-4 sm:grid-cols-2">
          {customerReviews.map((review, index) => <article key={`${review.customerName ?? 'cliente'}-${index}`} className="border border-[#ded3c3] bg-[#fbf8f2] p-6">
            <p className="text-sm tracking-[.16em] text-[#9a713f]" aria-label={`Calificación: ${review.rating} de 5 estrellas`}>{'★'.repeat(review.rating)}<span className="text-[#d8ccb9]">{'★'.repeat(5 - review.rating)}</span></p>
            <p className="serif mt-3 text-lg leading-7 text-[#604832]">“{review.text}”</p>
            <p className="mt-4 text-xs text-[#806b55]">{review.customerName ?? 'Cliente'}{review.date ? ` · ${review.date}` : ''}</p>
          </article>)}
        </div>}
      </div>
    </section>
  );
}
