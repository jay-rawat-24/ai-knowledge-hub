import axios from 'axios';

const LLM_API_URL = process.env.LLM_API_URL;
const LLM_API_KEY = process.env.LLM_API_KEY;

export const summarizeArticle = async (articleContent: string): Promise<string> => {
    try {
        const response = await axios.post(
            `${LLM_API_URL}/summarize`,
            { content: articleContent },
            {
                headers: {
                    'Authorization': `Bearer ${LLM_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data.summary;
    } catch (error) {
        console.error('Error summarizing article:', error);
        throw new Error('Failed to summarize article');
    }
};