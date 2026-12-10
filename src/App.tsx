import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import Contacto from '@/pages/ContactoUbicacion';
import Checkout from '@/pages/Checkout';
import Terminos from '@/pages/Terminos';
import Nosotros from '@/pages/AboutPage';
import CompraExitosa from '@/pages/CompraExitosa';
import { Header } from '@/ui/tienda';
import { Inicio, Listado, Ficha, MiCarrito, Aviso } from '@/ui/paginas';

const viejas: Record<string, string> = {
  'productos-pinturas': '/rubro/hogar-y-obra', 'productos-automotor': '/rubro/automotor', 'productos-industria': '/productos',
  'productos-abrasivos': '/rubro/abrasivos', 'productos-accesorios': '/rubro/accesorios', 'productos-pulidos': '/rubro/pulidos',
  buscar: '/productos', contactoubicacion: '/contacto', sobreBriago: '/nosotros', InfoBriagoPinturas: '/nosotros',
};

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
      <ScrollToTop />
      <Toaster />
      <Header />
      <main className="flex-1">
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
          <Route path="/terminos" element={<Terminos />} />
          {Object.entries(viejas).map(([de, a]) => <Route key={de} path={de} element={<Navigate replace to={a} />} />)}
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
