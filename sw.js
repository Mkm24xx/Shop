// Net ho to nayi file, warna purani saved copy
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open('kamai').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
