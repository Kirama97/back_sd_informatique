const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: [true, 'Le nom du produit est requis'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'La description du produit est requise']
    },
    categorie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categorie',
        required: true
    },
    marque: {
        type: String,
        required: [true, 'La marque est requise']
    },
    images: [{
        type: String,
        required: true
    }],
    prix: {
        type: Number,
        required: [true, 'Le prix est requis'],
        min: [0, 'Le prix ne peut pas être négatif']
    },
    prixPromotionnel: {
        type: Number,
        min: 0
    },
    stock: {
        type: Number,
        required: [true, 'Le stock est requis'],
        min: 0,
        default: 0
    },
    specifications: [{
        cle: String,
        valeur: String
    }],
    note: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    nombreAvis: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Produit = mongoose.model('Produit', produitSchema);
module.exports = Produit;
