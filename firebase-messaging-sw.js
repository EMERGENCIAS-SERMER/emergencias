// Service worker de los avisos. Sin Firebase aquí: recibe el aviso (push) y lo muestra siempre,
// que es lo que exige iPhone para enseñar el título y el texto reales en vez de «Aviso … from …».
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var j = {}; try { j = e.data ? e.data.json() : {}; } catch (x) { try { j = { data: { body: e.data.text() } }; } catch (y) { } }
  var d = j.data || j, n = j.notification || {};
  var tipo = d.tipo || 'info', urgente = tipo === 'emergencia' || tipo === 'alerta';
  var vib = tipo === 'emergencia' ? [800, 200, 800, 200, 800, 200, 1200] : tipo === 'alerta' ? [500, 150, 500, 150, 500] : tipo === 'preventivo' ? [300, 150, 300] : [200];
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (l) { l.forEach(function (c) { c.postMessage({ emgPush: 1, tipo: tipo, title: d.title || '' }); }); }));
  e.waitUntil(self.registration.showNotification(d.title || n.title || 'Emergencias SERMER', {
    body: d.body || n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'emg-' + tipo,
    renotify: true, silent: false, requireInteraction: urgente, vibrate: vib
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { return l.length ? l[0].focus() : clients.openWindow('./'); }));
});
