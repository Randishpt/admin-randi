const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
require('dotenv').config();

async function testModel(modelName) {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: modelName });

    fs.appendFileSync('test_results.txt', `Testing ${modelName}...\n`);
    try {
        const result = await model.generateContent("Test");
        fs.appendFileSync('test_results.txt', `✅ ${modelName} SUCCESS: ${result.response.text()}\n`);
    } catch (error) {
        fs.appendFileSync('test_results.txt', `❌ ${modelName} FAILED: ${error.message}\n`);
    }
}

async function runTests() {
    fs.writeFileSync('test_results.txt', 'STARTING TESTS\n');
    await testModel("gemini-2.0-flash-lite");
    await testModel("gemini-flash-latest");
    await testModel("gemini-1.5-flash"); // Just in case
}

runTests();
