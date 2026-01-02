const { db } = require('../config/database');

const Purchase = {
    getAll: (callback) => {
        db.all("SELECT pur.*, p.name FROM purchases pur JOIN products p ON pur.product_id = p.id ORDER BY created_at DESC", [], callback);
    },

    getById: (id, callback) => {
        db.get("SELECT * FROM purchases WHERE id = ?", [id], callback);
    },

    create: (productId, amount, callback) => {
        db.run("INSERT INTO purchases (product_id, amount, status) VALUES (?, ?, 'completed')", [productId, amount], callback);
    },

    cancel: (id, callback) => {
        db.run("UPDATE purchases SET status = 'cancelled' WHERE id = ?", [id], callback);
    }
};

module.exports = Purchase;
