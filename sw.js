/* ঢাকা বাস ভাড়া: অফলাইনেও খোলে */
var V="bus-v13";
var CORE=["./","index.html","routes.html","stops.html","buses.html","offers.html","activity.html","inbox.html","bus.css?v=13","bus.js?v=13","leaflet/leaflet.css","leaflet/leaflet.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!="GET")return;var u=new URL(r.url);if(u.origin!=location.origin)return;
if(r.mode=="navigate"){e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(x){x.put(r,c)});return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}));return}
e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(res){if(res.ok){var c=res.clone();caches.open(V).then(function(x){x.put(r,c)})}return res}).catch(function(){return m});return m||f}))});
