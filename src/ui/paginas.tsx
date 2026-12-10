import { useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { buscarPorId, catalogo, consulta, desde, normalizar, pesos, rubros } from '@/lib/catalogo';
import { Foto, Grilla } from './tienda';

const caja = 'mx-auto max-w-7xl px-4 py-8';
const boton = 'inline-block rounded-md bg-black px-6 py-3 font-semibold text-white hover:bg-neutral-800';

export function Inicio() {
  const ofertas = catalogo.filter((i) => { const o = desde(i); return o && o.lista > o.precio; }).slice(0, 8);
  return (
    <div className={caja}>
      <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">Pintura para tu casa, tu auto y tu obra</h1>
      <p className="mt-3 text-neutral-600">Retirá en Estanislao López 737, Pilar, o pedí envío.</p>
      <div className="my-8 grid grid-cols-2 gap-2 md:grid-cols-5">
        {rubros.map((r) => <Link key={r.slug} to={`/rubro/${r.slug}`} className="flex h-28 items-end rounded-lg border-t-8 border-[#fff03b] bg-black p-4 font-bold text-white">{r.nombre}</Link>)}
      </div>
      <h2 className="mb-4 text-2xl font-bold">En oferta</h2>
      <Grilla items={ofertas} />
    </div>
  );
}

export function Listado({ ofertas = false }) {
  const { rubro } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '', marca = params.get('marca') ?? '', categoria = params.get('categoria') ?? '', orden = params.get('orden') ?? '';
  const pagina = Math.max(1, Number(params.get('pagina')) || 1);

  const base = catalogo.filter((i) => {
    const o = desde(i);
    const texto = normalizar(`${i.nombre} ${i.marca} ${i.categoria}`);
    return (!rubro || i.rubro === rubro) && (!ofertas || (o && o.lista > o.precio)) && normalizar(q).split(' ').every((p) => texto.includes(p));
  });
  const lista = base.filter((i) => (!marca || i.marca === marca) && (!categoria || i.categoria === categoria));
  if (orden) lista.sort((a, b) => ((desde(a)?.precio ?? Infinity) - (desde(b)?.precio ?? Infinity)) * (orden === 'menor' ? 1 : -1));
  const paginas = Math.ceil(lista.length / 24);

  const cambiar = (clave: string, valor: string) => setParams((p) => {
    if (clave !== 'pagina') p.delete('pagina');
    if (valor) p.set(clave, valor); else p.delete(clave);
    return p;
  });
  const filtro = (clave: string, valor: string, todos: string, opciones: string[][]) => (
    <select aria-label={todos} value={valor} onChange={(e) => cambiar(clave, e.target.value)} className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm">
      <option value="">{todos}</option>
      {opciones.map(([v, t = v]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
  const unicos = (k: 'marca' | 'categoria') => [...new Set(base.map((i) => i[k]))].sort().map((v) => [v]);

  return (
    <div className={caja}>
      <h1 className="text-3xl font-extrabold">{ofertas ? 'Ofertas' : rubros.find((r) => r.slug === rubro)?.nombre ?? (q ? `Resultados para “${q}”` : 'Todos los productos')}</h1>
      <div className="my-5 flex flex-wrap items-center gap-2">
        {filtro('categoria', categoria, 'Todas las categorías', unicos('categoria'))}
        {filtro('marca', marca, 'Todas las marcas', unicos('marca'))}
        {filtro('orden', orden, 'Orden destacado', [['menor', 'Menor precio'], ['mayor', 'Mayor precio']])}
        <span className="text-sm text-neutral-500">{lista.length} productos</span>
      </div>
      {lista.length ? <Grilla items={lista.slice((pagina - 1) * 24, pagina * 24)} /> : <p>No encontramos productos. <Link to="/productos" className="underline">Ver todo el catálogo</Link></p>}
      {paginas > 1 && (
        <nav className="mt-8 flex justify-center gap-2">
          {Array.from({ length: paginas }, (_, n) => <button key={n} onClick={() => { cambiar('pagina', String(n + 1)); scrollTo(0, 0); }} className={`h-10 w-10 rounded-md border ${n + 1 === pagina ? 'bg-black text-white' : 'bg-white'}`}>{n + 1}</button>)}
        </nav>
      )}
    </div>
  );
}

export function Ficha() {
  const { slug = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const { agregar } = useCart();
  const [aviso, setAviso] = useState('');
  const item = catalogo.find((i) => i.slug === slug);
  if (!item) {
    const viejo = buscarPorId(slug); // enlaces antiguos /producto/:id
    return viejo ? <Navigate replace to={`/producto/${viejo.item.slug}?opcion=${viejo.op.id}`} /> : <Navigate replace to="/productos" />;
  }
  const op = item.opciones.find((o) => o.id === params.get('opcion')) ?? desde(item) ?? item.opciones[0];
  const rubro = rubros.find((r) => r.slug === item.rubro)!;
  return (
    <div className={caja}>
      <nav className="mb-6 text-sm text-neutral-500"><Link to="/">Inicio</Link> / <Link to={`/rubro/${rubro.slug}`}>{rubro.nombre}</Link> / {item.nombre}</nav>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid aspect-square place-items-center rounded-lg border border-neutral-200 bg-white p-6"><Foto src={op.imagen} alt={op.nombre} /></div>
        <div>
          <p className="text-neutral-500">{item.marca}</p>
          <h1 className="text-3xl font-extrabold">{op.nombre}</h1>
          <p className="my-4 text-4xl font-bold">{op.precio ? pesos(op.precio) : 'Precio a consultar'}</p>
          {item.opciones.length > 1 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {item.opciones.map((o) => <button key={o.id} aria-pressed={o.id === op.id} onClick={() => { setAviso(''); setParams({ opcion: o.id }, { replace: true }); }} className={`rounded-md border px-3 py-2 text-sm ${o.id === op.id ? 'border-black bg-black text-white' : 'bg-white'}`}>{o.etiqueta}</button>)}
            </div>
          )}
          {op.precio
            ? <button className={boton} onClick={() => { agregar(op.id); setAviso('Agregado al carrito'); }}>Agregar al carrito</button>
            : <a className={boton} href={consulta(op.nombre)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>}
          <p role="status" className="mt-3 text-sm">{aviso && <>{aviso}. <Link to="/carrito" className="underline">Ver carrito</Link></>}</p>
          {item.descripcion && <p className="mt-6 max-w-prose whitespace-pre-line text-neutral-700">{item.descripcion}</p>}
        </div>
      </div>
    </div>
  );
}

export function MiCarrito() {
  const { cart, poner } = useCart();
  const total = cart.reduce((s, x) => s + x.precio * x.cantidad, 0);
  if (!cart.length) return <div className={caja}><h1 className="mb-4 text-3xl font-extrabold">Tu carrito está vacío</h1><Link to="/productos" className={boton}>Ver productos</Link></div>;
  return (
    <div className={caja}>
      <h1 className="mb-6 text-3xl font-extrabold">Carrito</h1>
      {cart.map((x) => (
        <div key={x.id} className="flex flex-wrap items-center gap-4 border-b py-4">
          <div className="grid h-16 w-16 place-items-center"><Foto src={x.imagen} alt="" /></div>
          <Link to={`/producto/${x.slug}?opcion=${x.id}`} className="min-w-40 flex-1 font-medium">{x.nombre}</Link>
          <input type="number" min={1} aria-label="Cantidad" value={x.cantidad} onChange={(e) => poner(x.id, Math.max(1, Math.floor(+e.target.value)))} className="w-20 rounded-md border px-2 py-1" />
          <strong>{pesos(x.precio * x.cantidad)}</strong>
          <button onClick={() => poner(x.id, 0)} className="text-sm underline">Quitar</button>
        </div>
      ))}
      <div className="mt-6 text-right"><p className="mb-3 text-2xl font-bold">Total: {pesos(total)}</p><Link to="/checkout" className={boton}>Continuar compra</Link></div>
    </div>
  );
}

export function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return <div className={caja}><h1 className="text-3xl font-extrabold">{titulo}</h1><p className="my-4">{texto}</p><Link to="/carrito" className={boton}>Volver al carrito</Link></div>;
}
