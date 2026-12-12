import { productosPinturas } from '@/data/Pinturas';
import { productosAutomotor } from '@/data/Automotor';
import { productosAbrasivos } from '@/data/Abrasivos';
import { productosAccesorios } from '@/data/Accesorios';
import { productosPulidos } from '@/data/Pulidos';
import { productosIndustria } from '@/data/Industria';
import type { Producto } from '@/types/Producto';

export type Opcion = { id: string; nombre: string; etiqueta: string; precio: number; lista: number; imagen: string; atributos: Record<string, string>; hex?: string };
export type Item = { slug: string; nombre: string; marca: string; rubro: string; categoria: string; descripcion: string; opciones: Opcion[]; claves: string[]; busqueda: string };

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

const capital = (t: string) => t.trim().charAt(0).toUpperCase() + t.trim().slice(1);
const medida = (v: string, unidad: 'L' | 'kg') => {
  const n = Number(v.replace(',', '.'));
  return n < 1 ? `${Math.round(n * 1000)} ${unidad === 'L' ? 'ml' : 'g'}` : `${n.toLocaleString('es-AR')} ${unidad}`;
};

function opcion(p: Producto): Opcion {
  let lista = p.precioOriginal ?? p.precio ?? 0;
  if (lista < 100) lista = 0; // precios de relleno ($1, $2): se muestran "a consultar"
  const precio = lista ? Math.round(p.off ? lista * (1 - p.off / 100) : p.precio ?? lista) : 0;
  const color = p.color || p.ColorAerosol;
  const atributos: Record<string, string> = {};
  if (color) atributos.Color = capital(color);
  if (p.acabado) atributos.Acabado = capital(p.acabado);
  if (p.capacidad) atributos.Capacidad = medida(p.capacidad, 'L');
  if (p.kilos) atributos.Peso = medida(p.kilos, 'kg');
  if (p.grano) atributos.Grano = p.grano.replace(/^P/i, '');
  return { id: p.id, nombre: p.nombre, etiqueta: p.nombre, precio, lista: Math.round(lista), imagen: p.imagen, atributos, hex: p.colorHex };
}

// Correcciones de datos que ensuciaban los filtros.
const categorias: Record<string, string> = { Masilla: 'Masillas', impregnantes: 'Impregnantes', 'Latex Interior': 'Látex Interior' };
function categoriaDe(p: Producto) {
  if (p.categoria) return categorias[p.categoria] ?? p.categoria;
  if (/masilla/i.test(p.nombre)) return 'Masillas';
  if (/lija/i.test(p.nombre)) return 'Lijas';
  if (/menzerna/i.test(p.nombre)) return 'Pastas para Pulir';
  return 'Otros';
}
const marcaDe = (p: Producto) => (/mirka/i.test(p.nombre) ? 'Mirka' : /gekate[xk]/i.test(p.nombre) ? 'Gekatex' : p.marca);

/** Atributos que realmente cambian entre opciones; si no alcanzan para distinguirlas, se usa el nombre. */
function clavesDe(opciones: Opcion[]) {
  if (opciones.length < 2) return [];
  const claves = ['Color', 'Acabado', 'Capacidad', 'Peso', 'Grano'].filter((k) => new Set(opciones.map((o) => o.atributos[k]).filter(Boolean)).size > 1);
  const unicas = new Set(opciones.map((o) => claves.map((k) => o.atributos[k]).join('|')));
  if (claves.length && unicas.size === opciones.length && opciones.every((o) => claves.every((k) => o.atributos[k]))) return claves;
  opciones.forEach((o) => { o.atributos['Presentación'] = o.nombre; });
  return ['Presentación'];
}

const usados = new Set<string>();
export const catalogo: Item[] = Object.entries(fuentes).flatMap(([rubro, [, lista]]) =>
  lista.map((p) => {
    // Un padre sin ningún atributo propio es solo el título del grupo, no una opción comprable.
    const esGrupo = p.variantes?.length && !(p.color || p.ColorAerosol || p.capacidad || p.kilos || p.grano);
    const opciones = (esGrupo ? p.variantes! : [p, ...(p.variantes ?? [])]).map(opcion);
    let slug = aSlug(p.nombre);
    if (usados.has(slug)) slug += `-${p.id}`;
    usados.add(slug);
    const marca = marcaDe(p), categoria = categoriaDe(p);
    // Texto ya normalizado: la búsqueda no lo recalcula por cada tecla.
    const busqueda = normalizar(`${p.nombre} ${marca} ${categoria} ${opciones.map((o) => o.nombre).join(' ')}`);
    return { slug, nombre: p.nombre, marca, rubro, categoria, descripcion: p.descripcion ?? '', opciones, claves: clavesDe(opciones), busqueda };
  }),
);

// Índices: buscar por id o por slug pasa de recorrer todo el catálogo a una consulta directa.
const porSlug = new Map(catalogo.map((i) => [i.slug, i]));
const porId = new Map<string, { item: Item; op: Opcion }>();
// Si un id se repitiera, gana el primero (igual que antes con la búsqueda lineal).
for (const item of catalogo) for (const op of item.opciones) if (!porId.has(op.id)) porId.set(op.id, { item, op });
export const buscarPorSlug = (slug: string) => porSlug.get(slug);

/** Precio más bajo con valor; 0 significa "a consultar". */
export const desde = (i: Item) => i.opciones.filter((o) => o.precio > 0).sort((a, b) => a.precio - b.precio)[0];
export const buscarPorId = (id: string) => porId.get(id);
export const consulta = (nombre: string) => `https://wa.me/5491125219626?text=${encodeURIComponent('Hola, quiero consultar por ' + nombre)}`;
