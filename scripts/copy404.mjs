// Copia index.html como 404.html para que las rutas de la SPA funcionen al recargar.
// Reemplaza el "copy" de Windows del script build: así anda igual en cualquier sistema.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
