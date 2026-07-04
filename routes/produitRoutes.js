const express = require('express');
const router = express.Router();
const { obtenirProduits, obtenirProduitParId } = require('../controllers/produitController');

router.route('/').get(obtenirProduits);
router.route('/:id').get(obtenirProduitParId);

module.exports = router;
