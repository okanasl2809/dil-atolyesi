const VERSION="dil-atolyesi-v68";
const CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","logo.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=="da-rem").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.pathname.includes("/cv-ats-uyumlayici/"))return;if(u.pathname.endsWith("version.json"))return;
  /* sayfa: önce ağ (yalnızca başarılı yanıt saklanır); ağ 4 sn içinde gelmezse önbellekteki sürüm açılır */
  if(r.mode==="navigate"){e.respondWith((async()=>{const net=fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put("index.html",c))}return res});
    const cached=await caches.match("index.html");if(!cached)return net;
    const slow=new Promise(ok=>setTimeout(()=>ok(cached),4000));try{const res=await Promise.race([net,slow]);return res&&(res.ok||res===cached)?res:cached}catch(_){return cached}})());return}
  if(u.origin===location.origin||u.host.endsWith("fonts.googleapis.com")||u.host.endsWith("fonts.gstatic.com")){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res})))}});

/* ===== Günlük hatırlatıcı (2026.11.28-1): uygulama ayarları buraya mesajla gelir; tarayıcı/Android izin verdikçe
   periodicsync ile uyanır, o gün çalışılmadıysa ve saat geldiyse tek bildirim gösterir. ===== */
const REM_CACHE="da-rem";
const dkey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
async function remGet(){try{const c=await caches.open(REM_CACHE);const r=await c.match("cfg");return r?await r.json():null}catch(e){return null}}
async function remPut(o){try{const c=await caches.open(REM_CACHE);await c.put("cfg",new Response(JSON.stringify(o),{headers:{"Content-Type":"application/json"}}))}catch(e){}}
self.addEventListener("message",e=>{const m=e.data||{};if(m.type==="da-rem")e.waitUntil(remGet().then(o=>remPut(Object.assign(o||{},{on:!!m.on,t:m.t||"20:00",last:m.last||((o&&o.last)||""),name:m.name||""}))))});
async function remCheck(){const o=await remGet();if(!o||!o.on)return;const now=new Date(),today=dkey(now);
 if(o.last===today||o.shown===today)return;const [h,mi]=(o.t||"20:00").split(":").map(Number);if(now.getHours()*60+now.getMinutes()<h*60+(mi||0))return;
 await self.registration.showNotification("🔥 Bugün henüz çalışmadın",{body:(o.name?o.name+", ":"")+"5 dakikalık bir tekrar serini korur. Hadi başlayalım!",icon:"icon-192.png",badge:"icon-192.png",tag:"da-rem",renotify:false,data:{url:"./"}});
 o.shown=today;await remPut(o)}
self.addEventListener("periodicsync",e=>{if(e.tag==="da-remind")e.waitUntil(remCheck())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus"in c)return c.focus()}return self.clients.openWindow((e.notification.data&&e.notification.data.url)||"./")}))});
