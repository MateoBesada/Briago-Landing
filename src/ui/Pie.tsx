import { Link } from 'react-router-dom';
import { rubros } from '@/lib/catalogo';
import { Icono, IG, WA } from './redes';

const ayuda = [['/contacto', 'Contacto'], ['/terminos', 'Términos'], ['/privacidad', 'Privacidad']];

export default function Pie() {
  return (
    <footer className="bg-tinta text-sm text-white/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div><p className="text-lg font-bold text-white">Briago Pinturas</p><p className="mt-2">Automotor y colores a medida.<br />Estanislao López 737, Pilar<br />+54 9 11 2521-9626</p><div className="mt-4 flex gap-3">{([[IG, 'Instagram', 'instagram'], [WA, 'WhatsApp', 'whatsapp']] as const).map(([href, t, red]) => <a key={t} href={href} target="_blank" rel="noopener noreferrer" aria-label={t} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"><Icono red={red} className="h-5 w-5" /></a>)}</div></div>
        <nav className="flex flex-col gap-2"><p className="font-semibold text-white">Catálogo</p>{rubros.map((r) => <Link key={r.slug} to={`/rubro/${r.slug}`} className="hover:text-marca">{r.nombre}</Link>)}</nav>
        <nav className="flex flex-col gap-2"><p className="font-semibold text-white">Ayuda</p>{ayuda.map(([to, t]) => <Link key={to} to={to} className="hover:text-marca">{t}</Link>)}</nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:pr-20">
          <p className="text-xs">© {new Date().getFullYear()} Briago Pinturas. Todos los derechos reservados.</p>
          <Link to="/arrepentimiento" className="rounded-full bg-marca px-5 py-2 text-xs font-bold text-tinta hover:bg-white">Botón de arrepentimiento</Link>
        </div>
      </div>
    </footer>
  );
}
