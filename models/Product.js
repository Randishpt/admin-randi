const { db } = require('../config/database');

const Product = {
    getAllWithStock: (callback) => {
        const query = `
            SELECT p.*, s.quantity, 
            (SELECT COUNT(*) FROM purchases WHERE product_id = p.id AND status = 'pending') as active_orders
            FROM products p 
            JOIN stock s ON p.id = s.product_id`;
        db.all(query, [], callback);
    },

    updateStock: (productId, amount, callback) => {
        // Decrease stock
        db.run("UPDATE stock SET quantity = quantity - ? WHERE product_id = ?", [amount, productId], callback);
    },

    restoreStock: (productId, amount, callback) => {
        // Increase stock
        db.run("UPDATE stock SET quantity = quantity + ? WHERE product_id = ?", [amount, productId], callback);
    }
};

module.exports = Product;
