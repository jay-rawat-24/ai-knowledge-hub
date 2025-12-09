import { Request, Response } from 'express';
import Article from '../models/Article';
import { summarizeArticle } from '../services/llmService';

// Create a new article
export const createArticle = async (req: Request, res: Response) => {
    try {
        const articleData = req.body;
        const article = new Article(articleData);
        await article.save();
        res.status(201).json(article);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all articles
export const getArticles = async (req: Request, res: Response) => {
    try {
        const articles = await Article.find();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single article by ID
export const getArticleById = async (req: Request, res: Response) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update an article by ID
export const updateArticle = async (req: Request, res: Response) => {
    try {
        const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete an article by ID
export const deleteArticle = async (req: Request, res: Response) => {
    try {
        const article = await Article.findByIdAndDelete(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Summarize an article
export const summarizeArticleById = async (req: Request, res: Response) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        const summary = await summarizeArticle(article.content);
        res.status(200).json({ summary });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};