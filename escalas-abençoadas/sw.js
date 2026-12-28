// Service Worker para PWA Escalas Abençoadas
const CACHE_NAME = 'escalas-abençoadas-v1';

// Arquivos a serem cacheados
const STATIC_CACHE_FILES = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/escalas-abençoadas.json',
    '/manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache inicial criado:', CACHE_NAME);
                return cache.addAll(STATIC_CACHE_FILES);
            })
            .catch(error => {
                console.error('Erro ao criar cache:', error);
            })
    );
    // Força o novo Service Worker a ser ativado
    self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Removendo cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Claim todas as abas
    self.clients.claim();
});

// Estratégia de cache-first para recursos estáticos
self.addEventListener('fetch', event => {
    // Para arquivos JSON, usamos network-first para sempre pegar a versão mais recente
    if (event.request.url.includes('escalas-abençoadas.json')) {
        event.respondWith(this.networkFirst(event.request));
        return;
    }

    // Para outros recursos, usamos cache-first
    event.respondWith(this.cacheFirst(event.request));
});

// Estratégia cache-first
cacheFirst(eventRequest) {
    return caches.match(eventRequest)
        .then(response => {
            if (response) {
                return response;
            }
            return fetch(eventRequest)
                .then(response => {
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }

                    // Clona a resposta
                    const responseToCache = response.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => {
                            cache.put(eventRequest, responseToCache);
                        });

                    return response;
                })
                .catch(error => {
                    console.error('Erro ao buscar:', error);
                    return new Response('Serviço indisponível', {
                        status: 503,
                        statusText: 'Service Unavailable',
                        headers: new Headers({
                            'Content-Type': 'text/plain'
                        })
                    });
                });
        });
}

// Estratégia network-first para dados dinâmicos
networkFirst(eventRequest) {
    return fetch(eventRequest)
        .then(response => {
            if (!response || response.status !== 200) {
                throw new Error('Network response was not ok');
            }

            // Atualiza o cache
            caches.open(CACHE_NAME)
                .then(cache => {
                    cache.put(eventRequest, response.clone());
                });

            return response;
        })
        .catch(error => {
            console.error('Erro na rede:', error);
            // Tenta buscar no cache
            return caches.match(eventRequest);
        });
}

// Manejador de mensagens
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
