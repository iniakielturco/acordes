// Generado por vite.config.ts (src/lib/serviceWorker.ts). No editar.
const CACHE = 'acordes-1.321.0';
const ARCHIVOS = ["./","./assets/index-DdJD54-6.js","./assets/AcordesPage-C7N45ETP.js","./assets/AfinadorPage-DjR_EPEj.js","./assets/AlbumModal-DbzB18la.js","./assets/Aprender-Ixkin3nO.js","./assets/CirculoPage-CS3FpvqB.js","./assets/CursoPage-kVZL6NR1.js","./assets/EscrituraPage-b3bMaY36.js","./assets/ImportPanel-L0NjSDji.js","./assets/MelodiaPage-TEVOpSY9.js","./assets/MetronomePage-CiOqtcbf.js","./assets/NewSongModal-C-maqOTt.js","./assets/OidoPage-DOSS7Of-.js","./assets/ScalesPage-QMYm3blS.js","./assets/SettingsPage-1jXjwObH.js","./assets/SongEditor-DjefiRs-.js","./assets/TallerPage-D6D82-AS.js","./assets/api-Dw86oioO.js","./assets/audio-BbazzTko.js","./assets/buscar-DALRujVt.js","./assets/curso-Bit_08Pn.js","./assets/ejemplosDeCurso-D1P8hVJ_.js","./assets/guitar-CxhYRH74.js","./assets/jsx-runtime-Am8b9ysO.js","./assets/metronome-Do87B1Bf.js","./assets/music-CVwkyj3q.js","./assets/parse-CVS3xyA6.js","./assets/useSonarAcordes-D7LBKSu-.js","./assets/yaLaTenes-C9xrfSe8.js","./assets/index-BF8awv0G.css","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2"];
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
