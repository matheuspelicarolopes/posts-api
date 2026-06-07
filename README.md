# 📝 Posts API

API REST para gerenciamento de postagens, desenvolvida com **Node.js**, **Express**, **Redis** (cache em memória) e **compression** (compressão HTTP).

---

## 🏗️ Arquitetura

```
posts-api/
├── server.js                  # Entrada da aplicação (HTTP listen)
├── .env                       # Variáveis de ambiente
├── .env.example               # Modelo de variáveis
└── src/
    ├── app.js                 # Configuração do Express
    ├── data/
    │   └── store.js           # Banco de dados em memória
    ├── routes/
    │   └── postRoutes.js      # Definição dos endpoints
    ├── controllers/
    │   └── postController.js  # Camada HTTP (req/res)
    ├── services/
    │   └── postService.js     # Lógica de negócio
    └── middlewares/
        ├── cache.js           # Cache Redis (express-redis-cache)
        └── errorHandler.js    # Tratamento centralizado de erros
```

**Separação de responsabilidades:**

| Camada       | Responsabilidade                                    |
|--------------|-----------------------------------------------------|
| Routes       | Mapeia URLs para controladores, aplica middlewares  |
| Controllers  | Recebe req/res, valida entrada, chama o serviço     |
| Services     | Lógica de negócio pura, sem conhecimento do Express |
| Middlewares  | Cache Redis, compressão, tratamento de erros        |
| Data/Store   | Persistência (em memória; substituível por MongoDB) |

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [Redis](https://redis.io/) v6 ou superior *(opcional — a API funciona sem ele)*

### Instalar Redis no Windows

```bash
# Opção 1: WSL2 (recomendado)
sudo apt update && sudo apt install redis-server
sudo service redis-server start

# Opção 2: Docker
docker run -d -p 6379:6379 --name redis redis:alpine
```

---

## 🚀 Como executar

### 1. Clone e instale as dependências

```bash
git clone <url-do-repositorio>
cd posts-api
npm install
```

### 2. Configure as variáveis de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

Edite o `.env` conforme necessário:

```env
PORT=3000
REDIS_HOST=localhost
REDIS_PORT=6379
CACHE_EXPIRE=300     # tempo de cache em segundos (padrão: 5 minutos)
```

### 3. Inicie o servidor

```bash
# Produção
npm start

# Desenvolvimento (com auto-reload via nodemon)
npm run dev
```

O servidor estará disponível em **http://localhost:3000**.

> **Sem Redis?** Sem problema. Se o Redis não estiver rodando, a API funciona normalmente sem cache — uma mensagem de aviso é exibida no console.

---

## 📡 Endpoints

### `GET /health`
Verifica se a API está no ar.

**Resposta:**
```json
{
  "success": true,
  "message": "API de Postagens funcionando normalmente.",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

### `POST /posts`
Cria uma nova postagem.

**Body (JSON):**
```json
{
  "titulo": "Meu primeiro post",
  "conteudo": "Conteúdo da postagem...",
  "autor": "Matheus"
}
```

**Resposta (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-gerado-automaticamente",
    "titulo": "Meu primeiro post",
    "conteudo": "Conteúdo da postagem...",
    "autor": "Matheus",
    "dataCriacao": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### `GET /posts`
Lista todas as postagens, ordenadas da mais recente para a mais antiga.

Cache: **120 segundos**

**Resposta (200):**
```json
{
  "success": true,
  "total": 2,
  "data": [ /* array de posts */ ]
}
```

---

### `GET /posts/:id`
Retorna uma postagem pelo ID.

Cache: **300 segundos**

**Resposta (200):**
```json
{
  "success": true,
  "data": { /* objeto do post */ }
}
```

**Resposta (404) — ID não encontrado:**
```json
{
  "success": false,
  "error": "Postagem com id \"xyz\" não encontrada."
}
```

---

### `GET /posts/search?q=termo`
Busca postagens por título **ou** autor (parcial, sem diferença de maiúsculas).

Cache: **60 segundos**

**Exemplo:** `GET /posts/search?q=node`

**Resposta (200):**
```json
{
  "success": true,
  "query": "node",
  "total": 1,
  "data": [ /* posts encontrados */ ]
}
```

---

## 🛡️ Validação e Erros

Todos os erros seguem o formato:

```json
{
  "success": false,
  "error": "Mensagem descritiva do erro."
}
```

| Código | Situação                                          |
|--------|---------------------------------------------------|
| 201    | Post criado com sucesso                           |
| 200    | Requisição bem-sucedida                           |
| 400    | Dados inválidos (campo obrigatório ausente, etc.) |
| 404    | Recurso não encontrado                            |
| 500    | Erro interno do servidor                          |

---

## ⚡ Otimizações

### Cache Redis (`express-redis-cache`)
- Armazena respostas dos endpoints GET em memória no Redis.
- Tempos configurados por rota: `/posts` (120s), `/posts/:id` (300s), `/search` (60s).
- **Fallback seguro:** se o Redis não estiver disponível, a API continua funcionando sem cache.

### Compressão HTTP (`compression`)
- Comprime automaticamente respostas com **gzip/deflate** para respostas acima de 1KB.
- Reduz o tamanho dos dados trafegados, melhorando o desempenho em redes lentas.

---

## 🧪 Testando com Insomnia / Postman

Importe a coleção abaixo ou crie manualmente as requisições:

| Método | URL                              | Body                                                                   |
|--------|----------------------------------|------------------------------------------------------------------------|
| GET    | http://localhost:3000/health     | —                                                                      |
| POST   | http://localhost:3000/posts      | `{"titulo":"Título","conteudo":"Texto","autor":"Autor"}`               |
| GET    | http://localhost:3000/posts      | —                                                                      |
| GET    | http://localhost:3000/posts/:id  | —                                                                      |
| GET    | http://localhost:3000/posts/search?q=termo | —                                                           |
