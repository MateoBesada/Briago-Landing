import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Search, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import logo from '@/img/LogoCopia.webp';
import { useCart } from '@/context/CartContext';
import { desde, pesos, rubros, type Item } from '@/lib/catalogo';

/** Cloudinary entrega la imagen al ancho pedido en vez del original (a veces de varios MB). */
const optimizar = (src: string, ancho: number) =>
  src.includes('res.cloudinary.com') && src.includes('/upload/f_auto,q_auto/')
    ? src.replace('/upload/f_auto,q_auto/', `/upload/f_auto,q_auto,w_${ancho},c_limit/`)
    : src;

export function Foto({ src, alt, ancho = 600 }: { src: string; alt: string; ancho?: number }) {
  const [rota, setRota] = useState('');
  // Absoluta: la imagen nunca puede estirar su caja, tenga la medida que tenga.
  return rota === src
    ? <span className="absolute inset-0 grid place-items-center text-xs text-neutral-400">Imagen no disponible</span>
    : <img src={optimizar(src, ancho)} alt={alt} loading="lazy" decoding="async" onError={() => setRota(src)} className="absolute inset-0 h-full w-full object-contain mix-blend-multiply" />;
}

export const franja = { background: 'linear-gradient(90deg,#e63946 0 20%,#f77f00 0 40%,#fff03b 0 60%,#2a9d8f 0 80%,#1d4ed8 0)' };

export function Header() {
  const ir = useNavigate();
  const { search } = useLocation();
  const unidades = useCart().cart.reduce((s, x) => s + x.cantidad, 0);
  const cabecera = useRef<HTMLElement>(null);
  // Los filtros se fijan justo debajo del encabezado, mida lo que mida.
  useEffect(() => {
    const el = cabecera.current;
    if (!el) return;
    const o = new ResizeObserver(() => document.documentElement.style.setProperty('--header', `${el.offsetHeight}px`));
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <>
      <p className="bg-marca py-1.5 text-center text-xs font-semibold text-tinta">Especialistas en automotor · Colores a medida</p>
    <header className="sticky top-0 z-40 shadow-md" ref={cabecera}>
      <div className="bg-tinta text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-3 py-1.5 md:gap-x-8 md:px-4">
          <Link to="/" className="row-span-2"><img src={logo} alt="Briago Pinturas" width={248} height={240} fetchPriority="high" className="h-[72px] w-auto md:h-28" /></Link>
          <div className="flex items-center gap-3 self-end">
          <form role="search" className="flex min-w-0 flex-1 rounded-full bg-white p-1 text-tinta ring-marca focus-within:ring-2"
            onSubmit={(e) => { e.preventDefault(); ir(`/productos?q=${encodeURIComponent(String(new FormData(e.currentTarget).get('q')))}`); }}>
            <input name="q" key={search} defaultValue={new URLSearchParams(search).get('q') ?? ''} aria-label="Buscar productos" placeholder="¿Qué vas a pintar?" className="min-w-0 flex-1 rounded-full px-4 py-1.5 outline-none" />
            <button aria-label="Buscar" className="rounded-full bg-marca px-3 text-tinta md:px-5"><Search size={18} /></button>
          </form>
          <Link to="/carrito" aria-label={`Carrito, ${unidades} productos`} className="relative ml-auto rounded-full bg-white/10 p-3 text-white">
            <ShoppingBag size={20} />
            {unidades > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-xs font-bold">{unidades}</span>}
          </Link>
          </div>
          <nav className="flex gap-1 self-start overflow-x-auto whitespace-nowrap text-sm font-semibold [scrollbar-width:none]">
        {[...rubros.map((r) => [`/rubro/${r.slug}`, r.nombre]), ['/ofertas', 'Ofertas'], ['/contacto', 'Contacto']].map(([to, texto]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `rounded-full px-3 py-1 ${isActive ? 'bg-marca text-tinta' : 'text-white/80 hover:bg-white/10'}`}>{texto}</NavLink>
        ))}
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}

export function Tarjeta({ item }: { item: Item }) {
  const { agregar } = useCart();
  const op = desde(item);
  const ver = op ?? item.opciones[0];
  const off = op && op.lista > op.precio ? Math.round((1 - op.precio / op.lista) * 100) : 0;
  const url = `/producto/${item.slug}`;
  const varias = item.opciones.length > 1;
  const accion = 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-tinta text-marca hover:bg-marca hover:text-tinta';
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-borde bg-white transition-shadow hover:shadow-lg">
      <Link to={url} className="relative block aspect-square bg-humo">
        <div className="absolute inset-5 motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-105"><Foto src={ver.imagen} alt={item.nombre} /></div>
        {off > 0 && <span className="absolute left-3 top-3 rounded bg-oferta px-2 py-0.5 text-xs font-semibold text-white">−{off}%</span>}
      </Link>
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-gris">{item.marca}</p>
        <Link to={url} className="mt-1 line-clamp-2 h-10 text-sm font-medium leading-5">{item.nombre}</Link>
        <div className="mt-2 flex h-4 items-center gap-1 text-xs text-gris">
          {item.opciones.filter((o) => o.hex).slice(0, 5).map((o) => <span key={o.id} className="h-3 w-3 rounded-full border border-black/15" style={{ background: o.hex }} />)}
          {varias && <span>{item.opciones.length} opciones</span>}
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="h-4 text-xs text-gris">{off > 0 ? <s>{pesos(op!.lista)}</s> : varias && op ? 'Desde' : ''}</p>
            <p className="truncate text-lg font-bold tabular-nums">{op ? pesos(op.precio) : 'Consultar'}</p>
          </div>
          {op && !varias
            ? <button aria-label={`Agregar ${item.nombre} al carrito`} className={accion} onClick={() => { agregar(op.id); toast.success('Agregado al carrito'); }}><Plus size={18} /></button>
            : <Link to={url} aria-label={`Ver ${item.nombre}`} className={accion}><ArrowRight size={18} /></Link>}
        </div>
      </div>
    </article>
  );
}

export const Banda = ({ titulo, texto }: { titulo: string; texto?: string }) => (
  <div className="relative overflow-hidden bg-marca px-4 py-12 text-center text-black md:py-16">
    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] opacity-10 [background-size:16px_16px]" />
    <div className="relative mx-auto max-w-7xl">
      <h1 className="break-words text-3xl font-extrabold uppercase tracking-tighter md:text-6xl">{titulo}</h1>
      {texto && <p className="mx-auto mt-3 max-w-2xl text-lg font-medium text-black/80 md:text-xl">{texto}</p>}
    </div>
  </div>
);

export const Grilla = ({ items }: { items: Item[] }) => (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{items.map((i) => <Tarjeta key={i.slug} item={i} />)}</div>
);
