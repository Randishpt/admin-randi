const Product = require('../models/Product');
const Purchase = require('../models/Purchase');

const shopController = {
    dashboard: (req, res) => {
        Product.getAllWithStock((err, products) => {
            if (err) console.error(err);
            Purchase.getAll((err, purchases) => {
                if (err) console.error(err);
                res.render('index', { products, purchases, user: req.session.user });
            });
        });
    },

    buy: (req, res) => {
        const { product_id, amount } = req.body;
        Product.updateStock(product_id, amount, (err) => {
            if (err) return res.send("Error updating stock");
            Purchase.create(product_id, amount, (err) => {
                if (err) return res.send("Error recording purchase");
                res.redirect('/?msg=purchase_success');
            });
        });
    },

    cancel: (req, res) => {
        const id = req.params.id;
        Purchase.getById(id, (err, purchase) => {
            if (purchase && purchase.status !== 'cancelled') {
                Product.restoreStock(purchase.product_id, purchase.amount, () => {
                    Purchase.cancel(id, () => {
                        res.redirect('/?msg=cancel_success');
                    });
                });
            } else {
                res.redirect('/');
            }
        });
    }
};

module.exports = shopController;
