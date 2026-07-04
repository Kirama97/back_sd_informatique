require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Categorie = require('../models/Categorie');
const Produit = require('../models/Produit');
const { categories, produits } = require('./mockData');

const importerDonnees = async () => {
    try {
        await connectDB();

        await Produit.deleteMany();
        await Categorie.deleteMany();

        // Insérer les catégories
        const categoriesCreees = await Categorie.insertMany(categories);

        // Mappage des catégories par nom pour recherche facile
        const mapCategorie = {};
        categoriesCreees.forEach(cat => {
            mapCategorie[cat.nom] = cat._id;
        });

        // Mettre à jour les produits avec l'ObjectId de la catégorie
        const produitsAInserer = produits.map(produit => {
            const nomCategorie = produit.nomCategorie;
            delete produit.nomCategorie;
            return {
                ...produit,
                categorie: mapCategorie[nomCategorie]
            };
        });

        await Produit.insertMany(produitsAInserer);

        console.log('Données importées avec succès !');
        process.exit();
    } catch (erreur) {
        console.error(`${erreur}`);
        process.exit(1);
    }
};

const detruireDonnees = async () => {
    try {
        await connectDB();
        await Produit.deleteMany();
        await Categorie.deleteMany();
        console.log('Données détruites avec succès !');
        process.exit();
    } catch (erreur) {
        console.error(`${erreur}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    detruireDonnees();
} else {
    importerDonnees();
}
