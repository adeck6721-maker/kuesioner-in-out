/* Service worker: menyimpan aplikasi di perangkat agar bisa dipakai tanpa sinyal.
   Ubah angka versi di bawah jika daftar berkas CORE berubah. Isi index.html otomatis diperbarui
   di latar belakang setiap kali halaman dibuka saat online. */
var V="inout-aceh-jaya-v1";
var CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin!==location.origin&&!/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname))return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){
var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return hit||(r.mode==="navigate"?caches.match("index.html"):Response.error())});
if(hit){e.waitUntil(net.catch(function(){}));return hit}return net}))});
