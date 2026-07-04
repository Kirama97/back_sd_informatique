const categories = [
  { nom: 'telephone', description: 'Smartphones et téléphones portables' },
  { nom: 'ordinateur', description: 'Ordinateurs portables et de bureau' },
  { nom: 'accessoire telephone', description: 'Coques, films, chargeurs pour téléphones' },
  { nom: 'accessoire ordinateur', description: 'Claviers, souris, écrans' },
  { nom: 'materiel audio', description: 'Écouteurs, casques, enceintes' },
  { nom: 'camera', description: 'Appareils photo et caméras de surveillance' }
];

const produits = [
  // Téléphones
  {
    nom: 'iPhone 15 Pro Max',
    description: 'Le dernier iPhone avec puce A17 Pro et design en titane.',
    nomCategorie: 'telephone',
    marque: 'Apple',
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800'],
    prix: 1479.99,
    stock: 15,
    specifications: [{ cle: 'Écran', valeur: '6.7" OLED' }, { cle: 'Stockage', valeur: '256 Go' }]
  },
  {
    nom: 'Samsung Galaxy S24 Ultra',
    description: 'Smartphone Android premium avec Galaxy AI et stylet S Pen intégré.',
    nomCategorie: 'telephone',
    marque: 'Samsung',
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800'],
    prix: 1469.00,
    stock: 20,
    specifications: [{ cle: 'Écran', valeur: '6.8" AMOLED' }, { cle: 'Stockage', valeur: '512 Go' }]
  },
  {
    nom: 'Google Pixel 8 Pro',
    description: 'La meilleure expérience photo Android boostée par l\'IA Google.',
    nomCategorie: 'telephone',
    marque: 'Google',
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800'],
    prix: 1099.00,
    stock: 12,
    specifications: [{ cle: 'Écran', valeur: '6.7" LTPO OLED' }, { cle: 'Caméra', valeur: '50 MP' }]
  },
  {
    nom: 'Xiaomi 14 Pro',
    description: 'Performances exceptionnelles avec optique Leica.',
    nomCategorie: 'telephone',
    marque: 'Xiaomi',
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=800'],
    prix: 999.99,
    stock: 8,
    specifications: [{ cle: 'Écran', valeur: '6.73" AMOLED' }, { cle: 'Charge rapide', valeur: '120W' }]
  },

  // Ordinateurs
  {
    nom: 'MacBook Pro 16" M3 Max',
    description: 'L\'ordinateur portable ultime pour les professionnels de la création.',
    nomCategorie: 'ordinateur',
    marque: 'Apple',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800'],
    prix: 3999.00,
    stock: 5,
    specifications: [{ cle: 'Processeur', valeur: 'Puce M3 Max' }, { cle: 'RAM', valeur: '36 Go' }]
  },
  {
    nom: 'Dell XPS 15',
    description: 'Performances et design avec écran OLED 3.5K.',
    nomCategorie: 'ordinateur',
    marque: 'Dell',
    images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800'],
    prix: 2499.00,
    stock: 10,
    specifications: [{ cle: 'Processeur', valeur: 'Intel Core i9' }, { cle: 'Carte Graphique', valeur: 'RTX 4070' }]
  },
  {
    nom: 'ASUS ROG Zephyrus G14',
    description: 'L\'ordinateur portable gaming compact par excellence.',
    nomCategorie: 'ordinateur',
    marque: 'ASUS',
    images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800'],
    prix: 1899.99,
    stock: 7,
    specifications: [{ cle: 'Écran', valeur: '14" 120Hz' }, { cle: 'Processeur', valeur: 'AMD Ryzen 9' }]
  },

  // Accessoires Téléphone
  {
    nom: 'Coque MagSafe Transparente iPhone 15',
    description: 'Coque transparente officielle avec aimants MagSafe.',
    nomCategorie: 'accessoire telephone',
    marque: 'Apple',
    images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=800'],
    prix: 59.00,
    stock: 50,
    specifications: [{ cle: 'Matériau', valeur: 'Polycarbonate' }]
  },
  {
    nom: 'Chargeur Rapide 45W USB-C',
    description: 'Chargeur mural ultra-rapide compatible avec tous les smartphones modernes.',
    nomCategorie: 'accessoire telephone',
    marque: 'Samsung',
    images: ['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800'],
    prix: 39.99,
    stock: 100,
    specifications: [{ cle: 'Puissance', valeur: '45W' }]
  },
  {
    nom: 'Batterie Externe Anker 10000mAh',
    description: 'Batterie externe compacte avec charge rapide PowerIQ.',
    nomCategorie: 'accessoire telephone',
    marque: 'Anker',
    images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=800'],
    prix: 29.99,
    stock: 35,
    specifications: [{ cle: 'Capacité', valeur: '10000 mAh' }]
  },

  // Accessoires Ordinateur
  {
    nom: 'Souris Logitech MX Master 3S',
    description: 'La souris sans fil avancée pour la productivité.',
    nomCategorie: 'accessoire ordinateur',
    marque: 'Logitech',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800'],
    prix: 129.00,
    stock: 25,
    specifications: [{ cle: 'Capteur', valeur: '8000 DPI' }, { cle: 'Connectivité', valeur: 'Bluetooth / USB' }]
  },
  {
    nom: 'Clavier Mécanique Keychron Q1 Pro',
    description: 'Clavier mécanique customisable sans fil en aluminium.',
    nomCategorie: 'accessoire ordinateur',
    marque: 'Keychron',
    images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800'],
    prix: 199.00,
    stock: 12,
    specifications: [{ cle: 'Format', valeur: '75%' }, { cle: 'Switches', valeur: 'Gateron Pro Red' }]
  },
  {
    nom: 'Écran LG UltraFine 4K 27"',
    description: 'Moniteur haute résolution parfait pour Mac et PC.',
    nomCategorie: 'accessoire ordinateur',
    marque: 'LG',
    images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800'],
    prix: 549.99,
    stock: 8,
    specifications: [{ cle: 'Taille', valeur: '27 pouces' }, { cle: 'Résolution', valeur: '3840 x 2160' }]
  },

  // Matériel Audio
  {
    nom: 'Apple AirPods Pro 2',
    description: 'Écouteurs sans fil avec la meilleure réduction de bruit active du marché.',
    nomCategorie: 'materiel audio',
    marque: 'Apple',
    images: ['https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=800'],
    prix: 279.00,
    stock: 40,
    specifications: [{ cle: 'Autonomie', valeur: '6 heures' }, { cle: 'Connectivité', valeur: 'Bluetooth 5.3' }]
  },
  {
    nom: 'Casque Sony WH-1000XM5',
    description: 'Le casque circum-auriculaire leader de l\'industrie en matière de réduction de bruit.',
    nomCategorie: 'materiel audio',
    marque: 'Sony',
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800'],
    prix: 349.99,
    stock: 18,
    specifications: [{ cle: 'Autonomie', valeur: '30 heures' }, { cle: 'Réduction de bruit', valeur: 'Oui, adaptative' }]
  },
  {
    nom: 'Enceinte Bluetooth JBL Charge 5',
    description: 'Enceinte portable étanche avec un son puissant et des basses profondes.',
    nomCategorie: 'materiel audio',
    marque: 'JBL',
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800'],
    prix: 179.00,
    stock: 30,
    specifications: [{ cle: 'Étanchéité', valeur: 'IP67' }, { cle: 'Autonomie', valeur: '20 heures' }]
  },
  {
    nom: 'Écouteurs Samsung Galaxy Buds2 Pro',
    description: 'Son Hi-Fi 24 bits pour une expérience d\'écoute de qualité.',
    nomCategorie: 'materiel audio',
    marque: 'Samsung',
    images: ['https://images.unsplash.com/photo-1611625618313-68b65ea06373?q=80&w=800'],
    prix: 229.00,
    stock: 22,
    specifications: [{ cle: 'Son', valeur: 'Audio 360' }]
  },

  // Caméras
  {
    nom: 'Sony Alpha 7 IV',
    description: 'Appareil photo hybride plein format avec mise au point automatique avancée.',
    nomCategorie: 'camera',
    marque: 'Sony',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800'],
    prix: 2799.00,
    stock: 4,
    specifications: [{ cle: 'Capteur', valeur: '33 MP' }, { cle: 'Vidéo', valeur: '4K 60p' }]
  },
  {
    nom: 'GoPro HERO12 Black',
    description: 'Caméra d\'action robuste et étanche avec vidéo HDR 5.3K.',
    nomCategorie: 'camera',
    marque: 'GoPro',
    images: ['https://images.unsplash.com/photo-1564466809058-bf4114d55352?q=80&w=800'],
    prix: 449.99,
    stock: 15,
    specifications: [{ cle: 'Résolution Vidéo', valeur: '5.3K' }, { cle: 'Stabilisation', valeur: 'HyperSmooth 6.0' }]
  },
  {
    nom: 'DJI Mini 4 Pro',
    description: 'Mini drone avec détection d\'obstacles omnidirectionnelle.',
    nomCategorie: 'camera',
    marque: 'DJI',
    images: ['https://images.unsplash.com/photo-1579824248564-9b2f69463b15?q=80&w=800'],
    prix: 799.00,
    stock: 6,
    specifications: [{ cle: 'Poids', valeur: '< 249g' }, { cle: 'Temps de vol', valeur: '34 minutes' }]
  }
];

module.exports = { categories, produits };
