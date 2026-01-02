const { GoogleGenerativeAI } = require('@google/generative-ai');

const chatController = {
    handleChat: async (req, res) => {
        const { message } = req.body;

        try {
            // Ambil API Key dan bersihkan spasi
            const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : "";

            // Cek apakah Key kosong atau Mode Simulasi
            if (!apiKey || apiKey === 'SIMULATION_MODE' || apiKey.includes('Tempel_Kunci')) {
                return res.json({ response: "✨ [Mode Simulasi] Halo! Saya Estetika Bot (Offline). Mohon masukkan API Key untuk mode Online." });
            }

            // Inisialisasi Google AI
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" });

            // Prompt yang Friendly & Ceria 🌟
            const prompt = `Kamu adalah 'Estetika Bot', asisten virtual toko furniture 'Estetika Home' yang sangat ramah, ceria, dan membantu.
            Gunakan bahasa yang santai tapi sopan, dan sering gunakan emoji yang relevan. 🌟
            
            Konteks Toko:
            - Kami menjual furniture berkualitas tinggi (Sofa, Meja, Kursi, dll).
            - Stock selalu update di dashboard.
            - Harga bisa dilihat di tabel.
            
            User bertanya: ${message}
            
            Jawablah dengan antusias! 😊`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            res.json({ response: text });

        } catch (error) {
            console.error('Chat Error:', error.message);

            // DETEKSI ERROR SPESIFIK AGAR USER PAHAM
            let reply = "Maaf, ada gangguan teknis. ";

            if (error.message.includes('API key not valid')) {
                reply = "⚠️ ERROR: API Key yang dimasukkan SALAH/TIDAK VALID. Mohon cek file .env Anda.";
            } else if (error.message.includes('fetch failed')) {
                reply = "⚠️ ERROR: Tidak ada koneksi internet. Cek wifi Anda.";
            } else {
                reply = `⚠️ ERROR: ${error.message}`;
            }

            return res.json({ response: reply });
        }
    }
};

module.exports = chatController;
