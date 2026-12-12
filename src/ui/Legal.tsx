import { Banda } from './tienda';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const mail = 'briagopinturas@gmail.com';
const btn = 'rounded-full border border-black px-5 py-2 font-semibold';

export function Cookies() {
  const [ok, setOk] = useState(() => localStorage.getItem('cookies'));
  useEffect(() => {
    if (ok !== 'si' || document.getElementById('ga')) return;
    const s = Object.assign(document.createElement('script'), { id: 'ga', async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-XS3K9F1H26' });
    document.head.append(s);
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer = w.dataLayer || [];
    // gtag exige el objeto arguments, no un array.
    // eslint-disable-next-line prefer-rest-params
    const gtag: (...a: unknown[]) => void = function () { w.dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', 'G-XS3K9F1H26');
  }, [ok]);
  if (ok) return null;
  const elegir = (v: string) => { localStorage.setItem('cookies', v); setOk(v); };
  return (
    <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl border bg-white p-4 text-sm shadow-xl">
      <p className="mb-3">Usamos cookies de Google Analytics para medir las visitas, solo si las aceptás. <Link to="/privacidad" className="underline">Privacidad</Link></p>
      <div className="flex gap-2"><button className={btn} onClick={() => elegir('si')}>Aceptar</button><button className={btn} onClick={() => elegir('no')}>Rechazar</button></div>
    </div>
  );
}

export function Arrepentimiento() {
  return (
    <>
    <Banda titulo="Botón de arrepentimiento" />
    <div className="mx-auto max-w-2xl px-4 py-10">
      <p className="mb-6">Podés revocar tu compra dentro de los 10 días corridos desde que recibiste el producto o se celebró el contrato. No necesitás registrarte. Escribinos con tu nombre y número de pedido.</p>
      <a className={btn} href={`mailto:${mail}?subject=Arrepentimiento de compra&body=Nombre:%0APedido:%0A`}>Solicitar arrepentimiento</a>
    </div>
    </>
  );
}

export function Privacidad() {
  return (
    <>
    <Banda titulo="Política de privacidad" />
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-10">
      <p>Briago Pinturas (Estanislao López 737, Pilar) usa tu nombre, DNI/CUIT, contacto y dirección para procesar y entregar tu pedido. El pago lo gestiona Mercado Pago, los correos se envían con Resend y la cotización de envíos usa EnvíoPack. El mapa del inicio es de Google y puede usar sus propias cookies.</p>
      <p>Podés pedir acceso, rectificación o supresión de tus datos escribiendo a {mail} (Ley 25.326). La Agencia de Acceso a la Información Pública es el órgano de control y recibe reclamos.</p>
    </div>
    </>
  );
}
