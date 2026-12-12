import type { Item, Opcion } from '@/lib/catalogo';

const orden = (a: string, b: string) => {
  const n = (t: string) => parseFloat(t.replace(/\./g, '').replace(',', '.')) / (/ (ml|g)$/.test(t) ? 1000 : 1);
  return n(a) - n(b) || a.localeCompare(b, 'es');
};

export function Selectores({ item, op, elegir }: { item: Item; op: Opcion; elegir: (id: string) => void }) {
  return item.claves.map((clave) => {
    const valores = [...new Set(item.opciones.map((o) => o.atributos[clave]))];
    if (clave !== 'Color') valores.sort(orden);
    return (
      <fieldset key={clave} className="mb-5">
        <legend className="mb-2 text-sm font-semibold">{clave}: <span className="font-normal text-neutral-600">{op.atributos[clave]}</span></legend>
        <div className="flex flex-wrap gap-2">
          {valores.map((v) => {
            // La opción con ese valor que conserva más de lo ya elegido.
            const coincide = (o: Opcion) => item.claves.filter((k) => o.atributos[k] === op.atributos[k]).length;
            const destino = item.opciones.filter((o) => o.atributos[clave] === v).sort((a, b) => coincide(b) - coincide(a))[0];
            const activo = op.atributos[clave] === v;
            const exacta = activo || coincide(destino) === item.claves.length - 1;
            const hex = clave === 'Color' ? destino.hex : undefined;
            return (
              <button key={v} type="button" title={v} aria-label={v} aria-pressed={activo} onClick={() => elegir(destino.id)}
                style={hex ? { background: hex } : undefined}
                className={hex
                  ? `h-9 w-9 rounded-full border border-black/20 ${activo ? 'ring-2 ring-black ring-offset-2' : ''}`
                  : `min-h-10 rounded-md border px-3 py-2 text-sm ${activo ? 'border-black bg-black text-white' : exacta ? 'border-neutral-300 bg-white hover:border-black' : 'border-dashed border-neutral-300 bg-white text-neutral-400'}`}>
                {hex ? null : v}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  });
}
