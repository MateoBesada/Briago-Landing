import { Icono, IG, WA } from './redes';
import { ArrowRight, Car, Check, Lightbulb, Tag, UserCheck, Clock, CreditCard, MapPin, ShieldCheck, Store } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { catalogo, normalizar, type Item } from '@/lib/catalogo';
import { Tarjeta } from './tienda';

export function Carrusel({ titulo, sub, items, ver }: { titulo: string; sub: string; items: Item[]; ver: string }) {
  const pista = useRef<HTMLDivElement>(null);
  const mover = (d: number) => pista.current?.scrollBy({ left: d * pista.current.clientWidth, behavior: 'smooth' });
  const flecha = 'hidden rounded-full border border-neutral-300 bg-white p-2 text-black hover:border-black md:block';
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex-1"><h2 className="text-2xl font-extrabold uppercase tracking-tighter md:text-4xl">{titulo}</h2><p className="mt-1 text-gris">{sub}</p></div>
        <Link to={ver} className="text-sm font-semibold underline">Ver todo</Link>
        <button aria-label="Anterior" className={flecha} onClick={() => mover(-1)}><ChevronLeft size={18} /></button>
        <button aria-label="Siguiente" className={flecha} onClick={() => mover(1)}><ChevronRight size={18} /></button>
      </div>
      <div ref={pista} className="flex snap-x snap-mandatory gap-3 overflow-x-auto py-2 text-neutral-900">
        {items.slice(0, 24).map((i) => <div key={i.slug} className="w-[46%] shrink-0 snap-start md:w-[31%] lg:w-[23.5%]"><Tarjeta item={i} /></div>)}
        <div className="w-[46%] shrink-0 snap-start md:w-[31%] lg:w-[23.5%]">
          <Link to={ver} className="flex h-full min-h-72 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-black/20 bg-white p-6 text-center font-extrabold hover:border-black">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-black text-marca"><ArrowRight /></span>
            Ver más<span className="text-sm font-normal text-gris">en {titulo}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const logos = ['3M', 'ElGalgo', 'Kovax', 'Menzerna', 'Mirka', 'PPG', 'Rapifix', 'Roberlo', 'SATA', 'Sherwin', 'Sinteplast', 'Wurth', 'Montana'];
// El enlace de cada marca se resuelve una sola vez, no en cada render.
const enlaces = logos.map((l) => {
  const marca = catalogo.find((i) => normalizar(i.marca).replace(/ /g, '').includes(normalizar(l)))?.marca;
  return marca ? `/productos?marca=${encodeURIComponent(marca)}` : '/contacto';
});

export function Marcas() {
  return (
    <section aria-label="Marcas" className="border-b border-borde bg-white py-8">
      <div className="mx-auto max-w-7xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max items-center animate-[marquesina_45s_linear_infinite] hover:[animation-play-state:paused]">
          {[...logos, ...logos].map((l, n) => {
            const copia = n >= logos.length;
            return (
              <Link key={n} aria-hidden={copia} tabIndex={copia ? -1 : undefined} to={enlaces[n % logos.length]} className="mx-7 flex h-16 w-36 shrink-0 items-center justify-center">
                <img src={`/img/Marcas/web/${l}.webp`} alt={copia ? '' : l} decoding="async" className="max-h-14 max-w-32 object-contain grayscale transition hover:grayscale-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const tarjeta = 'rounded-3xl border border-gray-100 bg-gray-50 p-8';
const icono = 'mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-black text-marca';

export function Local() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 lg:grid-cols-3">
      <div className="space-y-6">
        <div className={tarjeta}><span className={icono}><MapPin /></span><h3 className="text-2xl font-bold">Ubicación</h3><p className="mt-2 text-gray-600">Estanislao López 737, Pilar</p></div>
        <div className={tarjeta}><span className={icono}><Clock /></span><h3 className="text-2xl font-bold">Horarios</h3><p className="mt-2 text-gray-600">Lunes a viernes: 8 a 13 y 14 a 18 h<br />Sábados: 8 a 13 h</p></div>
        <div className="space-y-5 rounded-3xl bg-black p-8 text-white">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4"><Icono red="whatsapp" className="h-10 w-10" /><span><span className="block text-2xl font-bold text-marca">WhatsApp</span>+54 9 11 2521-9626</span></a>
          <a href={IG} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4"><Icono red="instagram" className="h-10 w-10" /><span><span className="block text-2xl font-bold text-marca">Instagram</span>@briagopinturas</span></a>
        </div>
      </div>
      <iframe title="Mapa de Briago Pinturas" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.9164837972226!2d-58.91794322447203!3d-34.45426784962037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc9d01623f50b9%3A0x2a8291469c130fd9!2sBriago%20Pinturas%20S.A!5e0!3m2!1ses-419!2sar!4v1754507925453!5m2!1ses-419!2sar" loading="lazy" className="h-96 w-full rounded-3xl border border-gray-100 shadow-lg lg:col-span-2 lg:h-full" />
    </section>
  );
}

const FUENTE_URL = 'https://donsanchez.com.ar/pintureria/pintureria-briago-s-a/';
const puntos = [
  [UserCheck, 'Atención personalizada', 'El mismo trato para un proyecto grande o uno chico.'],
  [Lightbulb, 'Asesoramiento técnico', 'Te orientamos en tonos complejos, texturas y superficies.'],
  [Car, 'Automotor y restauración', 'Pinturas PPG y atención a talleres de chapistería y pintura.'],
  [Tag, 'Precios competitivos', 'Las reseñas destacan precios accesibles sin resignar calidad.'],
] as const;
const datos = [[ShieldCheck, 'Pinturerías Briago S.A.'], [CreditCard, 'Pago seguro con Mercado Pago'], [Store, 'Retiro en Pilar o envío']] as const;

export function Confianza() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gris">Lo que dicen de nosotros</p>
      <h2 className="mt-3 text-2xl font-extrabold uppercase tracking-tighter md:text-4xl">Una reputación construida en Pilar</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-gris">Síntesis de un informe publicado en <a href={FUENTE_URL} target="_blank" rel="noopener noreferrer" className="underline">Pintureria Briago S.A | Pintureria en Pilar, Provincia de Buenos Aires</a>.</p>
      <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 text-left [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {puntos.map(([Icono, t, d]) => (
          <li key={t} className="w-[78%] shrink-0 snap-start rounded-3xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl sm:w-auto">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-black text-marca"><Icono /></span>
            <h3 className="text-lg font-bold leading-tight">{t}</h3>
            <p className="mt-2 text-sm text-gris">{d}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {datos.map(([Icono, t]) => <li key={t} className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm"><Icono size={16} className="text-gris" />{t}</li>)}
      </ul>
    </section>
  );
}


const pasos = [['Contanos', 'Qué vas a pintar, auto, moto o casa, y qué color buscás.'], ['Lo preparamos', 'Hacemos tu color a medida.'], ['Lo recibís', 'Retirás en Pilar o coordinamos el envío.']];

export function ColoresMedida({ href }: { href: string }) {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-marca">Colores a medida</p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tighter md:text-5xl">El tono exacto para tu proyecto</h2>
          <p className="mt-4 max-w-lg text-lg text-white/70">Preparamos el color que necesitás para tu auto, tu moto o tu casa. Contanos qué vas a pintar y te asesoramos.</p>
          <ul className="mt-6 space-y-2">
            {['Automotor, restauración, hogar y obra', 'Asesoramiento técnico para tonos complejos', 'Consultá por WhatsApp o en el local'].map((t) => <li key={t} className="flex gap-2"><Check className="shrink-0 text-marca" size={20} />{t}</li>)}
          </ul>
          <div aria-hidden className="mt-8 flex gap-2">{[27, 60, 103, 150, 200, 258, 310].map((h) => <span key={h} className="h-6 w-6 rounded-full" style={{ background: `oklch(0.65 0.17 ${h})` }} />)}</div>
          <a href={href} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-xl bg-marca px-8 py-4 font-extrabold uppercase text-black hover:bg-white">Pedir mi color</a>
        </div>
        <ol className="space-y-4">
          {pasos.map(([t, d], n) => (
            <li key={t} className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="text-5xl font-extrabold text-marca">{n + 1}</span>
              <div><h3 className="text-xl font-bold">{t}</h3><p className="text-white/60">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
