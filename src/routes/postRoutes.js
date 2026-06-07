// src/routes/postRoutes.js
// Define todos os endpoints do recurso "posts".
// O cache é aplicado apenas nos GETs (operações de leitura).

const { Router } = require('express');
const postController = require('../controllers/postController');
const { cacheMiddleware } = require('../middlewares/cache');

const router = Router();

/**
 * @route   GET /posts/search?q=termo
 * @desc    Busca postagens por título ou autor
 * @access  Public
 * @cache   60 segundos
 *
 * ATENÇÃO: Esta rota deve vir ANTES de /posts/:id para evitar que
 * Express interprete "search" como um :id.
 */
router.get('/search', cacheMiddleware(60), postController.searchPosts);

/**
 * @route   POST /posts
 * @desc    Cria uma nova postagem
 * @access  Public
 * @body    { titulo: string, conteudo: string, autor: string }
 */
router.post('/', postController.createPost);

/**
 * @route   GET /posts
 * @desc    Lista todas as postagens (ordenadas por data, mais recente primeiro)
 * @access  Public
 * @cache   120 segundos
 */
router.get('/', cacheMiddleware(120), postController.getAllPosts);

/**
 * @route   GET /posts/:id
 * @desc    Retorna uma postagem pelo ID
 * @access  Public
 * @cache   300 segundos
 */
router.get('/:id', cacheMiddleware(300), postController.getPostById);

module.exports = router;
