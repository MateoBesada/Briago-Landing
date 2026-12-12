import { useState } from 'react';
import { Selectores } from './Selectores';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { buscarPorId, buscarPorSlug, catalogo, consulta, desde, pesos, rubros } from '@/lib/catalogo';
import { Banda, Foto, Grilla } from './tienda';

const caja = 'mx-auto max-w-7xl px-4 py-8';
const boton = 'inline-block rounded-full bg-black px-7 py-3 font-semibold text-white hover:bg-neutral-800';

export function Ficha() {
  const { slug = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const { agregar } = useCart();
  const [aviso, setAviso] = useState('');
  const item = buscarPorSlug(slug);
  if (!item) {
    const viejo = buscarPorId(slug); // enlaces antiguos /producto/:id
    return viejo ? <Navigate replace to={`/producto/${viejo.item.slug}?opcion=${viejo.op.id}`} /> : <Navigate replace to="/productos" />;
  }
  const op = item.opciones.find((o) => o.id === params.get('opcion')) ?? desde(item) ?? item.opciones[0];
  const rubro = rubros.find((r) => r.slug === item.rubro)!;
  const relacionados = catalogo.filter((i) => i.categoria === item.categoria && i.slug !== item.slug).slice(0, 4);
  return (
    <div className={caja}>
      <nav className="mb-6 text-sm text-neutral-500"><Link to="/">Inicio</Link> / <Link to={`/rubro/${rubro.slug}`}>{rubro.nombre}</Link> / {item.nombre}</nav>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square self-start rounded-3xl border border-neutral-200 bg-white"><div className="absolute inset-6"><Foto src={op.imagen} alt={op.nombre} ancho={1000} /></div></div>
        <div>
          <p className="text-neutral-500">{item.marca}</p>
          <h1 className="text-3xl font-extrabold">{op.nombre}</h1>
          <p className="my-4 text-4xl font-bold">{op.precio ? pesos(op.precio) : 'Precio a consultar'}</p>
          <Selectores item={item} op={op} elegir={(id) => { setAviso(''); setParams({ opcion: id }, { replace: true }); }} />
          {op.precio
            ? <button className={boton} onClick={() => { agregar(op.id); setAviso('Agregado al carrito'); }}>Agregar al carrito</button>
            : <a className={boton} href={consulta(op.nombre)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>}
          <p role="status" className="mt-3 text-sm">{aviso && <>{aviso}. <Link to="/carrito" className="underline">Ver carrito</Link></>}</p>
          {item.descripcion && <p className="mt-6 max-w-prose whitespace-pre-line text-neutral-700">{item.descripcion}</p>}
        </div>
      </div>
      {relacionados.length > 0 && <h2 className="mb-4 mt-12 text-2xl font-extrabold">También te puede servir</h2>}
      <Grilla items={relacionados} />
    </div>
  );
}

export function MiCarrito() {
  const { cart, poner } = useCart();
  const total = cart.reduce((s, x) => s + x.precio * x.cantidad, 0);
  if (!cart.length) return <div className={caja}><h1 className="mb-4 text-3xl font-extrabold">Tu carrito está vacío</h1><Link to="/productos" className={boton}>Ver productos</Link></div>;
  return (
    <>
    <Banda titulo="Carrito" />
    <div className={caja}>
      {cart.map((x) => (
        <div key={x.id} className="flex flex-wrap items-center gap-4 border-b py-4">
          <div className="relative h-16 w-16"><Foto src={x.imagen} alt="" ancho={160} /></div>
          <Link to={`/producto/${x.slug}?opcion=${x.id}`} className="min-w-40 flex-1 font-medium">{x.nombre}</Link>
          <input type="number" min={1} aria-label="Cantidad" value={x.cantidad} onChange={(e) => poner(x.id, Math.max(1, Math.floor(+e.target.value)))} className="w-20 rounded-md border px-2 py-1" />
          <strong>{pesos(x.precio * x.cantidad)}</strong>
          <button onClick={() => poner(x.id, 0)} className="text-sm underline">Quitar</button>
        </div>
      ))}
      <div className="mt-6 text-right"><p className="mb-3 text-2xl font-bold">Total: {pesos(total)}</p><Link to="/checkout" className={boton}>Continuar compra</Link></div>
    </div>
    </>
  );
}

export function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return <div className={caja}><h1 className="text-3xl font-extrabold">{titulo}</h1><p className="my-4">{texto}</p><Link to="/carrito" className={boton}>Volver al carrito</Link></div>;
}
