import React, { useEffect, useState } from 'react';
import { fetchArticles } from '../services/api';

const Dashboard = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const loadArticles = async () => {
            try {
                const data = await fetchArticles();
                setArticles(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadArticles();
    }, []);

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h1>Article Dashboard</h1>
            <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {loading && <p>Loading articles...</p>}
            {error && <p>Error: {error}</p>}
            <ul>
                {filteredArticles.map(article => (
                    <li key={article.id}>
                        <h2>{article.title}</h2>
                        <p>{article.summary}</p>
                        <p>Tags: {article.tags.join(', ')}</p>
                        <p>Created by: {article.createdBy}</p>
                        {/* Add edit and delete buttons here based on user roles */}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;