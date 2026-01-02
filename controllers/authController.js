const authController = {
    loginPage: (req, res) => {
        res.render('login');
    },

    login: (req, res) => {
        const { username, password } = req.body;
        if (username === 'admin' && password === 'admin123') {
            req.session.user = { username };
            res.redirect('/');
        } else {
            res.render('login', { error: 'Username atau Password salah!' });
        }
    },

    logout: (req, res) => {
        req.session.destroy(() => {
            res.redirect('/login');
        });
    }
};

module.exports = authController;
