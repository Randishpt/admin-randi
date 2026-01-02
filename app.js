require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const { initDatabase } = require('./config/database');
const routes = require('./routes/web');

const app = express();

// Initialize Database
initDatabase();

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secret_key_furniture_store',
    resave: false,
    saveUninitialized: true
}));

// Routes
app.use('/', routes);

// Start Server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
