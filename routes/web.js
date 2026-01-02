const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const shopController = require('../controllers/shopController');
const chatController = require('../controllers/chatController');

// Middleware Auth
const requireAuth = (req, res, next) => {
    if (req.session && req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
};

// Auth Routes
router.get('/login', authController.loginPage);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// Shop Routes (Protected)
router.get('/', requireAuth, shopController.dashboard);
router.post('/buy', requireAuth, shopController.buy);
router.post('/cancel/:id', requireAuth, shopController.cancel);

// API Routes
router.post('/api/chat', chatController.handleChat);

module.exports = router;
