const express = require('express');
const router = express.Router();
const { obtenirCategories } = require('../controllers/categorieController');

router.route('/').get(obtenirCategories);

module.exports = router;
