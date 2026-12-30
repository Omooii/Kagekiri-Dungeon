const CACHE = 'kagekiri-v92';
const ASSET_CACHE = 'kagekiri-assets-v2';
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
const ASSETS = [ "./assets/img-zeus-hover-f1.webp", "./assets/img-zeus-hover-f2.webp", "./assets/img-eclipse-hover-f1.webp", "./assets/img-eclipse-hover-f2.webp","./assets/img-permskin-assassin-run1.webp", "./assets/img-permskin-assassin-run2.webp", "./assets/img-permskin-assassin-stance.webp", "./assets/img-permskin-assassin-atk.webp", "./assets/img-permskin-assassin-thumb.webp", "./assets/img-permskin-celestial-run1.webp", "./assets/img-permskin-celestial-run2.webp", "./assets/img-permskin-celestial-stance.webp", "./assets/img-permskin-celestial-atk.webp", "./assets/img-permskin-celestial-thumb.webp", "./assets/img-permskin-voidborn-run1.webp", "./assets/img-permskin-voidborn-run2.webp", "./assets/img-permskin-voidborn-stance.webp", "./assets/img-permskin-voidborn-atk.webp", "./assets/img-permskin-voidborn-thumb.webp", "./assets/img-4a71cf147b0b.webp", "./assets/img-b14d4ae95f95.webp", "./assets/img-8b628e832e7a.webp", "./assets/img-569f6c3be860.webp", "./assets/img-5bb153b1c26d.webp", "./assets/img-f1cf5666712d.webp", "./assets/img-5084df8a0814.webp", "./assets/img-3297aa76f5e8.webp", "./assets/img-c8099910d91b.webp", "./assets/img-4dc52f2ef4c3.webp", "./assets/img-7abb4096acd6.webp", "./assets/img-5ccc3f5fbf7c.webp", "./assets/img-feb0145fbb70.png", "./assets/img-f6f4fd7d4157.png", "./assets/img-f37f67f8e124.png", "./assets/img-cca1ceaca349.png", "./assets/img-c449f6d84f38.png", "./assets/img-b5982776e195.png", "./assets/img-a4396a35610e.png", "./assets/img-a36635e83788.png", "./assets/img-9cae9dfd85e8.png", "./assets/img-86b5014bb092.png", "./assets/img-5895698eee5b.png", "./assets/img-53cb6414604d.png", "./assets/img-395e6a3b7e71.png", "./assets/img-2fedc92c8af8.png", "./assets/img-1ad191beb5d3.png", "./assets/img-134bece18c05.png", "./assets/img-12399eb6fc0d.png", "./assets/img-11a7b83ed1db.png", "./assets/img-066906904db3.webp", "./assets/img-085c8da542aa.webp", "./assets/img-09da89b37739.png", "./assets/img-0ab906a7aa0d.webp", "./assets/img-0d218ec85efd.png", "./assets/img-0f437ba5ec23.png", "./assets/img-13ec1c1bb7f7.png", "./assets/img-14cede3e75d4.webp", "./assets/img-1711462c04d1.png", "./assets/img-1a0a609a63c9.webp", "./assets/img-1ad5572089ed.webp", "./assets/img-1b402f98a703.webp", "./assets/img-2374a3a0fa41.png", "./assets/img-273ef400857a.jpg", "./assets/img-28b3b47ff508.png", "./assets/img-2abbc61acd98.jpg", "./assets/img-2b8b58ad2a98.webp", "./assets/img-2ec1300bfda5.webp", "./assets/img-2fefcd3fd4bc.png", "./assets/img-310b8e2e5873.png", "./assets/img-3364d5ddaeca.webp", "./assets/img-33a43fcf8bf3.webp", "./assets/img-344a91d90388.webp", "./assets/img-36e2f4443395.png", "./assets/img-3a5c22a7f980.jpg", "./assets/img-3cbaecce57cd.png", "./assets/img-3e3c3ab11451.png", "./assets/img-3ffa49268164.webp", "./assets/img-42192674ade4.png", "./assets/img-44b2449565be.webp", "./assets/img-44d0dfbd9529.webp", "./assets/img-46cee991e32b.png", "./assets/img-4b81f9a8cd87.png", "./assets/img-4c90697ce609.jpg", "./assets/img-4cd592b4c0e5.webp", "./assets/img-4e0817972eeb.jpg", "./assets/img-4ffa1d568901.jpg", "./assets/img-504b598cd81c.webp", "./assets/img-555e51601fcf.webp", "./assets/img-5cd3ed5ef61f.webp", "./assets/img-5cf3d7f7b70d.png", "./assets/img-5dca67a12d80.webp", "./assets/img-5f7b590f9cf6.png", "./assets/img-62777dfe9c57.webp", "./assets/img-63aa65cd843b.jpg", "./assets/img-6713ae221a6e.png", "./assets/img-687080d49af1.webp", "./assets/img-6a4fa496f822.jpg", "./assets/img-6a9cdbd259eb.jpg", "./assets/img-6a9d94203cbb.jpg", "./assets/img-6f1697494537.webp", "./assets/img-71f2f5151ce5.webp", "./assets/img-7479f11d80fd.png", "./assets/img-785dbe053e70.png", "./assets/img-7cc5c923a97d.webp", "./assets/img-7e305a304ad1.webp", "./assets/img-7f5360849620.webp", "./assets/img-8061803d7a4b.webp", "./assets/img-806f0856da18.webp", "./assets/img-81c442ef9b1f.jpg", "./assets/img-89438863c157.webp", "./assets/img-89538903b2be.png", "./assets/img-8d31b6e7acb2.webp", "./assets/img-8dccbe673f4b.webp", "./assets/img-8e90f79ab91a.webp", "./assets/img-8f1e6a17cd91.png", "./assets/img-91daab53c371.webp", "./assets/img-95103a35ef42.webp", "./assets/img-997a278b448d.png", "./assets/img-9c7b4e9086de.png", "./assets/img-a041cbc32b08.webp", "./assets/img-a10df0d1f031.jpg", "./assets/img-a31e1826f773.webp", "./assets/img-a60bdd066194.webp", "./assets/img-a9925fb4e3af.jpg", "./assets/img-aa851444c617.png", "./assets/img-ad163e94695e.png", "./assets/img-ae9f03f91885.png", "./assets/img-aed304e4b340.png", "./assets/img-aeec5ec9fbd6.jpg", "./assets/img-af4117705e7e.png", "./assets/img-b0160f49ddf2.webp", "./assets/img-b0ec3820f927.webp", "./assets/img-b19c6abc8574.webp", "./assets/img-b394e78ee37b.webp", "./assets/img-b68ec6bb425f.jpg", "./assets/img-bdb75c39e40f.jpg", "./assets/img-c19cc2883a50.webp", "./assets/img-c3d979951a2d.webp", "./assets/img-c4294b0d4714.webp", "./assets/img-c56b60ca6754.png", "./assets/img-c6db58cb8a0e.png", "./assets/img-c731e7065878.webp", "./assets/img-c850eece0a7b.webp", "./assets/img-ca2847e11d43.jpg", "./assets/img-cab2c02cc5b1.png", "./assets/img-cac89a78ffe5.webp", "./assets/img-cb5e87b8cd8b.webp", "./assets/img-cd6c63702060.webp", "./assets/img-d0c38a6154ca.webp", "./assets/img-d1198050455b.jpg", "./assets/img-d29a12d33388.png", "./assets/img-d38ca5b6b05c.webp", "./assets/img-d86ff8645421.webp", "./assets/img-de439a40b878.png", "./assets/img-def78c3c14eb.webp", "./assets/img-e3e817119be5.webp", "./assets/img-e4823803035b.png", "./assets/img-e85b71515117.png", "./assets/img-ea6a71cef8d4.webp", "./assets/img-eadca64cb327.png", "./assets/img-ee2ea1cf8b9c.webp", "./assets/img-ee3f37c54c1c.webp", "./assets/img-f648758d8a5e.png", "./assets/img-f8919b302aae.webp", "./assets/img-fb6dae86db35.png", "./assets/img-fd8fe1608fde.png", "./assets/ost-boss.mp3", "./assets/ost-camp.mp3", "./assets/ost-castle.mp3", "./assets/ost-dungeon.mp3"];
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
