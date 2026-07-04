const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur');

const proteger = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.utilisateur = await Utilisateur.findById(decoded.userId).select('-motDePasse');
            next();
        } catch (error) {
            res.status(401);
            next(new Error('Non autorisé, jeton invalide'));
        }
    } else {
        res.status(401);
        next(new Error('Non autorisé, pas de jeton'));
    }
};

const admin = (req, res, next) => {
    if (req.utilisateur && req.utilisateur.role === 'admin') {
        next();
    } else {
        res.status(401);
        next(new Error('Non autorisé en tant qu\'administrateur'));
    }
};

module.exports = { proteger, admin };
