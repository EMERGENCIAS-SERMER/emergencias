importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

importScripts('./config.js');

if (typeof EMG !== 'undefined' && EMG.firebase) {
  firebase.initializeApp(EMG.firebase);
  const messaging = firebase.messaging();

  messaging.onBackgroundMessage((payload) => {
    const title = (payload.notification && payload.notification.title) || 'Aviso SERMER';
    const options = {
      body: (payload.notification && payload.notification.body) || '',
      icon: './icon-192.png'
    };
    self.registration.showNotification(title, options);
  });
}
