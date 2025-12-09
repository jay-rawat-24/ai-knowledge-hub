import express from 'express';
import { createArticle, getArticles, getArticleById, updateArticle, deleteArticle } from '../controllers/articleController';
import { authenticate } from '../middleware/auth';

const router = express.Router();

router.post('/', authenticate, createArticle);
router.get('/', getArticles);
router.get('/:id', getArticleById);
router.put('/:id', authenticate, updateArticle);
router.delete('/:id', authenticate, deleteArticle);

export default router;