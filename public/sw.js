const CACHE_NAME="forma-shell-v2";
const SHELL=["/","/offline.html","/manifest.webmanifest","/icon.svg"];
const SAFE_STATIC_PATH=/^\/assets\/[A-Za-z0-9._-]+\.(?:js|css|woff2?|ttf|otf|svg|png|jpe?g|webp|ico)$/i;
const SAFE_ROOT_ASSETS=new Set(["/manifest.webmanifest","/icon.svg"]);
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(SHELL)));self.skipWaiting();});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))));self.clients.claim();});
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=="GET"||url.origin!==self.location.origin)return;
 if(url.pathname.startsWith("/api/")||url.pathname.startsWith("/auth/")||url.pathname.startsWith("/files/"))return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).catch(async()=>{const cachedRoute=await caches.match(request),shell=await caches.match("/");return cachedRoute||shell||caches.match("/offline.html");}));
  return;
 }
 if(!SAFE_STATIC_PATH.test(url.pathname)&&!SAFE_ROOT_ASSETS.has(url.pathname))return;
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok&&response.type==="basic"){const copy=response.clone();void caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
  return response;
 })));
});
