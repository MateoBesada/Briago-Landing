import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { buscarPorId } from '@/lib/catalogo';

// Solo se guarda id y cantidad: el precio se lee siempre del catálogo actual.
type Linea = { id: string; cantidad: number };
const leer = (): Linea[] => {
  try { return JSON.parse(localStorage.getItem('carrito-v2') ?? '[]'); } catch { return []; }
};

function useCarrito() {
  const [lineas, setLineas] = useState<Linea[]>(leer);
  useEffect(() => localStorage.setItem('carrito-v2', JSON.stringify(lineas)), [lineas]);

  const cart = useMemo(() => lineas.flatMap(({ id, cantidad }) => {
    const r = buscarPorId(id);
    return r && r.op.precio > 0 ? [{ id, cantidad, nombre: r.op.nombre, precio: r.op.precio, imagen: r.op.imagen, slug: r.item.slug }] : [];
  }), [lineas]);
  const poner = useCallback((id: string, cantidad: number) =>
    setLineas((l) => cantidad < 1 ? l.filter((x) => x.id !== id)
      : l.some((x) => x.id === id) ? l.map((x) => (x.id === id ? { id, cantidad } : x)) : [...l, { id, cantidad }]), []);
  // Suma sobre el estado más reciente: dos clics seguidos ya no se pisan.
  const agregar = useCallback((id: string, n = 1) =>
    setLineas((l) => l.some((x) => x.id === id) ? l.map((x) => (x.id === id ? { id, cantidad: x.cantidad + n } : x)) : [...l, { id, cantidad: n }]), []);
  const vaciarCarrito = useCallback(() => setLineas([]), []);

  // Mismo objeto mientras no cambie el carrito: los componentes que lo usan no se redibujan de más.
  return useMemo(() => ({ cart, poner, agregar, vaciarCarrito }), [cart, poner, agregar, vaciarCarrito]);
}

const Ctx = createContext<ReturnType<typeof useCarrito> | null>(null);
export const CartProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useCarrito()}>{children}</Ctx.Provider>;
export const useCart = () => useContext(Ctx)!;
