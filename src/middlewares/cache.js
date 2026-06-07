// src/middlewares/cache.js
// Configura o express-redis-cache. Se o Redis não estiver disponível,
// usa um fallback de passagem direta (sem cache) para não travar a API.

require('dotenv').config();

const expressRedisCache = require('express-redis-cache');

let cache;

try {
  cache = expressRedisCache({
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
    expire: Number(process.env.CACHE_EXPIRE) || 300, // 5 minutos
  });

  cache.on('error', (err) => {
    // Apenas loga — não derruba o servidor
    console.warn('[Cache] Redis indisponível, cache desativado:', err.message);
  });

  cache.on('connected', () => {
    console.log('[Cache] Conectado ao Redis com sucesso.');
  });
} catch (err) {
  console.warn('[Cache] Erro ao inicializar express-redis-cache:', err.message);
}

/**
 * Middleware de cache com fallback seguro.
 * Se o Redis não estiver conectado, passa direto para o próximo handler.
 */
function cacheMiddleware(duration) {
  return (req, res, next) => {
    if (!cache || !cache.connected) {
      return next();
    }
    return cache.route({ expire: duration || Number(process.env.CACHE_EXPIRE) || 300 })(req, res, next);
  };
}

module.exports = { cache, cacheMiddleware };
