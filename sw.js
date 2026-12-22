// Template: the build (vite.config.ts) fills VERSION and FILES and writes dist/sw.js.
const VERSION = "noe-4ffdbd0f2a"
const FILES = ["./","assets/index-C5go_iJd.js","assets/noe-art/chars/abednego.png","assets/noe-art/chars/abel.png","assets/noe-art/chars/abinadabe.png","assets/noe-art/chars/abner.png","assets/noe-art/chars/abraao.png","assets/noe-art/chars/adao-pele.png","assets/noe-art/chars/adao.png","assets/noe-art/chars/arao-sem-bastao.png","assets/noe-art/chars/arao.png","assets/noe-art/chars/aspenaz.png","assets/noe-art/chars/benjamim.png","assets/noe-art/chars/caim.png","assets/noe-art/chars/caldeu.png","assets/noe-art/chars/cam.png","assets/noe-art/chars/capitao.png","assets/noe-art/chars/copeiro.png","assets/noe-art/chars/daniel-idoso.png","assets/noe-art/chars/daniel.png","assets/noe-art/chars/dario.png","assets/noe-art/chars/davi.png","assets/noe-art/chars/eliabe.png","assets/noe-art/chars/esau.png","assets/noe-art/chars/escudeiro.png","assets/noe-art/chars/eva-pele.png","assets/noe-art/chars/eva.png","assets/noe-art/chars/farao-exodo.png","assets/noe-art/chars/farao.png","assets/noe-art/chars/filho4.png","assets/noe-art/chars/filho5.png","assets/noe-art/chars/filho6.png","assets/noe-art/chars/filho7.png","assets/noe-art/chars/guardiao.png","assets/noe-art/chars/isaque-menino.png","assets/noe-art/chars/isaque.png","assets/noe-art/chars/ismaelita.png","assets/noe-art/chars/jaco-jovem.png","assets/noe-art/chars/jaco.png","assets/noe-art/chars/jafe.png","assets/noe-art/chars/jesse.png","assets/noe-art/chars/jonas.png","assets/noe-art/chars/jose-governador.png","assets/noe-art/chars/jose-plain.png","assets/noe-art/chars/jose.png","assets/noe-art/chars/juda.png","assets/noe-art/chars/labao.png","assets/noe-art/chars/lameque.png","assets/noe-art/chars/lia.png","assets/noe-art/chars/lo.png","assets/noe-art/chars/mago-sem-bastao.png","assets/noe-art/chars/mago.png","assets/noe-art/chars/marinheiro1.png","assets/noe-art/chars/marinheiro2.png","assets/noe-art/chars/marinheiro3.png","assets/noe-art/chars/mesaque.png","assets/noe-art/chars/metusale.png","assets/noe-art/chars/moises-sem-bastao.png","assets/noe-art/chars/moises.png","assets/noe-art/chars/mordomo.png","assets/noe-art/chars/nabucodonosor.png","assets/noe-art/chars/ninivita1-saco.png","assets/noe-art/chars/ninivita1.png","assets/noe-art/chars/ninivita2-saco.png","assets/noe-art/chars/ninivita2.png","assets/noe-art/chars/ninivita3-saco.png","assets/noe-art/chars/ninivita3.png","assets/noe-art/chars/noah-young.png","assets/noe-art/chars/noah.png","assets/noe-art/chars/oficial.png","assets/noe-art/chars/padeiro.png","assets/noe-art/chars/potifar.png","assets/noe-art/chars/raquel.png","assets/noe-art/chars/rebeca.png","assets/noe-art/chars/rei-saco.png","assets/noe-art/chars/rei.png","assets/noe-art/chars/rubem.png","assets/noe-art/chars/sadraque.png","assets/noe-art/chars/sama.png","assets/noe-art/chars/samuel.png","assets/noe-art/chars/sara.png","assets/noe-art/chars/saul.png","assets/noe-art/chars/sem.png","assets/noe-art/chars/simeao.png","assets/noe-art/chars/soldado.png","assets/noe-art/chars/vizinho1.png","assets/noe-art/chars/vizinho2.png","assets/noe-art/chars/vizinho3.png","assets/noe-art/chars/wife-cam.png","assets/noe-art/chars/wife-jafe.png","assets/noe-art/chars/wife-sem.png","assets/noe-art/chars/wife.png","assets/noe-art/decor/altar.png","assets/noe-art/decor/amphora.png","assets/noe-art/decor/ark-door.png","assets/noe-art/decor/ark-doorway.png","assets/noe-art/decor/ark.png","assets/noe-art/decor/armor.png","assets/noe-art/decor/ashes.png","assets/noe-art/decor/babylon-wall.png","assets/noe-art/decor/badge.png","assets/noe-art/decor/barrel-1.png","assets/noe-art/decor/barrel-2.png","assets/noe-art/decor/barrel-3.png","assets/noe-art/decor/basket.png","assets/noe-art/decor/bear.png","assets/noe-art/decor/bed.png","assets/noe-art/decor/bricks.png","assets/noe-art/decor/brook.png","assets/noe-art/decor/bundle.png","assets/noe-art/decor/bush.png","assets/noe-art/decor/cabinet.png","assets/noe-art/decor/camel.png","assets/noe-art/decor/candle.png","assets/noe-art/decor/cape.png","assets/noe-art/decor/cherub.png","assets/noe-art/decor/chest.png","assets/noe-art/decor/chicken.png","assets/noe-art/decor/cloud.png","assets/noe-art/decor/coin.png","assets/noe-art/decor/cow-fat.png","assets/noe-art/decor/cow-thin.png","assets/noe-art/decor/cow.png","assets/noe-art/decor/crate-1.png","assets/noe-art/decor/crate-2.png","assets/noe-art/decor/crate-j.png","assets/noe-art/decor/cup.png","assets/noe-art/decor/den-floor.png","assets/noe-art/decor/den-stone.png","assets/noe-art/decor/den.png","assets/noe-art/decor/donkey.png","assets/noe-art/decor/dove.png","assets/noe-art/decor/ear-good.png","assets/noe-art/decor/ear-thin.png","assets/noe-art/decor/egypt-pillar.png","assets/noe-art/decor/egypt-wall.png","assets/noe-art/decor/farmland.png","assets/noe-art/decor/firewood.png","assets/noe-art/decor/fish-open.png","assets/noe-art/decor/fish.png","assets/noe-art/decor/flame-blade.png","assets/noe-art/decor/flame.png","assets/noe-art/decor/flowers.png","assets/noe-art/decor/food.png","assets/noe-art/decor/frog.png","assets/noe-art/decor/fruit.png","assets/noe-art/decor/furnace.png","assets/noe-art/decor/gold-image.png","assets/noe-art/decor/golias-fallen.png","assets/noe-art/decor/golias.png","assets/noe-art/decor/grain-heap.png","assets/noe-art/decor/granary.png","assets/noe-art/decor/grass.png","assets/noe-art/decor/harp.png","assets/noe-art/decor/hill-2.png","assets/noe-art/decor/hill.png","assets/noe-art/decor/house-n1.png","assets/noe-art/decor/house-n2.png","assets/noe-art/decor/house.png","assets/noe-art/decor/jaco-dormindo.png","assets/noe-art/decor/jaco-luta.png","assets/noe-art/decor/jaco-oleo.png","assets/noe-art/decor/jars.png","assets/noe-art/decor/jonas-lying.png","assets/noe-art/decor/lamb.png","assets/noe-art/decor/lamp.png","assets/noe-art/decor/leaf.png","assets/noe-art/decor/lion-lie.png","assets/noe-art/decor/lion-sit.png","assets/noe-art/decor/lion.png","assets/noe-art/decor/lioness.png","assets/noe-art/decor/locust.png","assets/noe-art/decor/lots.png","assets/noe-art/decor/mountain.png","assets/noe-art/decor/nineveh-gate.png","assets/noe-art/decor/nineveh-wall.png","assets/noe-art/decor/noah-covered.png","assets/noe-art/decor/noah-lying.png","assets/noe-art/decor/oar.png","assets/noe-art/decor/oil-horn.png","assets/noe-art/decor/olive-tree.png","assets/noe-art/decor/path.png","assets/noe-art/decor/pier.png","assets/noe-art/decor/pig.png","assets/noe-art/decor/plant-1.png","assets/noe-art/decor/plant-2.png","assets/noe-art/decor/plant-3.png","assets/noe-art/decor/plant-4.png","assets/noe-art/decor/post.png","assets/noe-art/decor/pot-plant.png","assets/noe-art/decor/rainbow-flat.png","assets/noe-art/decor/rainbow.png","assets/noe-art/decor/ram-bush.png","assets/noe-art/decor/raven.png","assets/noe-art/decor/rei-sitting.png","assets/noe-art/decor/robe-red.png","assets/noe-art/decor/rock.png","assets/noe-art/decor/rope.png","assets/noe-art/decor/royal-table.png","assets/noe-art/decor/sack.png","assets/noe-art/decor/serpent-ground.png","assets/noe-art/decor/serpent.png","assets/noe-art/decor/sheaf-bowed.png","assets/noe-art/decor/sheaf.png","assets/noe-art/decor/sheep.png","assets/noe-art/decor/shelter.png","assets/noe-art/decor/ship.png","assets/noe-art/decor/sling.png","assets/noe-art/decor/snake-big.png","assets/noe-art/decor/snake.png","assets/noe-art/decor/speech-bubble.png","assets/noe-art/decor/staff-m.png","assets/noe-art/decor/staff.png","assets/noe-art/decor/stairway.png","assets/noe-art/decor/star.png","assets/noe-art/decor/stew-pot.png","assets/noe-art/decor/stew.png","assets/noe-art/decor/stone-pillar.png","assets/noe-art/decor/stones.png","assets/noe-art/decor/sword.png","assets/noe-art/decor/tent-fil.png","assets/noe-art/decor/tent-fil2.png","assets/noe-art/decor/tent-isr.png","assets/noe-art/decor/tent.png","assets/noe-art/decor/throne.png","assets/noe-art/decor/tree-knowledge.png","assets/noe-art/decor/tree-life.png","assets/noe-art/decor/tree-s.png","assets/noe-art/decor/tree.png","assets/noe-art/decor/veg-table.png","assets/noe-art/decor/vine.png","assets/noe-art/decor/water.png","assets/noe-art/decor/well.png","assets/noe-art/decor/window.png","assets/noe-art/decor/wood-floor.png","assets/noe-art/decor/wood-wall.png","assets/noe-art/decor/worm.png","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest"]
const FONT_CACHE = 'noe-fonts'
// background music: cached when a track first plays, kept across deploys
const MUSIC_CACHE = 'noe-music'
// Must stay identical to the stylesheet link in index.html
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Jersey+10&family=Nunito:wght@400;700;800&display=swap'

// The first visit loads the fonts before this worker controls the page, so they would only be
// cached on the second visit. Fetch the stylesheet and every font file it names at install time.
// A failure here (offline install, Google down) must not block the game files.
const cacheFonts = async () => {
  try {
    const cache = await caches.open(FONT_CACHE)
    const css = await fetch(FONT_CSS, { mode: 'cors' })
    if (!css.ok) return
    await cache.put(FONT_CSS, css.clone())
    const urls = [...(await css.text()).matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map((m) => m[1])
    await Promise.all(urls.map(async (u) => {
      const r = await fetch(u, { mode: 'cors' })
      if (r.ok) await cache.put(u, r)
    }))
  } catch {
    // fonts fall back to the system font offline; the game still runs
  }
}

// A new version installs in the background and WAITS: the page shows "Versão nova · Atualizar" and sends
// 'atualizar' (or switches by itself if it was just opened). The first install has nothing to wait for.
// cache: 'reload' skips the browser cache: GitHub Pages sends max-age=600, so an old file could be stored.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(cacheFonts),
  )
})

self.addEventListener('message', (e) => {
  if (e.data === 'atualizar') self.skipWaiting()
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== FONT_CACHE && k !== MUSIC_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// Google Fonts live on another origin, so they cannot be precached by name: keep the first
// copy that arrives so the dialog font still works offline.
const fromFontCache = async (req) => {
  const cache = await caches.open(FONT_CACHE)
  const hit = await cache.match(req, { ignoreVary: true })
  if (hit) return hit
  const resp = await fetch(req)
  if (resp.ok || resp.type === 'opaque') cache.put(req, resp.clone())
  return resp
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(fromFontCache(req))
    return
  }
  if (url.origin !== location.origin) return
  if (url.pathname.includes('/assets/music/')) {
    // audio asks for byte ranges; the whole file is fetched once and kept, then served whole
    e.respondWith((async () => {
      const cache = await caches.open(MUSIC_CACHE)
      const hit = await cache.match(url.pathname)
      if (hit) return hit
      try {
        const resp = await fetch(url.pathname)
        if (resp.ok && resp.status === 200) cache.put(url.pathname, resp.clone())
        return resp
      } catch {
        // offline and never played before: no music this time, and no error for the page
        return new Response(null, { status: 204 })
      }
    })())
    return
  }
  e.respondWith((async () => {
    const cache = await caches.open(VERSION)
    // ignoreVary: module scripts are requested with an Origin header while addAll stored them
    // without one, and a "Vary: Origin" response would otherwise never match offline
    const hit = await cache.match(req, { ignoreSearch: true, ignoreVary: true })
      || (req.mode === 'navigate' ? await cache.match('index.html') : null)
    return hit || fetch(req)
  })())
})
