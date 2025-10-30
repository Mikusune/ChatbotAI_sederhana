const express = require('express');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Check for API Key
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.error('FATAL ERROR: API_KEY is not defined in your .env file.');
    console.error('Please create a .env file and add your API_KEY.');
    process.exit(1); // Stop the server if the key is missing
}

const genAI = new GoogleGenerativeAI(apiKey);

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/chat', async (req, res) => {
    try {
        const userInput = req.body.message;
        if (!userInput) {
            return res.status(400).json({ error: 'Bad Request: No message provided.' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        const result = await model.generateContent(userInput);
        const response = await result.response;
        const text = response.text();
        res.json({ message: text });
    } catch (error) {
        console.error('Error during API call:', error);
        res.status(500).json({ error: 'Failed to get a response from the AI. Please check the server logs for more details.' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
