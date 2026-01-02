const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.log('No API KEY found in .env');
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        // For some versions, we might need to access the model manager differently or just try to instantiate and catch.
        // But let's try to assume we can just use the API if we had a method, but the SDK doesn't always expose listModels directly on the main class effortlessly in older versions. 
        // Actually, checking documentation or just trying a simple generation with a fallback.
        // But wait, the error said "Call ListModels to see the list of available models". This implies there is an API endpoint.
        // The Node SDK might not wrap it directly in `GoogleGenerativeAI` but it might be under a manager.
        // Let's try to use the raw fetch if unsure, or just try a standard known working model like 'gemini-1.0-pro'.

        console.log('Testing gemini-1.5-flash...');
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log('gemini-1.5-flash works!', await result.response.text());
    } catch (error) {
        console.error('gemini-1.5-flash failed:', error.message);
    }

    try {
        console.log('Testing gemini-pro...');
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log('gemini-pro works!', await result.response.text());
    } catch (error) {
        console.error('gemini-pro failed:', error.message);
    }

    try {
        console.log('Testing gemini-1.0-pro...');
        const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
        const result = await model.generateContent("Hello");
        console.log('gemini-1.0-pro works!', await result.response.text());
    } catch (error) {
        console.error('gemini-1.0-pro failed:', error.message);
    }
}

listModels();
