// Generado por vite.config.ts (src/lib/serviceWorker.ts). No editar.
const CACHE = 'acordes-1.355.0';
const ARCHIVOS = ["./","./assets/index-BalTat_o.js","./assets/AcordesPage-CKQm90FS.js","./assets/AfinadorPage-BQY1NPGy.js","./assets/AlbumModal-BHsnfX0X.js","./assets/Aprender-DikWwu_V.js","./assets/CirculoPage-B2jomabT.js","./assets/CursoPage-CMe0UyHh.js","./assets/DondeSuenaProgresion-DXWV_FMr.js","./assets/EscrituraPage-rqrCq-GP.js","./assets/EscucharPage-RjSd-ydS.js","./assets/ImportPanel-i8pdT1Cg.js","./assets/MelodiaPage-CqBV0tac.js","./assets/MetronomePage-s3G5F0OH.js","./assets/NewSongModal-BaRRjnXp.js","./assets/OidoPage-DfT6KmQH.js","./assets/ScalesPage-Bd5EqFbm.js","./assets/SettingsPage-CukO5ojx.js","./assets/SongEditor-Djg-EDwN.js","./assets/TallerPage-BS1GbmsI.js","./assets/api-DHJijs39.js","./assets/audio-DEYe-9zg.js","./assets/buscar-DZXXdwGb.js","./assets/cancionesPorPartes-B2LAYAAe.js","./assets/curso-B4vpoKS5.js","./assets/ejemplosDeCurso-BghYx8yV.js","./assets/guitar-CxhYRH74.js","./assets/jsx-runtime-Am8b9ysO.js","./assets/metronome-Bh2UXzLI.js","./assets/music-8sv5O84H.js","./assets/parse-COfpXcTG.js","./assets/progresiones-CIXnbAf0.js","./assets/useSonarAcordes-D5b_JC7w.js","./assets/yaLaTenes-bGQtC7db.js","./assets/index-DLACtm3C.css","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","./assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2"];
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
