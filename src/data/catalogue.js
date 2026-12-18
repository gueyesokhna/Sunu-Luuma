// Données de démonstration, à remplacer plus tard par celles du serveur.
import { trouverProduit } from "./produits.js";

const image = (nom) => `/assets/images/${nom}.png`;

// `image` : pastille de l'accueil. `photo` : page « Tous les rayons ».
export const RAYONS = [
  {
    id: "soins", nom: "Soins", image: image("rayon-soins"),
    titre: "Soins & beauté", description: "Visage, cheveux, corps, lèvres", photo: image("produit-evoluderm"),
    types: [
      { id: "visage", nom: "Visage" },
      { id: "cheveux", nom: "Cheveux" },
      { id: "levres", nom: "Lèvres" },
      { id: "corps", nom: "Corps" },
    ],
  },
  {
    id: "voiles", nom: "Voiles", image: image("rayon-voiles"),
    titre: "Voiles & hijabs", description: "Pashmina, jersey, mousseline", photo: image("produit-voiles-pashmina"),
    types: [],
  },
  {
    id: "accessoires", nom: "Accessoires", image: image("rayon-accessoires"),
    titre: "Accessoires", description: "Sacs, bijoux, montres", photo: image("produit-bijoux"),
    types: [],
  },
  {
    id: "mode", nom: "Mode", image: image("rayon-mode"),
    titre: "Mode & chaussures", description: "Ensembles, sandales, baskets", photo: image("produit-chaussures"),
    types: [],
  },
];

export const BOUTIQUES = [
  { id: "beauty-shop", nom: "Beauty Shop", image: image("boutique-beauty-shop") },
  { id: "belle-peau", nom: "Belle peau", image: image("boutique-belle-peau") },
  { id: "aicha-hair", nom: "Aicha hair", image: image("boutique-aicha-hair") },
  { id: "anita-hijab", nom: "Anita Hijab", image: image("boutique-anita-hijab") },
  { id: "salihate-shop", nom: "Salihate Shop", image: image("boutique-salihate-shop") },
  { id: "zahra-skin", nom: "Zahra Skin", image: image("boutique-zahra-skin") },
  { id: "vip-store", nom: "VIP Store", image: image("boutique-vip-store") },
  { id: "boutique-prestige", nom: "Boutique Prestige", image: image("boutique-prestige") },
];

// Sélections de produits, par identifiant
export const NOUVEAUTES = [
  "lip-laneige", "coffret-bain", "lip-serum", "evoluderm", "soins-cheveux", "chaussures",
].map(trouverProduit);

export const PRODUITS_A_LA_UNE = ["cerave", "voiles-pashmina", "sac", "bijoux"].map(trouverProduit);

export const SUGGESTIONS = [
  "cerave", "coffret-bain", "evoluderm", "voiles-pashmina", "sac", "bijoux",
].map(trouverProduit);

// `jours` : délai maximal, pour calculer la date de livraison prévue.
export const ZONES = [
  { id: "dakar-centre", nom: "Dakar Centre", texte: "Plateau, Médina, Fann · 48\u00a0h", prix: 2500, jours: 2 },
  { id: "dakar-banlieue", nom: "Dakar Banlieue", texte: "Pikine, Guédiawaye · 48\u00a0h", prix: 1500, jours: 2 },
  { id: "hors-dakar", nom: "Hors Dakar", texte: "Thiès, Mbour… · 2 à 4 jours", prix: 3000, aPartirDe: true, jours: 4 },
];

export const MOYENS_DE_PAIEMENT = [
  { id: "wave", nom: "Wave", texte: "Paiement instantané depuis votre compte Wave", logo: image("paiement-wave") },
  { id: "orange-money", nom: "Orange Money", texte: "Validation par code sur votre téléphone", logo: image("paiement-orange-money") },
  { id: "free-money", nom: "Free Money", texte: "Validation par code sur votre téléphone", logo: image("paiement-free-money") },
  { id: "carte", nom: "Carte bancaire", texte: "Visa ou Mastercard", autre: true },
];

// Part du sous-total déduite par chaque code promo. À vérifier côté serveur le moment venu.
export const CODES_PROMO = { BIENVENUE10: 0.1 };

export const ANNONCES = [
  {
    surtitre: "Nouvelles vitrines",
    titre: "À chacun sa vitrine",
    texte: "Soins, voiles et accessoires des entrepreneurs sénégalais.",
    image: image("banniere-1"),
    action: { libelle: "Découvrir", lien: "/boutiques" },
  },
  {
    surtitre: "Livraison suivie",
    titre: "Livré chez vous en 48\u00a0h",
    texte: "Suivez votre colis à chaque étape, partout à Dakar.",
    image: image("banniere-2"),
  },
  {
    surtitre: "Paiement sécurisé",
    titre: "Wave, Orange Money ou carte",
    texte: "Le vendeur est payé seulement après votre réception.",
    image: image("banniere-3"),
  },
];
