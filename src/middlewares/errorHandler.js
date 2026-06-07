// src/middlewares/errorHandler.js
// Middleware centralizado de tratamento de erros.

/**
 * Captura erros lançados por qualquer controlador/serviço e
 * retorna uma resposta JSON padronizada.
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Erro interno do servidor.';

  console.error(`[Erro ${status}] ${req.method} ${req.originalUrl} — ${message}`);

  res.status(status).json({
    success: false,
    error: message,
  });
}

module.exports = errorHandler;
