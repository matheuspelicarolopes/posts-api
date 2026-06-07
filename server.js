// server.js
// Ponto de entrada da aplicação. Apenas inicializa o servidor HTTP.

require('dotenv').config();

const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n╔══════════════════════════════════════════╗`);
  console.log(`║      API de Postagens — Rodando!         ║`);
  console.log(`╠══════════════════════════════════════════╣`);
  console.log(`║  URL:    http://localhost:${PORT}           ║`);
  console.log(`║  Health: http://localhost:${PORT}/health    ║`);
  console.log(`╚══════════════════════════════════════════╝\n`);
});
