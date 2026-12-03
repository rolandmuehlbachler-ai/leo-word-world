const C='leo-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "a2/apple.mp3", "a2/ball.mp3", "a2/banana.mp3", "a2/bed.mp3", "a2/bird.mp3", "a2/black.mp3", "a2/blue.mp3", "a2/bread.mp3", "a2/brown.mp3", "a2/cake.mp3", "a2/car.mp3", "a2/carrot.mp3", "a2/cat.mp3", "a2/cheese.mp3", "a2/chicken.mp3", "a2/cow.mp3", "a2/dog.mp3", "a2/door.mp3", "a2/ear.mp3", "a2/egg.mp3", "a2/eight.mp3", "a2/eye.mp3", "a2/fish.mp3", "a2/five.mp3", "a2/flower.mp3", "a2/foot.mp3", "a2/four.mp3", "a2/frog.mp3", "a2/great_job.mp3", "a2/green.mp3", "a2/hair.mp3", "a2/hand.mp3", "a2/hello_leo.mp3", "a2/house.mp3", "a2/milk.mp3", "a2/moon.mp3", "a2/mouth.mp3", "a2/nine.mp3", "a2/nose.mp3", "a2/one.mp3", "a2/orange.mp3", "a2/pig.mp3", "a2/pink.mp3", "a2/purple.mp3", "a2/red.mp3", "a2/seven.mp3", "a2/sheep.mp3", "a2/six.mp3", "a2/spider.mp3", "a2/sun.mp3", "a2/super_great_job.mp3", "a2/ten.mp3", "a2/three.mp3", "a2/tree.mp3", "a2/two.mp3", "a2/white.mp3", "a2/yellow.mp3", "a2/yes.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('.html'))){
    // page: network first so updates arrive, cache as offline fallback
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(u.host))){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})))
});
