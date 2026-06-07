// src/controllers/postController.js
// Camada de controlador: lida com req/res e delega ao serviço.
// Não contém lógica de negócio.

const postService = require('../services/postService');

/**
 * POST /posts
 * Cria uma nova postagem.
 */
function createPost(req, res, next) {
  try {
    const { titulo, conteudo, autor } = req.body;

    // Validação dos campos obrigatórios
    const erros = [];
    if (!titulo || titulo.trim() === '') erros.push('O campo "titulo" é obrigatório.');
    if (!conteudo || conteudo.trim() === '') erros.push('O campo "conteudo" é obrigatório.');
    if (!autor || autor.trim() === '') erros.push('O campo "autor" é obrigatório.');

    if (erros.length > 0) {
      const err = new Error(erros.join(' '));
      err.status = 400;
      return next(err);
    }

    const post = postService.createPost({ titulo, conteudo, autor });

    return res.status(201).json({
      success: true,
      data: post,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /posts
 * Lista todas as postagens.
 */
function getAllPosts(req, res, next) {
  try {
    const posts = postService.getAllPosts();

    return res.status(200).json({
      success: true,
      total: posts.length,
      data: posts,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /posts/:id
 * Retorna uma postagem pelo ID.
 */
function getPostById(req, res, next) {
  try {
    const { id } = req.params;
    const post = postService.getPostById(id);

    if (!post) {
      const err = new Error(`Postagem com id "${id}" não encontrada.`);
      err.status = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /posts/search?q=termo
 * Busca postagens por título ou autor.
 */
function searchPosts(req, res, next) {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      const err = new Error('O parâmetro de busca "q" é obrigatório.');
      err.status = 400;
      return next(err);
    }

    const posts = postService.searchPosts(q);

    return res.status(200).json({
      success: true,
      query: q,
      total: posts.length,
      data: posts,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  searchPosts,
};
