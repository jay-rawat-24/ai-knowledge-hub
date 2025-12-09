import React from 'react';

interface ArticleProps {
    title: string;
    content: string;
    tags: string[];
    summary: string;
    createdBy: string;
    onEdit?: () => void;
    onDelete?: () => void;
}

const Article: React.FC<ArticleProps> = ({ title, content, tags, summary, createdBy, onEdit, onDelete }) => {
    return (
        <div className="article">
            <h2>{title}</h2>
            <p>{summary}</p>
            <div className="content">{content}</div>
            <div className="metadata">
                <span>Tags: {tags.join(', ')}</span>
                <span>Author: {createdBy}</span>
            </div>
            <div className="actions">
                {onEdit && <button onClick={onEdit}>Edit</button>}
                {onDelete && <button onClick={onDelete}>Delete</button>}
            </div>
        </div>
    );
};

export default Article;