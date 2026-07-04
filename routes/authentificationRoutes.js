const express = require('express');
const router = express.Router();
const {
    inscrireUtilisateur,
    connecterUtilisateur,
    deconnecterUtilisateur,
    obtenirProfilUtilisateur
} = require('../controllers/authentificationController');
const { proteger } = require('../middlewares/authMiddleware');

router.post('/inscription', inscrireUtilisateur);
router.post('/connexion', connecterUtilisateur);
router.post('/deconnexion', deconnecterUtilisateur);
router.get('/profil', proteger, obtenirProfilUtilisateur);

module.exports = router;
