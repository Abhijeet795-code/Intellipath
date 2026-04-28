// File: backend/services/geminiService.js

const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// Initialize the Google Generative AI client with your API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates content using the Gemini model.
 * @param {string} prompt - The text prompt to send to the AI.
 * @returns {Promise<string>} The generated text response.
 */
async function generateContent(prompt) {
    try {
        // For text-only input, use an up-to-date model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" }); // <-- This is the updated line
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        return text;
    } catch (error) {
        console.error('Error generating content with Gemini:', error);
        throw new Error('Failed to generate content from AI service.');
    }
}

module.exports = { generateContent };