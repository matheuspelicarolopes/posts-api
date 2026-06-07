// src/app.js
// Configura e exporta o app Express (sem fazer listen).
// Separar do server.js facilita testes unitários.

require('dotenv').config();

const express = require('express');
const compression = require('compression');
const postRoutes = require('./routes/postRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ─── Middlewares Globais ────────────────────────────────────────────────────

/**
 * compression: comprime automaticamente respostas JSON/texto com gzip/deflate.
 * O threshold padrão é 1KB — respostas menores não são comprimidas.
 */
app.use(compression());

/** Parse de JSON no body das requisições */
app.use(express.json());

// ─── Rota de health check ───────────────────────────────────────────────────

/**
 * @route   GET /health
 * @desc    Verifica se a API está no ar
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API de Postagens funcionando normalmente.',
    timestamp: new Date().toISOString(),
  });
});

// ─── Rotas da API ───────────────────────────────────────────────────────────

app.use('/posts', postRoutes);

// ─── Rota não encontrada (404) ──────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Rota "${req.method} ${req.originalUrl}" não encontrada.`,
  });
});

// ─── Middleware de Erros (deve ser o último) ────────────────────────────────

app.use(errorHandler);

module.exports = app;
