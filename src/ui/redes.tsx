import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';

// Si tus archivos se llaman distinto, cambiá solo estas dos rutas.
const ARCHIVOS = { instagram: '/img/redes/instagram.png', whatsapp: '/img/redes/whatsapp.png' };
export const WA = 'https://wa.me/5491125219626';
export const IG = 'https://www.instagram.com/briagopinturas';

export function Icono({ red, className = 'h-6 w-6' }: { red: keyof typeof ARCHIVOS; className?: string }) {
  const [roto, setRoto] = useState(false);
  if (roto) { const Alterno = red === 'instagram' ? Instagram : MessageCircle; return <Alterno className={className} />; }
  return <img src={ARCHIVOS[red]} alt="" className={`${className} object-contain`} onError={() => setRoto(true)} />;
}

export function BotonWhatsApp() {
  if (useLocation().pathname === '/checkout') return null;
  return (
    <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-white shadow-xl ring-1 ring-black/10 transition hover:scale-105">
      <Icono red="whatsapp" className="h-8 w-8" />
    </a>
  );
}
