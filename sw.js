// Service Worker pour AfricaBonCoin PWA
const CACHE_NAME = 'africaboncoin-v1.0.0';
const STATIC_CACHE = 'africaboncoin-static-v1.0.0';
const DYNAMIC_CACHE = 'africaboncoin-dynamic-v1.0.0';

// Fichiers à mettre en cache pour le fonctionnement hors ligne
const STATIC_FILES = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// URLs d'images externes à mettre en cache
const EXTERNAL_IMAGES = [
  'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop'
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
  console.log('🚀 Service Worker: Installation en cours...');
  
  event.waitUntil(
    Promise.all([
      // Cache des fichiers statiques
      caches.open(STATIC_CACHE).then((cache) => {
        console.log('📦 Mise en cache des fichiers statiques...');
        return cache.addAll(STATIC_FILES);
      }),
      // Cache des images externes
      caches.open(DYNAMIC_CACHE).then((cache) => {
        console.log('🖼️ Mise en cache des images...');
        return cache.addAll(EXTERNAL_IMAGES);
      })
    ]).then(() => {
      console.log('✅ Service Worker installé avec succès !');
      // Forcer l'activation immédiate
      return self.skipWaiting();
    }).catch((error) => {
      console.error('❌ Erreur lors de l\'installation:', error);
    })
  );
});

// Activation du Service Worker
self.addEventListener('activate', (event) => {
  console.log('🔄 Service Worker: Activation en cours...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Supprimer les anciens caches
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            console.log('🗑️ Suppression de l\'ancien cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('✅ Service Worker activé !');
      // Prendre le contrôle immédiatement
      return self.clients.claim();
    })
  );
});

// Interception des requêtes réseau
self.addEventListener('fetch', (event) => {
  // Ignorer les requêtes non-HTTP
  if (!event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Si la ressource est en cache, la retourner
      if (cachedResponse) {
        console.log('📦 Ressource servie depuis le cache:', event.request.url);
        return cachedResponse;
      }

      // Sinon, faire la requête réseau
      return fetch(event.request).then((networkResponse) => {
        // Vérifier que la réponse est valide
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }

        // Cloner la réponse car elle ne peut être consommée qu'une fois
        const responseToCache = networkResponse.clone();

        // Mettre en cache les nouvelles ressources
        caches.open(DYNAMIC_CACHE).then((cache) => {
          // Mettre en cache seulement certains types de fichiers
          if (event.request.method === 'GET' && 
              (event.request.url.includes('.jpg') || 
               event.request.url.includes('.png') || 
               event.request.url.includes('.css') || 
               event.request.url.includes('.js'))) {
            cache.put(event.request, responseToCache);
            console.log('💾 Nouvelle ressource mise en cache:', event.request.url);
          }
        });

        return networkResponse;
      }).catch((error) => {
        console.log('🌐 Erreur réseau pour:', event.request.url);
        
        // Retourner une page hors ligne pour les pages HTML
        if (event.request.headers.get('accept').includes('text/html')) {
          return caches.match('/index.html');
        }
        
        // Retourner une image par défaut pour les images
        if (event.request.headers.get('accept').includes('image')) {
          return new Response('', {
            status: 200,
            statusText: 'OK',
            headers: {
              'Content-Type': 'image/svg+xml'
            }
          });
        }
        
        throw error;
      });
    })
  );
});

// Gestion des notifications push
self.addEventListener('push', (event) => {
  console.log('📬 Notification push reçue');
  
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification AfricaBonCoin',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/'
    },
    actions: [
      {
        action: 'open',
        title: 'Ouvrir',
        icon: '/icons/icon-72x72.png'
      },
      {
        action: 'close',
        title: 'Fermer'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('🌍 AfricaBonCoin', options)
  );
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', (event) => {
  console.log('🔔 Clic sur notification');
  
  event.notification.close();

  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/')
    );
  }
});

// Synchronisation en arrière-plan
self.addEventListener('sync', (event) => {
  console.log('🔄 Synchronisation en arrière-plan:', event.tag);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Ici on pourrait synchroniser les données hors ligne
      console.log('📡 Synchronisation des données...')
    );
  }
});

// Gestion des mises à jour
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('⚡ Mise à jour forcée du Service Worker');
    self.skipWaiting();
  }
});

// Nettoyage périodique du cache
function cleanupCache() {
  caches.open(DYNAMIC_CACHE).then((cache) => {
    cache.keys().then((keys) => {
      // Garder seulement les 50 dernières ressources
      if (keys.length > 50) {
        const keysToDelete = keys.slice(0, keys.length - 50);
        keysToDelete.forEach((key) => {
          cache.delete(key);
        });
        console.log('🧹 Cache nettoyé:', keysToDelete.length, 'éléments supprimés');
      }
    });
  });
}

// Nettoyer le cache toutes les heures
setInterval(cleanupCache, 60 * 60 * 1000);

console.log('🌍 Service Worker AfricaBonCoin chargé !');
console.log('📱 Version:', CACHE_NAME);
console.log('🚀 Prêt pour le mode hors ligne !');
