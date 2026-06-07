// src/services/postService.js
// Camada de serviço: toda lógica de negócio fica aqui.
// Os controladores apenas chamam estes métodos.

const { v4: uuidv4 } = require('uuid');
const store = require('../data/store');

/**
 * Cria uma nova postagem.
 * @param {Object} data - { titulo, conteudo, autor }
 * @returns {Object} Post criado
 */
function createPost({ titulo, conteudo, autor }) {
  const post = {
    id: uuidv4(),
    titulo: titulo.trim(),
    conteudo: conteudo.trim(),
    autor: autor.trim(),
    dataCriacao: new Date().toISOString(),
  };

  store.posts.push(post);
  return post;
}

/**
 * Retorna todas as postagens (mais recentes primeiro).
 * @returns {Array}
 */
function getAllPosts() {
  return [...store.posts].sort(
    (a, b) => new Date(b.dataCriacao) - new Date(a.dataCriacao)
  );
}

/**
 * Busca uma postagem pelo ID.
 * @param {string} id
 * @returns {Object|null}
 */
function getPostById(id) {
  return store.posts.find((p) => p.id === id) || null;
}

/**
 * Busca postagens por título ou autor (case-insensitive, busca parcial).
 * @param {string} query - Termo de busca
 * @returns {Array}
 */
function searchPosts(query) {
  if (!query || query.trim() === '') return [];

  const term = query.trim().toLowerCase();

  return store.posts.filter(
    (p) =>
      p.titulo.toLowerCase().includes(term) ||
      p.autor.toLowerCase().includes(term)
  );
}

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  searchPosts,
};
