const Produit = require('../models/Produit');

// @desc    Récupérer tous les produits
// @route   GET /api/produits
// @access  Public
const obtenirProduits = async (req, res, next) => {
    try {
        const taillePage = 10;
        const page = Number(req.query.numeroPage) || 1;

        const motCle = req.query.motCle
            ? {
                  nom: {
                      $regex: req.query.motCle,
                      $options: 'i',
                  },
              }
            : {};

        const filtreCategorie = req.query.categorie ? { categorie: req.query.categorie } : {};

        const total = await Produit.countDocuments({ ...motCle, ...filtreCategorie });
        const produits = await Produit.find({ ...motCle, ...filtreCategorie })
            .populate('categorie', 'nom')
            .limit(taillePage)
            .skip(taillePage * (page - 1));

        res.json({ produits, page, pages: Math.ceil(total / taillePage) });
    } catch (error) {
        next(error);
    }
};

// @desc    Récupérer un seul produit
// @route   GET /api/produits/:id
// @access  Public
const obtenirProduitParId = async (req, res, next) => {
    try {
        const produit = await Produit.findById(req.params.id).populate('categorie', 'nom');

        if (produit) {
            res.json(produit);
        } else {
            res.status(404);
            throw new Error('Produit non trouvé');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenirProduits,
    obtenirProduitParId
};
