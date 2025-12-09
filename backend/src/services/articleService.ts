import { Article } from '../models/Article';
import { LLMService } from './llmService';

export const createArticle = async (articleData) => {
    const article = new Article(articleData);
    await article.save();
    return article;
};

export const getArticleById = async (id) => {
    return await Article.findById(id);
};

export const updateArticle = async (id, articleData) => {
    return await Article.findByIdAndUpdate(id, articleData, { new: true });
};

export const deleteArticle = async (id) => {
    return await Article.findByIdAndDelete(id);
};

export const summarizeArticle = async (id) => {
    const article = await getArticleById(id);
    if (!article) {
        throw new Error('Article not found');
    }
    return await LLMService.summarize(article.content);
};

export const getAllArticles = async () => {
    return await Article.find();
};