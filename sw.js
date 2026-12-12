// Generado por vite.config.ts (src/lib/serviceWorker.ts). No editar.
const CACHE = 'acordes-1.336.0';
const ARCHIVOS = ["./","./assets/index-DjowpLwL.js","./assets/AcordesPage-Bos6z4GD.js","./assets/AfinadorPage-Pz5CP8Bm.js","./assets/AlbumModal-B81GulH7.js","./assets/Aprender-Ixkin3nO.js","./assets/CirculoPage-BN5G8blh.js","./assets/CursoPage-x9dgzLrP.js","./assets/EscrituraPage-BM3EK91G.js","./assets/ImportPanel-Dl-ryiJa.js","./assets/MelodiaPage-CHM4OBhq.js","./assets/MetronomePage-B9wdx_jV.js","./assets/NewSongModal-DvvctSw4.js","./assets/OidoPage-dotOjrIQ.js","./assets/ScalesPage-DK-z6tCf.js","./assets/SettingsPage-B8Kfe3iy.js","./assets/SongEditor-C5FTIYBf.js","./assets/TallerPage-Dr8uunQC.js","./assets/api-Dw86oioO.js","./assets/audio-Bk1btBKL.js","./assets/buscar-DALRujVt.js","./assets/cancionesPorPartes-Blcsb1s3.js","./assets/curso-CR2QwHLQ.js","./assets/ejemplosDeCurso-tgALuV19.js","./assets/guitar-CxhYRH74.js","./assets/jsx-runtime-Am8b9ysO.js","./assets/metronome-Do87B1Bf.js","./assets/music-CJRm7ghx.js","./assets/parse-DAG4ulmI.js","./assets/useSonarAcordes-7nwWdS8X.js","./assets/yaLaTenes-C9xrfSe8.js","./assets/index-BAD-PKUx.css","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2"];
const ESPERA_RED_MS = 3000;

// La portada es obligatoria: sin ella no hay nada que abrir sin señal. El resto se guarda cada
// archivo por su lado y tolerando fallas: con addAll, un solo archivo que no llegó (señal que se
// cae a mitad de la instalación) tiraba abajo la instalación entera y el teléfono se quedaba sin
// versión nueva. Una app guardada a medias abre igual: lo que falta se pide a la red.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(async (c) => {
        await c.add(new Request(ARCHIVOS[0], { cache: 'reload' }));
        await Promise.allSettled(ARCHIVOS.slice(1).map((a) => c.add(new Request(a, { cache: 'reload' }))));
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// La página, primero de la red, pero con tope de espera: una guardada vieja apunta a archivos que ya
// no existen y la app quedaba en blanco, y con la señal mala la red no contesta nunca. Y sin la caché HTTP:
// GitHub Pages la manda con max-age=600, y "Actualizar" recargaba la versión vieja durante diez
// minutos (se vio con la duplicación del iPhone). Pasado el tope o sin red, la guardada. El resto
// (archivos con el hash en el nombre) nunca cambia: primero lo guardado.
async function paginaPrimeroRed(pedido) {
  const ctrl = new AbortController();
  const corte = setTimeout(() => ctrl.abort(), ESPERA_RED_MS);
  try {
    return await fetch(pedido, { cache: 'no-store', signal: ctrl.signal });
  } catch (err) {
    const guardada = await caches.match('./');
    if (guardada) return guardada;
    throw err;
  } finally {
    clearTimeout(corte);
  }
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(paginaPrimeroRed(e.request));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreVary: true }).then((r) => r || fetch(e.request)));
});
