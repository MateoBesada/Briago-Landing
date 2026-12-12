import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { catalogo, desde, normalizar, rubros, type Item } from '@/lib/catalogo';
import { Banda, Grilla } from './tienda';

const facetas = [['rubro', 'Rubro'], ['categoria', 'Categoría'], ['marca', 'Marca']] as const;
const nombreDe = (v: string) => rubros.find((r) => r.slug === v)?.nombre ?? v;

export function Listado({ ofertas = false }) {
  const { rubro } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '', orden = params.get('orden') ?? '';

  // Solo se vuelve a filtrar cuando cambia el rubro, la búsqueda u "ofertas", no con cada clic en un filtro.
  const base = useMemo(() => {
    const palabras = normalizar(q).split(' ');
    return catalogo.filter((i) => (!rubro || i.rubro === rubro) && (!ofertas || i.opciones.some((o) => o.precio > 0 && o.lista > o.precio))
      && palabras.every((p) => i.busqueda.includes(p)));
  }, [rubro, ofertas, q]);
  const pasa = (i: Item, menos = '') => facetas.every(([k]) => k === menos || !params.has(k) || params.getAll(k).includes(i[k]));
  const lista = base.filter((i) => pasa(i));
  if (orden) lista.sort((a, b) => {
    const x = desde(a)?.precio, y = desde(b)?.precio;
    if (!x || !y) return x ? -1 : y ? 1 : 0; // "a consultar" siempre al final
    return orden === 'menor' ? x - y : y - x;
  });
  const paginas = Math.ceil(lista.length / 24);
  const pagina = Math.min(Math.max(1, Number(params.get('pagina')) || 1), paginas || 1);

  const cambiar = (clave: string, valores: string[]) => setParams((p) => {
    p.delete('pagina'); p.delete(clave);
    valores.filter(Boolean).forEach((v) => p.append(clave, v));
    return p;
  });
  const activos = facetas.flatMap(([k]) => params.getAll(k).map((v) => [k, v]));
  const quitar = (k: string, v: string) => cambiar(k, params.getAll(k).filter((x) => x !== v));
  const limpiar = () => setParams(q ? { q } : {});

  const panel = facetas.filter(([k]) => k !== 'rubro' || !rubro).map(([k, titulo]) => (
    <fieldset key={k} className="border-b border-neutral-200 py-3 last:border-0">
      <legend className="float-left mb-2 w-full text-sm font-bold">{titulo}</legend>
      <div className="clear-both max-h-56 overflow-y-auto">
        {[...new Set([...base.map((i) => i[k]), ...params.getAll(k)])].sort((a, b) => a.localeCompare(b, 'es')).map((v) => {
          const marcado = params.getAll(k).includes(v);
          const n = base.filter((i) => i[k] === v && pasa(i, k)).length;
          return (
            <label key={v} className={`flex cursor-pointer items-center gap-2 py-1.5 text-sm ${n || marcado ? '' : 'text-neutral-400'}`}>
              <input type="checkbox" className="h-4 w-4 accent-black" checked={marcado} disabled={!n && !marcado}
                onChange={() => marcado ? quitar(k, v) : cambiar(k, [...params.getAll(k), v])} />
              <span className="flex-1">{nombreDe(v)}</span><span className="text-xs text-neutral-400">{n}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  ));

  return (
    <>
      <Banda titulo={ofertas ? 'Ofertas' : rubro ? nombreDe(rubro) : q ? `Resultados para “${q}”` : 'Todos los productos'} />
      <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mt-5 flex flex-col gap-6 lg:grid lg:grid-cols-[16rem_1fr] lg:items-start">
        <aside className="sticky top-[var(--header)] z-30 max-h-[calc(100dvh-var(--header))] overflow-y-auto lg:top-[calc(var(--header)+1rem)] lg:max-h-[calc(100dvh-var(--header)-2rem)] rounded-3xl border border-neutral-200 bg-white px-4">
          <details className="lg:hidden"><summary className="cursor-pointer py-3 font-bold">Filtros{activos.length > 0 && ` (${activos.length})`}</summary>{panel}</details>
          <div className="hidden lg:block">{panel}</div>
        </aside>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-neutral-500">{lista.length} {lista.length === 1 ? 'producto' : 'productos'}</span>
            {activos.map(([k, v]) => <button key={k + v} onClick={() => quitar(k, v)} aria-label={`Quitar filtro ${nombreDe(v)}`} className="rounded-full bg-black px-3 py-1 text-white">{nombreDe(v)} ✕</button>)}
            {activos.length > 0 && <button onClick={limpiar} className="underline">Limpiar filtros</button>}
            <select aria-label="Ordenar" value={orden} onChange={(e) => cambiar('orden', [e.target.value])} className="ml-auto rounded-md border border-neutral-300 bg-white px-3 py-2">
              <option value="">Orden destacado</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option>
            </select>
          </div>
          {lista.length ? <Grilla items={lista.slice((pagina - 1) * 24, pagina * 24)} /> : <p>No hay productos con estos filtros. <Link to="/productos" className="underline">Ver todo el catálogo</Link></p>}
          {paginas > 1 && (
            <nav className="mt-8 flex flex-wrap justify-center gap-2">
              {Array.from({ length: paginas }, (_, n) => <button key={n} onClick={() => { setParams((p) => { p.set('pagina', String(n + 1)); return p; }); scrollTo(0, 0); }} className={`h-10 w-10 rounded-md border ${n + 1 === pagina ? 'bg-black text-white' : 'bg-white'}`}>{n + 1}</button>)}
            </nav>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
