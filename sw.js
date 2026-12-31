/* رحلة الرياضيات: يفتح الموقع بلا إنترنت. يعرض النسخة المحفوظة فورًا، ويجلب الأحدث في الخلفية */
const K='math-journey-v1',PG='./index.html',FL=['./index.html','./fonts-1.css','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-32.png','./manifest.webmanifest'];
const sig=r=>r.headers.get('etag')||r.headers.get('last-modified')||'';
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(FL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('math-journey-')&&k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const fresh=async old=>{const r=await fetch(PG,{cache:'no-cache'});if(!r.ok||r.redirected&&!r.url.startsWith(self.registration.scope))return r;const c=await caches.open(K);if(!old){await c.put(PG,r.clone());return r}if(sig(r)!==old.s||!old.s){const a=await r.clone().arrayBuffer(),b=await(await c.match(PG)).arrayBuffer();let same=a.byteLength===b.byteLength;if(same){const x=new Uint8Array(a),y=new Uint8Array(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i]){same=false;break}}await c.put(PG,r.clone());if(!same)for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('mj-new')}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const doc=q.mode==='navigate'&&(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'));
 if(doc)e.respondWith((async()=>{const old=await(await caches.open(K)).match(PG);if(old){const s=sig(old);e.waitUntil(new Promise(r=>setTimeout(r,2500)).then(()=>fresh({s})).catch(()=>{}));return old}return fresh()})());
 else e.respondWith(caches.open(K).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
