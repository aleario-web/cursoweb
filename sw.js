self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());

// Manter o controle da página aberta
self.addEventListener('fetch', (event) => {
    // Não interceptamos nada, apenas garantimos que o service worker está ativo
});
