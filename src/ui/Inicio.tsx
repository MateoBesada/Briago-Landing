import { useMemo, useState } from 'react';
import { catalogo, consulta, desde, rubros } from '@/lib/catalogo';
import { Carrusel, ColoresMedida, Confianza, Local, Marcas } from './Secciones';
import { Banda } from './tienda';

const detalle: Record<string, string> = {
  'hogar-y-obra': 'Látex, esmaltes, impermeabilizantes y más', automotor: 'Primers, barnices, masillas y color',
  pulidos: 'Pastas, pads y ceras', abrasivos: 'Lijas y discos para cada trabajo', accesorios: '',
};

export function Inicio() {
  const [rubro, setRubro] = useState(rubros[0].slug);
  const actual = rubros.find((r) => r.slug === rubro)!;
  // Los productos con precio van primero; se calcula una vez por rubro.
  const items = useMemo(() => catalogo.filter((i) => i.rubro === rubro).sort((a, b) => Number(!desde(a)) - Number(!desde(b))), [rubro]);
  return (
    <>
      <Banda titulo="Briago Pinturas" texto="Automotor, hogar y obra e industria. Hacemos colores a medida." />
      <Marcas />
      <section className="bg-humo pb-6">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 px-4 pt-12">
          {rubros.map((r) => (
            <button key={r.slug} aria-pressed={r.slug === rubro} onClick={() => setRubro(r.slug)}
              className={`rounded-full px-6 py-3 font-bold transition ${r.slug === rubro ? 'bg-black text-marca shadow-lg' : 'bg-white shadow-sm hover:bg-gray-100'}`}>{r.nombre}</button>
          ))}
        </div>
        <Carrusel key={rubro} titulo={actual.nombre} sub={detalle[rubro] ?? ''} items={items} ver={`/rubro/${rubro}`} />
      </section>
      <ColoresMedida href={consulta('colores a medida')} />
      <Confianza />
      <Local />
    </>
  );
}
