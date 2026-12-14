/* PEMR Corrective — notification helper (no caching, so updates are never blocked) */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const c of list){if("focus" in c){c.postMessage({openChat:true});return c.focus()}}
    return self.clients.openWindow("./");
  }));
});
