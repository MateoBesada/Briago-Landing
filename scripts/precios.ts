// Regenerar al cambiar precios: npx esbuild scripts/precios.ts --bundle --platform=node --tsconfig=tsconfig.app.json | node
import { writeFileSync } from 'node:fs';
import { catalogo } from '../src/lib/catalogo';
const precios: Record<string, { title: string; price: number }> = {};
for (const o of catalogo.flatMap((i) => i.opciones)) {
  if (precios[o.id]) console.warn('ID repetido:', o.id, o.nombre);
  if (o.precio > 0) precios[o.id] = { title: o.nombre, price: o.precio };
}
writeFileSync('checkout-server/precios.json', JSON.stringify(precios));
 