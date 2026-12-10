import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { desde, pesos, rubros, type Item } from '@/lib/catalogo';

export function Foto({ src, alt }: { src: string; alt: string }) {
  const [rota, setRota] = useState('');
  return rota === src
    ? <span className="text-xs text-neutral-400">Imagen no disponible</span>
    : <img src={src} alt={alt} loading="lazy" onError={() => setRota(src)} className="h-full w-full object-contain" />;
}

export function Header() {
  const ir = useNavigate();
  const unidades = useCart().cart.reduce((s, x) => s + x.cantidad, 0);
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white">
      <div className="bg-[#fff03b]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">Briago Pinturas</Link>
          <form role="search" className="order-3 flex w-full rounded-md bg-white md:order-none md:w-auto md:flex-1"
            onSubmit={(e) => { e.preventDefault(); ir(`/productos?q=${encodeURIComponent(String(new FormData(e.currentTarget).get('q')))}`); }}>
            <input name="q" aria-label="Buscar productos" placeholder="Buscar productos o marcas" className="min-w-0 flex-1 rounded-md px-4 py-2.5" />
            <button aria-label="Buscar" className="px-4"><Search size={20} /></button>
          </form>
          <Link to="/carrito" className="ml-auto flex items-center gap-2 font-semibold"><ShoppingBag size={22} />Carrito ({unidades})</Link>
        </div>
      </div>
      <nav className="mx-auto flex max-w-7xl gap-6 overflow-x-auto whitespace-nowrap px-4 text-sm font-medium">
        {[...rubros.map((r) => [`/rubro/${r.slug}`, r.nombre]), ['/ofertas', 'Ofertas'], ['/contacto', 'Contacto']].map(([to, texto]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `border-b-2 py-3 ${isActive ? 'border-black' : 'border-transparent'}`}>{texto}</NavLink>
        ))}
      </nav>
    </header>
  );
}

export function Tarjeta({ item }: { item: Item }) {
  const op = desde(item);
  const ver = op ?? item.opciones[0];
  return (
    <Link to={`/producto/${item.slug}`} className="flex flex-col rounded-lg border border-neutral-200 bg-white p-3 hover:border-black">
      <div className="grid aspect-square place-items-center"><Foto src={ver.imagen} alt="" /></div>
      <p className="mt-3 text-xs text-neutral-500">{item.marca}</p>
      <h3 className="line-clamp-2 text-sm font-medium">{item.nombre}</h3>
      <div className="mt-auto pt-2">
        {op && op.lista > op.precio && <p className="text-xs text-neutral-400 line-through">{pesos(op.lista)}</p>}
        <p className="text-lg font-bold">{op ? pesos(op.precio) : 'Consultar precio'}</p>
        {item.opciones.length > 1 && <p className="text-xs text-neutral-500">{item.opciones.length} opciones</p>}
      </div>
    </Link>
  );
}

export const Grilla = ({ items }: { items: Item[] }) => (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{items.map((i) => <Tarjeta key={i.slug} item={i} />)}</div>
);
