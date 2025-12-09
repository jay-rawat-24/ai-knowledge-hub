import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL as needed

// User authentication
export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData);
    return response.data;
};

// Article CRUD operations
export const fetchArticles = async () => {
    const response = await axios.get(`${API_URL}/articles`);
    return response.data;
};

export const fetchArticleById = async (id) => {
    const response = await axios.get(`${API_URL}/articles/${id}`);
    return response.data;
};

export const createArticle = async (articleData) => {
    const response = await axios.post(`${API_URL}/articles`, articleData);
    return response.data;
};

export const updateArticle = async (id, articleData) => {
    const response = await axios.put(`${API_URL}/articles/${id}`, articleData);
    return response.data;
};

export const deleteArticle = async (id) => {
    const response = await axios.delete(`${API_URL}/articles/${id}`);
    return response.data;
};