const https = require('https');

const apiKey = 'AIzaSyBZux5R1ryfciSlsnk_wYi2gyxybDQoxG4';
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.models) {
                console.log("AVAILABLE MODELS:");
                json.models.forEach(m => console.log(m.name));
            } else {
                console.log("ERROR RESPONSE:", JSON.stringify(json, null, 2));
            }
        } catch (e) {
            console.error("PARSE ERROR:", e.message);
            console.log("RAW DATA:", data);
        }
    });
}).on('error', (e) => {
    console.error("REQUEST ERROR:", e.message);
});
