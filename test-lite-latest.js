const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
require('dotenv').config();

async function testModel(modelName) {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: modelName });

    fs.appendFileSync('test_results_lite_latest.txt', `Testing ${modelName}...\n`);
    try {
        const result = await model.generateContent("Test");
        fs.appendFileSync('test_results_lite_latest.txt', `✅ ${modelName} SUCCESS: ${result.response.text()}\n`);
    } catch (error) {
        fs.appendFileSync('test_results_lite_latest.txt', `❌ ${modelName} FAILED: ${error.message}\n`);
    }
}

async function runTests() {
    fs.writeFileSync('test_results_lite_latest.txt', 'STARTING LITE LATEST TESTS\n');
    await testModel("gemini-flash-lite-latest");
}

runTests();
