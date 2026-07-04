const Categorie = require('../models/Categorie');

// @desc    Récupérer toutes les catégories
// @route   GET /api/categories
// @access  Public
const obtenirCategories = async (req, res, next) => {
    try {
        const categories = await Categorie.find({});
        res.json(categories);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenirCategories
};
