const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');

try {
    // Read as UTF-16LE (which handles the BOM usually, or we strip it)
    // The hex dump showed ff fe, which is standard LE BOM.
    let content = fs.readFileSync(envPath, 'utf16le');

    // Sometimes readFileSync with encoding might keep the BOM character at the start if inconsistent.
    // UTF-16LE BOM is \uFEFF when decoded.
    if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
    }

    // Trim whitespace just in case
    content = content.trim();

    // Write back as UTF-8
    fs.writeFileSync(envPath, content, 'utf8');
    console.log('Successfully converted .env to UTF-8.');
    console.log('New content preview:', content.substring(0, 50));

} catch (err) {
    console.error('Error fixing encoding:', err);
}
