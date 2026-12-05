var C="masrofy-v1-c3";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(["./","./index.html","./extra.js","./manifest.json"].map(function(u){return fetch(new Request(u,{cache:"reload"})).then(function(r){if(r.ok)return c.put(u,r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("masrofy-v1-")===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
e.respondWith(fetch(r).then(function(res){if(res&&res.ok&&new URL(r.url).origin===location.origin){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./")})}))});
