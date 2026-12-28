# Kagekiri Dungeon ⚔️

**2D Anime Idle RPG** — by [@AbiTatang](https://github.com/Omooii) 🍌 suka buat dari Banana.

## ▶️ Main sekarang

**https://kagekiri-dungeon.vercel.app**

Buka link di Chrome HP → ketuk **📲 Install Kagekiri** → jadi app di layar utama, bisa main offline. Tanpa Play Store.

## Tentang game

- Idle RPG anime 2D: hero Kagekiri melawan Orc, mini-boss, dan boss ganas di 300 lane dungeon
- Skin Hidup: penampilan hero berubah mengikuti tier gear (Bronze → Silver → Gold → Epic → Legendary → Mythic → Celestial → Voidborn), bisa ON/OFF di profil
- Paket Pemula $3, Diamond Shop, Aura Kaki (Api / Cahaya / Petir), companion Yuki rubah putih
- Desa Camp, Castle, Honor Title, misi harian
- OST sendiri: Camp (Anime Town), Castle (Royal Majestic Anime), Dungeon & Boss
- Loading 100%, pilih Server 1, profil dengan UID, bahasa Indonesia/English, FAQ

## Struktur repo

| File | Isi |
|---|---|
| `index.html` | PWA (versi live) |
| `sw.js` | Service worker (offline cache) |
| `manifest.webmanifest` | Manifest PWA |
| `vercel.json` | Konfigurasi hosting |
| `Kagekiri_Dungeon_Updated.html` | Versi satu file lengkap (semua aset embedded, buka langsung di browser) |
| `deploy.py` | Skrip deploy PWA ke Vercel |

Catatan: folder `assets/` dan `icons/` (gambar & MP3 binary) tidak ikut di repo ini — semua asetnya sudah embedded di `Kagekiri_Dungeon_Updated.html`, dan versi live PWA memuatnya dari hosting.

## Copyright

Copyright By @AbiTatang
