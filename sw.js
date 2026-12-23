/* Mở app tức thì, mất mạng vẫn mở được. Có mạng thì lấy bản mới về ngay sau đó để lần mở kế tiếp dùng.
   Chỉ giữ file trang app, không đụng tới dữ liệu phiếu và không chặn các đường gọi khác. */
const TEN='dhtt-app', TRANG=/\/dsapp\/(ds-app%20\(1\)\.html)?$/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const q=e.request; if(q.method!=='GET'||q.mode!=='navigate') return; const u=new URL(q.url); if(u.origin!==location.origin||!TRANG.test(u.pathname)) return;
  const k=u.origin+u.pathname; e.respondWith((async()=>{ const c=await caches.open(TEN), co=await c.match(k), moi=fetch(k,{cache:'no-cache'}).then(async r=>{ if(r.ok&&!r.redirected) await c.put(k,r.clone()); return r; }); if(!co) return moi; e.waitUntil(moi.catch(()=>{})); return co; })()); });
