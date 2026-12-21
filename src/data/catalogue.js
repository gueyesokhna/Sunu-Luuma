// Données de démonstration, à remplacer plus tard par celles du serveur.
import { trouverProduit } from "./produits.js";

const image = (nom) => `/assets/images/${nom}.png`;
const photo = (id) => `/assets/images/produit-${id}.jpg`;

// `image` : pastille de l'accueil. `photo` : page « Tous les rayons ».
export const RAYONS = [
  {
    id: "soins", nom: "Soins", image: image("rayon-soins"),
    titre: "Soins & beauté", description: "Visage, cheveux, corps, lèvres", photo: photo("evoluderm"),
    types: [
      { id: "visage", nom: "Visage" },
      { id: "cheveux", nom: "Cheveux" },
      { id: "levres", nom: "Lèvres" },
      { id: "corps", nom: "Corps" },
    ],
  },
  {
    id: "voiles", nom: "Voiles", image: image("rayon-voiles"),
    titre: "Voiles & hijabs", description: "Pashmina, jersey, mousseline", photo: photo("voiles-pashmina"),
    types: [
      { id: "pashmina", nom: "Pashmina" },
      { id: "jersey", nom: "Jersey" },
    ],
  },
  {
    id: "accessoires", nom: "Accessoires", image: image("rayon-accessoires"),
    titre: "Accessoires", description: "Sacs, bijoux, montres", photo: photo("bijoux"),
    types: [
      { id: "sacs", nom: "Sacs" },
      { id: "bijoux", nom: "Bijoux" },
      { id: "lunettes", nom: "Lunettes" },
    ],
  },
  {
    id: "mode", nom: "Mode", image: image("rayon-mode"),
    titre: "Mode & chaussures", description: "Ensembles, sandales, baskets", photo: photo("chaussures"),
    types: [
      { id: "chaussures", nom: "Chaussures" },
      { id: "ensembles", nom: "Ensembles" },
      { id: "sandales", nom: "Sandales" },
      { id: "robes", nom: "Robes" },
    ],
  },
];

// `chiffres` : ventes, part d'avis positifs, délai de préparation.
export const BOUTIQUES = [
  {
    id: "beauty-shop", nom: "Beauty Shop", specialite: "Soins visage, lèvres et mode", rayons: ["soins", "mode"],
    description: "Soins visage, lèvres et accessoires tendance. Produits authentiques, emballés avec soin.",
    note: "4,8", avis: 320, lieu: "Dakar, Sacré-Cœur", chiffres: ["1 240", "98 %", "24 h"], banniere: "lip-laneige",
  },
  {
    id: "belle-peau", nom: "Belle peau", specialite: "Soins de la peau", rayons: ["soins"],
    description: "Soins de la peau et gammes complètes pour un teint net et éclatant. Produits authentiques.",
    note: "4,6", avis: 412, lieu: "Dakar, Mermoz", chiffres: ["540", "96 %", "24 h"], banniere: "evoluderm",
  },
  {
    id: "aicha-hair", nom: "Aicha hair", specialite: "Soins pour cheveux", rayons: ["soins"],
    description: "Soins pour cheveux crépus, bouclés et défrisés : shampoings, masques et huiles.",
    note: "4,9", avis: 530, lieu: "Pikine, Icotaf", chiffres: ["890", "99 %", "24 h"], banniere: "soins-cheveux",
  },
  {
    id: "anita-hijab", nom: "Anita Hijab", specialite: "Voiles, hijabs et turbans", rayons: ["voiles", "accessoires", "mode"],
    description: "Voiles, hijabs et turbans de qualité, dans toutes les couleurs.",
    note: "4,8", avis: 690, lieu: "Dakar, Médina", chiffres: ["1 580", "98 %", "24 h"], banniere: "voiles-pashmina",
  },
  {
    id: "salihate-shop", nom: "Salihate Shop", specialite: "Maquillage et lèvres", rayons: ["soins"],
    description: "Maquillage et soins des lèvres à petits prix, livrés partout à Dakar.",
    note: "4,5", avis: 210, lieu: "Guédiawaye", chiffres: ["410", "94 %", "48 h"], banniere: "lip-serum",
  },
  {
    id: "zahra-skin", nom: "Zahra Skin", specialite: "Coffrets et soins du corps", rayons: ["soins"],
    description: "Coffrets de bain et soins du corps parfumés, prêts à offrir.",
    note: "4,7", avis: 145, lieu: "Dakar, Liberté 6", chiffres: ["260", "97 %", "24 h"], banniere: "coffret-bain",
  },
  {
    id: "vip-store", nom: "VIP Store", specialite: "Sacs, chaussures et accessoires", rayons: ["mode", "accessoires"],
    description: "Sacs, chaussures et accessoires tendance pour toutes les occasions.",
    note: "4,4", avis: 230, lieu: "Dakar, Plateau", chiffres: ["720", "93 %", "48 h"], banniere: "sandales",
  },
  {
    id: "boutique-prestige", nom: "Boutique Prestige", specialite: "Bijoux en acier inoxydable", rayons: ["accessoires", "mode"],
    description: "Bijoux en acier inoxydable : colliers, bracelets et parures qui ne noircissent pas.",
    note: "4,8", avis: 320, lieu: "Thiès", chiffres: ["610", "97 %", "48 h"], banniere: "bijoux",
  },
].map((boutique) => ({
  ...boutique,
  image: image(boutique.id === "boutique-prestige" ? "boutique-prestige" : `boutique-${boutique.id}`),
  banniere: photo(boutique.banniere),
}));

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
  { id: "carte", nom: "Carte bancaire", texte: "Visa ou Mastercard", logo: image("paiement-carte"), autre: true },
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
