const C='setgo-v13';
const F=["./", "index.html", "style.css", "musculos.js", "plan.js", "dicas.js", "app.js", "manifest.json", "font.woff2", "icon-192.png", "marca.png", "icon-512.png"];
const FOTOS=["img/f/Band_Pull_Apart.jpg", "img/f/Bench_Dips.jpg", "img/f/Bent_Over_Two-Dumbbell_Row.jpg", "img/f/Bodyweight_Squat.jpg", "img/f/Bodyweight_Walking_Lunge.jpg", "img/f/Butt_Lift_Bridge.jpg", "img/f/Glute_Kickback.jpg", "img/f/Goblet_Squat.jpg", "img/f/Incline_Push-Up.jpg", "img/f/Plank.jpg", "img/f/Shoulder_Press_-_With_Bands.jpg", "img/f/Single_Leg_Glute_Bridge.jpg", "img/f/Step-up_with_Knee_Raise.jpg", "img/f/Stiff-Legged_Dumbbell_Deadlift.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.allSettled(FOTOS.map(u=>c.add(u))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// rede primeiro, cache quando estiver offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
