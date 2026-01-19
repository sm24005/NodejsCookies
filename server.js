const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

const USER_DATA = { username: "admin", password: "123" };

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === USER_DATA.username && password === USER_DATA.password) {
        res.cookie('session_token', 'valid_seguro_123', { httpOnly: true, secure: false, maxAge: 3600000, sameSite: 'Lax' });
        return res.send("Login exitoso. El navegador ha guardado tu cookie.");
    }
    res.status(401).send("Credenciales inválidas.");
});

const authenticate = (req, res, next) => {
    const token = req.cookies.session_token;
    if (token === 'valid_seguro_123') {
        next();
    } else {
        res.status(403).send("Acceso denegado. Debes iniciar sesión primero.");
    }
};

app.get('/dashboard', authenticate, (req, res) => {
    res.send("Bienvenido al panel de control. Solo tú puedes ver esto porque tienes la cookie.");
});

app.get('/logout', (req, res) => {
    res.clearCookie('session_token');
    res.send("Has cerrado sesión correctamente y la cookie ha sido eliminada.");
});

app.get('/home', (req, res) => {
    res.send("Esta es la página de inicio, no necesitas iniciar sesión para ver esto. ¡Es pública para todo el mundo!");
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

