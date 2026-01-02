const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
console.log('Reading .env from:', envPath);

try {
    const rawBuffer = fs.readFileSync(envPath);
    console.log('Raw buffer length:', rawBuffer.length);
    console.log('First 20 bytes:', rawBuffer.subarray(0, 20));
    console.log('Hex representation:', rawBuffer.subarray(0, 20).toString('hex'));

    const result = dotenv.config();
    console.log('Dotenv parsed result:', result);

    if (result.error) {
        console.error('Dotenv error:', result.error);
    }

    console.log('process.env.GEMINI_API_KEY:', process.env.GEMINI_API_KEY);

} catch (err) {
    console.error('File read error:', err);
}
