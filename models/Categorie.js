const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: [true, 'Le nom de la catégorie est requis'],
        unique: true,
        trim: true
    },
    description: {
        type: String
    }
}, {
    timestamps: true
});

const Categorie = mongoose.model('Categorie', categorieSchema);
module.exports = Categorie;
