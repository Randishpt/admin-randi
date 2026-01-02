const https = require('https');
const fs = require('fs');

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
                const names = json.models.map(m => m.name).join('\n');
                fs.writeFileSync('models_list.txt', names);
                console.log("Written to models_list.txt");
            } else {
                fs.writeFileSync('models_list.txt', "ERROR: " + JSON.stringify(json, null, 2));
            }
        } catch (e) {
            fs.writeFileSync('models_list.txt', "PARSE ERROR: " + e.message + "\nDATA: " + data);
        }
    });
}).on('error', (e) => {
    fs.writeFileSync('models_list.txt', "REQUEST ERROR: " + e.message);
});
