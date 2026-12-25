// network first for the page, so updates show right away; cached copy when offline
var C="physique-v1";
self.addEventListener("install",function(e){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  var mine=u.origin===location.origin, lib=/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if(!mine&&!lib)return;
  e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(C).then(function(cc){cc.put(e.request,c);});return r;})
    .catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
