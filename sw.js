const CACHE = "vyro-v2";
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request))
  );
});

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  const opts = {
    body: d.body || "",
    icon: "https://rans-farming-api.rwardana040902.workers.dev/icon-192.png",
    badge: "https://rans-farming-api.rwardana040902.workers.dev/icon-192.png",
    data: { url: d.url || "" },
  };
  e.waitUntil(self.registration.showNotification(d.title || "VYRO", opts));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const rel = (e.notification.data && e.notification.data.url) || "";
  const target = new URL(rel || ".", self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope)) {
        try { await c.navigate(target); } catch (err) {}
        return c.focus();
      }
    }
    return clients.openWindow(target);
  })());
});
