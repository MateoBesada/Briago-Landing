import { productosPinturas } from '@/data/Pinturas';
import { productosAutomotor } from '@/data/Automotor';
import { productosAbrasivos } from '@/data/Abrasivos';
import { productosAccesorios } from '@/data/Accesorios';
import { productosPulidos } from '@/data/Pulidos';
import { productosIndustria } from '@/data/Industria';
import type { Producto } from '@/types/Producto';

export type Opcion = { id: string; nombre: string; etiqueta: string; precio: number; lista: number; imagen: string };
export type Item = { slug: string; nombre: string; marca: string; rubro: string; categoria: string; descripcion: string; opciones: Opcion[] };

const fuentes: Record<string, [string, Producto[]]> = {
  'hogar-y-obra': ['Hogar y obra', productosPinturas],
  automotor: ['Automotor', productosAutomotor],
  industria: ['Industria', productosIndustria],
  pulidos: ['Pulidos', productosPulidos],
  abrasivos: ['Abrasivos', productosAbrasivos],
  accesorios: ['Accesorios', productosAccesorios],
};
export const rubros = Object.entries(fuentes).filter(([, [, l]]) => l.length).map(([slug, [nombre]]) => ({ slug, nombre }));

export const pesos = (n: number) => n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
export const normalizar = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const aSlug = (t: string) => normalizar(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function opcion(p: Producto): Opcion {
  const lista = p.precioOriginal ?? p.precio ?? 0;
  const precio = Math.round(p.off ? lista * (1 - p.off / 100) : p.precio ?? lista);
  const etiqueta = p.color || p.ColorAerosol || (p.capacidad && `${p.capacidad} L`) || p.grano || p.especificaciones?.Grano || p.nombre;
  return { id: p.id, nombre: p.nombre, etiqueta, precio, lista: Math.round(lista), imagen: p.imagen };
}

const usados = new Set<string>();
export const catalogo: Item[] = Object.entries(fuentes).flatMap(([rubro, [, lista]]) =>
  lista.map((p) => {
    const soloVariantes = p.marca?.toLowerCase() === 'montana' && p.variantes?.length;
    const opciones = (soloVariantes ? p.variantes! : [p, ...(p.variantes ?? [])]).map(opcion);
    opciones.forEach((o) => { if (opciones.some((x) => x !== o && x.etiqueta === o.etiqueta)) o.etiqueta = o.nombre; });
    let slug = aSlug(p.nombre);
    if (usados.has(slug)) slug += `-${p.id}`;
    usados.add(slug);
    return { slug, nombre: p.nombre, marca: p.marca, rubro, categoria: p.categoria, descripcion: p.descripcion ?? '', opciones };
  }),
);

/** Precio más bajo con valor; 0 significa "a consultar". */
export const desde = (i: Item) => i.opciones.filter((o) => o.precio > 0).sort((a, b) => a.precio - b.precio)[0];
export const buscarPorId = (id: string) => {
  for (const item of catalogo) { const op = item.opciones.find((o) => o.id === id); if (op) return { item, op }; }
  return undefined;
};
export const consulta = (nombre: string) => `https://wa.me/5491125219626?text=${encodeURIComponent('Hola, quiero consultar por ' + nombre)}`;
