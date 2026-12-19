// Service worker for The Red House push notifications
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey:            "AIzaSyCHxIAB3jK2okCMe8QT578Y2F8u0NPopK8",
  authDomain:        "the-red-house-cph.firebaseapp.com",
  projectId:         "the-red-house-cph",
  storageBucket:     "the-red-house-cph.firebasestorage.app",
  messagingSenderId: "517634076204",
  appId:             "1:517634076204:web:9ae33cdbbfa915823deb89"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Notifications sent with a "notification" payload are shown automatically by Firebase.
// Data-only messages are shown here.
messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;
  const d = payload.data || {};
  self.registration.showNotification(d.title || 'The Red House', {
    body: d.body || '',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: d.tag || undefined,
    data: { url: d.url || './TheRedHouse.html' }
  });
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './TheRedHouse.html';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
