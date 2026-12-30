const CACHE = 'kagekiri-v93';
const ASSET_CACHE = 'kagekiri-assets-v2';
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
const ASSETS = [ "./assets/img-01438874d1c4.webp", "./assets/img-0256278dce24.webp", "./assets/img-025f21414438.webp", "./assets/img-09551ed0d0fe.jpg", "./assets/img-09cf312608ec.jpg", "./assets/img-0a214bc183d1.webp", "./assets/img-0c5b37e3706f.png", "./assets/img-0f805e57d259.png", "./assets/img-103bd7539412.png", "./assets/img-11a46b80d0f7.png", "./assets/img-127747e8474b.webp", "./assets/img-12ccca86096e.webp", "./assets/img-158f5c4dd18c.webp", "./assets/img-1852119b4b7b.webp", "./assets/img-19dc3e1b931e.webp", "./assets/img-204a856d8328.png", "./assets/img-216297e62c29.png", "./assets/img-216329dd7b60.webp", "./assets/img-2163c41e145e.webp", "./assets/img-21f9174b1705.png", "./assets/img-241ad60b6a72.webp", "./assets/img-249cc186df07.jpg", "./assets/img-2584b49a6b00.webp", "./assets/img-25e78e71c11a.webp", "./assets/img-264f45e32984.webp", "./assets/img-2cb16cd6b0b7.webp", "./assets/img-2de7af080702.webp", "./assets/img-2e7696e12a2a.png", "./assets/img-2f53a9d1e8fe.png", "./assets/img-30586b141727.jpg", "./assets/img-31845be599b8.png", "./assets/img-331d836643d8.png", "./assets/img-3394be4b38cc.webp", "./assets/img-3436e2bb4693.png", "./assets/img-34d1145a6bb1.webp", "./assets/img-355d6f4b83d0.webp", "./assets/img-35d6f6d30b94.webp", "./assets/img-35fe49e14982.png", "./assets/img-360e8d5bdfa0.webp", "./assets/img-36c14addf590.webp", "./assets/img-37bd4bad4f04.webp", "./assets/img-382f8ccfd59c.png", "./assets/img-394905d05f4a.webp", "./assets/img-397011ebc85b.webp", "./assets/img-3b0dc47e4531.webp", "./assets/img-3c5a4d52775d.webp", "./assets/img-3c76cb3fccdc.webp", "./assets/img-3c98bd3d6525.webp", "./assets/img-3d22dc550ab6.webp", "./assets/img-40fff0d9252e.webp", "./assets/img-412d68f3d868.webp", "./assets/img-427308e48a7e.jpg", "./assets/img-43f96956cc15.png", "./assets/img-44c9d6a82846.png", "./assets/img-46c1eb6bc242.webp", "./assets/img-477ea2e5a653.png", "./assets/img-47c605935f1e.webp", "./assets/img-4865b0c43011.webp", "./assets/img-497487633954.webp", "./assets/img-4ec2b1f9fa5c.png", "./assets/img-5062b62b2223.webp", "./assets/img-515a8e350331.png", "./assets/img-526d40d2a70f.png", "./assets/img-588880eaad7a.png", "./assets/img-591cd28ddd47.png", "./assets/img-5eb9386820ae.jpg", "./assets/img-5fddc1467aa7.webp", "./assets/img-617bcdcb1286.webp", "./assets/img-69e2795bb6d9.webp", "./assets/img-6a3ecada7e84.webp", "./assets/img-6a3ef0f5f9cd.png", "./assets/img-6b2849b934d6.png", "./assets/img-6b8a439cd591.webp", "./assets/img-6b9a99de5483.png", "./assets/img-6cbd9779f981.webp", "./assets/img-6f0345986770.png", "./assets/img-75bff075d060.png", "./assets/img-75fa323aca32.webp", "./assets/img-7845be89c19a.webp", "./assets/img-7872d022db66.png", "./assets/img-7d53f3a36a10.jpg", "./assets/img-839393fb6ff4.png", "./assets/img-83d964deaa08.png", "./assets/img-8412694cbf5d.webp", "./assets/img-85e8216ed24e.webp", "./assets/img-8778332d41eb.jpg", "./assets/img-8818e61dfdab.png", "./assets/img-899ce0e5dfaa.jpg", "./assets/img-89cd3f81c5c0.png", "./assets/img-8a4c9492ca74.webp", "./assets/img-8dbca041735a.webp", "./assets/img-8e60a0639d28.webp", "./assets/img-91a926332b5e.webp", "./assets/img-95fa8539fd1e.png", "./assets/img-984678f1dc11.webp", "./assets/img-98472c512cb7.webp", "./assets/img-98d60418c3ab.webp", "./assets/img-99151fbccfda.png", "./assets/img-99f7a2fd3cfc.webp", "./assets/img-9b8866272901.png", "./assets/img-9ba33dd035a6.webp", "./assets/img-9d08a0cc9aed.webp", "./assets/img-9de0facb4473.jpg", "./assets/img-9e7d67506a7b.png", "./assets/img-9ff04c557f23.webp", "./assets/img-a1211963f340.webp", "./assets/img-a2f914c107bd.png", "./assets/img-a55d24258ac4.webp", "./assets/img-a56847b504b8.webp", "./assets/img-a5f9245a0d3e.png", "./assets/img-a725eb45c23e.webp", "./assets/img-a8097ee65b60.webp", "./assets/img-a8b6ae38395d.png", "./assets/img-aa2fc4d52343.webp", "./assets/img-aa5d12e6bd88.webp", "./assets/img-ab4f70fcc167.webp", "./assets/img-ad9a7dbffa78.webp", "./assets/img-af3b7472d4a1.png", "./assets/img-af3eedf496a6.png", "./assets/img-b0051ff1ddf8.webp", "./assets/img-b199f36996ce.webp", "./assets/img-b40840f5e397.webp", "./assets/img-b560f7904b47.webp", "./assets/img-b623988e7d57.png", "./assets/img-b7a5b3737eb3.jpg", "./assets/img-b90ef39ce490.webp", "./assets/img-ba58bba0cacd.png", "./assets/img-bb72d894f3c5.png", "./assets/img-bd8cda3aab87.webp", "./assets/img-bf5f32834047.webp", "./assets/img-c0ba63a29b66.webp", "./assets/img-c2305aa28575.png", "./assets/img-c231fc236853.jpg", "./assets/img-c2ff1cd31973.png", "./assets/img-c3e44809e58a.webp", "./assets/img-c4c4eee3e49c.webp", "./assets/img-c519139fe458.webp", "./assets/img-c651596fab25.webp", "./assets/img-c71e619f0c39.jpg", "./assets/img-cc951446396d.webp", "./assets/img-ccc5a2e258d5.png", "./assets/img-cdc3289aa465.png", "./assets/img-d1323ac7744d.jpg", "./assets/img-d1ce6b1a70e5.webp", "./assets/img-d2fd81127dd2.webp", "./assets/img-d309bb86407e.webp", "./assets/img-d3af5b064a42.webp", "./assets/img-d4ce436faf06.webp", "./assets/img-d4d77d32da9b.png", "./assets/img-d61f3c8712cf.png", "./assets/img-d8ce3e391148.png", "./assets/img-d9175e07d466.jpg", "./assets/img-d9c06c87c1d5.webp", "./assets/img-d9cd5db95241.jpg", "./assets/img-dc8dfb442a56.png", "./assets/img-e230978a8eba.webp", "./assets/img-e69084663b1d.png", "./assets/img-e907ba72030f.webp", "./assets/img-ea2dc3498c6d.webp", "./assets/img-eb93e9219615.jpg", "./assets/img-ed85dfcab6a3.png", "./assets/img-edda7d0081c3.webp", "./assets/img-ee3728f52791.png", "./assets/img-ef03101b8509.jpg", "./assets/img-ef313f40eff8.webp", "./assets/img-f0d772f73d6d.webp", "./assets/img-f0ff2edb8e78.png", "./assets/img-f10c0b211b85.webp", "./assets/img-f41622fc4c68.png", "./assets/img-f49acc325322.png", "./assets/img-fa2966c26a3b.jpg", "./assets/img-facb1d97e895.png", "./assets/img-fae0e52942bf.webp", "./assets/img-fb7c937ca451.png", "./assets/ost-043a79a4f906.mp3", "./assets/ost-4e08639e6b6c.mp3", "./assets/ost-df1026ba2cab.mp3", "./assets/ost-fd552992bee9.mp3" ];
// FIX 28 Des 20:34 loading hitam hero saja: navigasi dulu network-first
// tanpa timeout -> jaringan lambat = splash PWA hitam menunggu index.html
// walau sudah ada di cache. Sekarang cache-first (stale-while-revalidate):
// index dari cache tampil seketika, update di latar. Asset cache terpisah
// dan TIDAK dihapus saat versi naik, jadi sprite tidak unduh ulang.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const a = await caches.open(ASSET_CACHE);
    // Salin dulu dari cache versi lama (seketika, tanpa jaringan) supaya
    // aktivasi tidak menunggu unduhan di jaringan lambat; yang benar-benar
    // belum ada baru diambil, gagal satu tidak menggagalkan install.
    const fill = async (cache, urls) => Promise.allSettled(urls.map(async u => {
      if (await cache.match(u, {ignoreSearch:true})) return;
      const old = await caches.match(u, {ignoreSearch:true});
      const ct = old ? (old.headers.get('content-type') || '') : '';
      if (old && old.ok && /^(image|audio)\//.test(ct)) { await cache.put(u, old); return; }
      const res = await fetch(new Request(u, {cache:'reload'}));
      if (res && res.ok) await cache.put(u, res);
    }));
    // CORE (index.html dll) WAJIB fresh dari jaringan: menyalin index lama
    // ke cache baru membuat update tidak pernah tampil.
    await Promise.allSettled(CORE.map(async u => {
      try {
        const res = await fetch(new Request(u, {cache:'reload'}));
        if (res && res.ok) { await c.put(u, res); return; }
        throw new Error('bad response');
      } catch (_) {
        const old = await caches.match(u, {ignoreSearch:true});
        if (old && old.ok) await c.put(u, old);
      }
    }));
    await fill(a, ASSETS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== ASSET_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function fetchTimeout(req, ms) {
  return Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isAsset = url.pathname.includes('/assets/') || url.pathname.includes('/icons/');
  if (isAsset) {
    e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(hit => {
      const ct = hit ? (hit.headers.get('content-type') || '') : '';
      if (hit && hit.ok && /^(image|audio)\//.test(ct)) return hit;
      return fetch(new Request(e.request, {cache:'reload'})).then(res => {
        if (res && res.ok) { const c = res.clone(); caches.open(ASSET_CACHE).then(ca => ca.put(e.request, c)); }
        return res;
      });
    }));
    return;
  }
  // Navigasi / HTML / sw / manifest: cache dulu, segarkan di latar.
  e.respondWith((async () => {
    const cached = await caches.match(e.request, {ignoreSearch:true}) || await caches.match('./index.html');
    const network = fetchTimeout(e.request, 8000).then(res => {
      if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(network); return cached; }
    const fresh = await network;
    return fresh || new Response('Offline', {status: 503});
  })());
});
