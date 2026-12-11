// Generado por vite.config.ts (src/lib/serviceWorker.ts). No editar.
const CACHE = 'acordes-1.325.0';
const ARCHIVOS = ["./","./assets/index-D0SXe4cH.js","./assets/AcordesPage-DlTcI8WR.js","./assets/AfinadorPage-PvNyA2vV.js","./assets/AlbumModal-DqvUBX3b.js","./assets/Aprender-Ixkin3nO.js","./assets/CirculoPage-CzGiTotV.js","./assets/CursoPage-c2L3CK0L.js","./assets/EscrituraPage-CmJHbEQI.js","./assets/ImportPanel-Df9Fktv8.js","./assets/MelodiaPage-DjBgsI3c.js","./assets/MetronomePage-CPRN0pmA.js","./assets/NewSongModal-CERZ5K9R.js","./assets/OidoPage-pq7xxxDO.js","./assets/ScalesPage-Ds69-lMp.js","./assets/SettingsPage-ul_cXiqg.js","./assets/SongEditor-DgGh8BPt.js","./assets/TallerPage-CdBP7PQt.js","./assets/api-Dw86oioO.js","./assets/audio-BbazzTko.js","./assets/buscar-DALRujVt.js","./assets/curso-CtAV9yK-.js","./assets/ejemplosDeCurso-DEfOpg8u.js","./assets/guitar-CxhYRH74.js","./assets/jsx-runtime-Am8b9ysO.js","./assets/metronome-Do87B1Bf.js","./assets/music-B8d1U7Y9.js","./assets/parse-n-6y_XdR.js","./assets/progresiones-CsGTjc3u.js","./assets/useSonarAcordes-Bmt801c9.js","./assets/yaLaTenes-C9xrfSe8.js","./assets/index-DBu_DmjF.css","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2"];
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
