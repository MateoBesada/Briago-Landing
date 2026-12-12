import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/ui/Pie';
import { Header } from '@/ui/tienda';
import { Ficha, MiCarrito, Aviso } from '@/ui/paginas';
import { BotonWhatsApp } from '@/ui/redes';
import { Cookies, Arrepentimiento, Privacidad } from '@/ui/Legal';
import { Inicio } from '@/ui/Inicio';
import { Listado } from '@/ui/Listado';

// Estas páginas se descargan solo cuando alguien entra: el inicio y el catálogo cargan menos código.
// (Checkout, Contacto, Nosotros y Compra exitosa son las que traen framer-motion.)
const Contacto = lazy(() => import('@/pages/ContactoUbicacion'));
const Checkout = lazy(() => import('@/pages/Checkout'));
const Terminos = lazy(() => import('@/pages/Terminos'));
const Nosotros = lazy(() => import('@/pages/AboutPage'));
const CompraExitosa = lazy(() => import('@/pages/CompraExitosa'));

const viejas: Record<string, string> = {
  'productos-pinturas': '/rubro/hogar-y-obra', 'productos-automotor': '/rubro/automotor', 'productos-industria': '/productos',
  'productos-abrasivos': '/rubro/abrasivos', 'productos-accesorios': '/rubro/accesorios', 'productos-pulidos': '/rubro/pulidos',
  buscar: '/productos', contactoubicacion: '/contacto', sobreBriago: '/nosotros', InfoBriagoPinturas: '/nosotros',
};

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-tinta" style={{ fontFamily: 'Archivo, system-ui, sans-serif' }}>
      <ScrollToTop />
      <Toaster />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[50vh]" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Listado />} />
          <Route path="/rubro/:rubro" element={<Listado />} />
          <Route path="/ofertas" element={<Listado ofertas />} />
          <Route path="/producto/:slug" element={<Ficha />} />
          <Route path="/carrito" element={<MiCarrito />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/compra-exitosa" element={<CompraExitosa />} />
          <Route path="/error-en-pago" element={<Aviso titulo="No se pudo procesar el pago" texto="Tu carrito sigue guardado. Podés intentarlo de nuevo." />} />
          <Route path="/pago-pendiente" element={<Aviso titulo="Tu pago está pendiente" texto="Mercado Pago todavía no lo confirmó. Revisá el estado antes de volver a pagar." />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/arrepentimiento" element={<Arrepentimiento />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/terminos" element={<Terminos />} />
          {Object.entries(viejas).map(([de, a]) => <Route key={de} path={de} element={<Navigate replace to={a} />} />)}
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
      <BotonWhatsApp />
      <Cookies />
    </div>
  );
}
