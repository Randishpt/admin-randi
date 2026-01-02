const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'database_furniture.sqlite');
const db = new sqlite3.Database(dbPath);

const initDatabase = () => {
    db.serialize(() => {
        // 1. Create Tables
        db.run("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT, price REAL)");
        db.run("CREATE TABLE IF NOT EXISTS stock (product_id INTEGER, quantity INTEGER, FOREIGN KEY(product_id) REFERENCES products(id))");
        db.run("CREATE TABLE IF NOT EXISTS purchases (id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER, amount INTEGER, status TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)");

        // 2. Seed 10 Products (If empty)
        db.get("SELECT count(*) as count FROM products", (err, row) => {
            if (err) console.error(err);
            if (row && row.count === 0) {
                console.log("Seeding Database...");
                const stmt = db.prepare("INSERT INTO products (name, price) VALUES (?, ?)");
                const furnitureItems = [
                    { name: "Sofa Minimalis 3 Seater", price: 4500000 },
                    { name: "Meja Makan Kayu Jati", price: 3200000 },
                    { name: "Kursi Kerja Ergonomis", price: 1250000 },
                    { name: "Lemari Pakaian 3 Pintu", price: 2800000 },
                    { name: "Rak Buku Industrial", price: 950000 },
                    { name: "Bed Frame Queen Size", price: 3500000 },
                    { name: "Coffee Table Marmer", price: 1800000 },
                    { name: "Kabinet TV Modern", price: 1600000 },
                    { name: "Lampu Gantung Nordic", price: 450000 },
                    { name: "Cermin Dinding Full Body", price: 650000 }
                ];

                furnitureItems.forEach(item => {
                    stmt.run(item.name, item.price);
                });
                stmt.finalize();

                // Seed Initial Stock
                for (let i = 1; i <= 10; i++) {
                    db.run("INSERT INTO stock (product_id, quantity) VALUES (?, ?)", [i, 50]);
                }
            }
        });
    });
};

module.exports = { db, initDatabase };
