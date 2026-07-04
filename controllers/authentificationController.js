const Utilisateur = require('../models/Utilisateur');
const generateToken = require('../utils/generateToken');

// @desc    Inscrire un nouvel utilisateur
// @route   POST /api/authentification/inscription
// @access  Public
const inscrireUtilisateur = async (req, res, next) => {
    try {
        const { prenom, nom, email, motDePasse, telephone } = req.body;

        const utilisateurExiste = await Utilisateur.findOne({ email });

        if (utilisateurExiste) {
            res.status(400);
            throw new Error('Cet utilisateur existe déjà');
        }

        const utilisateur = await Utilisateur.create({
            prenom,
            nom,
            email,
            motDePasse,
            telephone
        });

        if (utilisateur) {
            const token = generateToken(res, utilisateur._id);
            res.status(201).json({
                _id: utilisateur._id,
                prenom: utilisateur.prenom,
                nom: utilisateur.nom,
                email: utilisateur.email,
                role: utilisateur.role,
                token
            });
        } else {
            res.status(400);
            throw new Error('Données utilisateur invalides');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Authentifier l'utilisateur & obtenir le token
// @route   POST /api/authentification/connexion
// @access  Public
const connecterUtilisateur = async (req, res, next) => {
    try {
        const { email, motDePasse } = req.body;

        const utilisateur = await Utilisateur.findOne({ email });

        if (utilisateur && (await utilisateur.verifierMotDePasse(motDePasse))) {
            const token = generateToken(res, utilisateur._id);
            res.json({
                _id: utilisateur._id,
                prenom: utilisateur.prenom,
                nom: utilisateur.nom,
                email: utilisateur.email,
                role: utilisateur.role,
                token
            });
        } else {
            res.status(401);
            throw new Error('Email ou mot de passe invalide');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Déconnecter l'utilisateur / effacer le cookie
// @route   POST /api/authentification/deconnexion
// @access  Public
const deconnecterUtilisateur = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({ message: 'Déconnecté avec succès' });
};

// @desc    Obtenir le profil utilisateur
// @route   GET /api/authentification/profil
// @access  Private
const obtenirProfilUtilisateur = async (req, res, next) => {
    try {
        const utilisateur = await Utilisateur.findById(req.utilisateur._id).select('-motDePasse');

        if (utilisateur) {
            res.json(utilisateur);
        } else {
            res.status(404);
            throw new Error('Utilisateur non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    inscrireUtilisateur,
    connecterUtilisateur,
    deconnecterUtilisateur,
    obtenirProfilUtilisateur
};
