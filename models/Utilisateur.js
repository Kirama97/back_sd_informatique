const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const adresseSchema = new mongoose.Schema({
    rue: { type: String },
    ville: { type: String },
    codePostal: { type: String },
    pays: { type: String }
});

const utilisateurSchema = new mongoose.Schema({
    prenom: {
        type: String,
        required: [true, 'Le prénom est requis'],
        trim: true
    },
    nom: {
        type: String,
        required: [true, 'Le nom est requis'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'L\'email est requis'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir un email valide']
    },
    telephone: {
        type: String,
        trim: true
    },
    motDePasse: {
        type: String,
        required: [true, 'Le mot de passe est requis'],
        minlength: [6, 'Le mot de passe doit contenir au moins 6 caractères']
    },
    role: {
        type: String,
        enum: ['client', 'admin'],
        default: 'client'
    },
    avatar: {
        type: String,
        default: 'default-avatar.png'
    },
    adresse: adresseSchema,
    listeDeSouhaits: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Produit'
    }],
    panier: [{
        produit: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Produit'
        },
        quantite: {
            type: Number,
            default: 1
        }
    }]
}, {
    timestamps: true
});

// Hasher le mot de passe avant de sauvegarder
utilisateurSchema.pre('save', async function(next) {
    if (!this.isModified('motDePasse')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.motDePasse = await bcrypt.hash(this.motDePasse, salt);
});

// Vérifier le mot de passe
utilisateurSchema.methods.verifierMotDePasse = async function(motDePasseSaisi) {
    return await bcrypt.compare(motDePasseSaisi, this.motDePasse);
};

const Utilisateur = mongoose.model('Utilisateur', utilisateurSchema);
module.exports = Utilisateur;
