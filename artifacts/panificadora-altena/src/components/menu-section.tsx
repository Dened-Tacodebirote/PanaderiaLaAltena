import { useState } from 'react';
import { bakeryMenu, menuCategories, type MenuCategory } from '../data/content';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Pan dulce');
  const selectedProducts = bakeryMenu.filter((product) => product.category === activeCategory);

  return (
    <section id="menu" className="bg-[#eee5d7] px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-[10px] font-semibold text-[#a47b4e]">UNA MIRADA A NUESTRAS CATEGORÍAS</p>
          <h2 className="serif mt-3 text-4xl tracking-tight text-[#523c2d] md:text-[54px]">Nuestro menú</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#735e4c]">Un espacio para explorar las familias de productos. Los elementos a continuación son ejemplos ilustrativos editables, no productos confirmados por la panadería.</p>
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Categorías del menú">
          {menuCategories.map((category) => <button key={category} type="button" role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)} className={`menu-tab rounded-full border px-4 py-2.5 text-[11px] font-semibold sm:px-5 sm:text-xs ${activeCategory === category ? 'border-[#8b6038] bg-[#8b6038] text-[#fffaf2]' : 'border-[#d1c1aa] bg-[#f7f2e9] text-[#765c43] hover:border-[#a98054]'}`} data-testid={`button-category-${category.toLowerCase().replaceAll(' ', '-')}`}>{category}</button>)}
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-[11px] leading-5 text-[#8a735b]">Aviso: los nombres y descripciones de este catálogo son ejemplos genéricos para edición y no representan una oferta confirmada. Consulta directamente con la panadería.</p>
        {selectedProducts.length > 0 ? <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {selectedProducts.map((product) => <article key={product.id} className="menu-card overflow-hidden bg-[#faf7f0]" data-testid={`card-product-${product.id}`}>
            <div className="aspect-[1.45/1] overflow-hidden bg-[#ded0ba]">
              <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </div>
            <div className="px-5 py-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="serif text-xl text-[#563d2c]">{product.name}</h3>
                <span className="shrink-0 rounded-full bg-[#efe3cf] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-[#78583c]">Ejemplo</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#7a6653]">{product.description}</p>
            </div>
          </article>)}
        </div> : <div className="mx-auto mt-10 max-w-xl border border-dashed border-[#cdbb9e] bg-[#f7f2e9] px-6 py-10 text-center"><p className="serif text-xl text-[#624a35]">Estamos preparando esta sección</p><p className="mt-2 text-sm text-[#806b55]">Aún no hay ejemplos editables para esta categoría.</p></div>}
      </div>
    </section>
  );
}
