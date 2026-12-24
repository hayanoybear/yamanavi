// やまナビ: 地図タイルと画面を端末に保存して、圏外でも使えるようにする
const APP='yamanavi-app-v10.1', TILES='yamanavi-tiles';
const SHELL=['./','./index.html','./manifest.json','./icon.svg','./route/kanmuri.geojson','./route/kanmuri_base.jpg','./route/gogaku.geojson','./route/gogaku_base.jpg','./route/kuju.geojson','./route/kuju_base.jpg','./route/tawara.geojson','./route/tawara_base.jpg','./route/kura.geojson','./route/kura_base.jpg','./route/south.geojson','./route/south_base.jpg','./route/daikan.geojson','./route/daikan_base.jpg','./photo/jizo_air.jpg','./photo/tetto_air.jpg','./photo/senzui_air.jpg','./photo/kusa_air.jpg','./photo/kusa_eboshi.jpg','./photo/nakadake.jpg','./photo/neko.jpg',
 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(u.includes('cyberjapandata.gsi.go.jp/xyz/')){
    e.respondWith(caches.open(TILES).then(async c=>{
      const hit=await c.match(e.request);if(hit)return hit;
      try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch(err){return new Response('',{status:504})}
    }));return;
  }
  if(e.request.method!=='GET')return;
  if(u.includes('getelevation.php'))return; // 標高はその場で聞く
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cl=r.clone();caches.open(APP).then(c=>c.put(e.request,cl))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
