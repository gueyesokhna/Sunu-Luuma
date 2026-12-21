// Accessoires : suite des produits de démonstration (voir ../produits.js).
const QUESTION = {
  question: "Le produit est-il bien emballé ?",
  reponse: "Oui, il est soigneusement emballé, idéal pour offrir.",
};

export default [
  {
    id: "sac-noir", nom: "Sac à main noir", boutique: "VIP Store", prix: 18000,
    types: ["sacs"], avis: "573", stock: 21,
    description: "Sac à main noir au style intemporel, spacieux et facile à assortir avec toutes les tenues.",
  },
  {
    id: "sac-bleu-ciel", nom: "Sac à main bleu ciel", boutique: "VIP Store", prix: 15000,
    types: ["sacs"], avis: "710", stock: 26,
    description: "Sac à main bleu ciel, léger et pratique, pour apporter une touche de couleur à vos looks.",
  },
  {
    id: "sac-bandouliere-rouge", nom: "Sac bandoulière rouge", boutique: "VIP Store", prix: 22000,
    types: ["sacs"], avis: "847", stock: 31,
    description: "Sac bandoulière rouge, pratique pour garder les mains libres, avec une bandoulière réglable.",
  },
  {
    id: "lunettes-noires", nom: "Lunettes de soleil noires", boutique: "Boutique Prestige", prix: 7500,
    types: ["lunettes"], avis: "124", stock: 36,
    description: "Lunettes de soleil noires au style classique, qui vont avec tous les visages.",
  },
  {
    id: "lunettes-degradees", nom: "Lunettes de soleil dégradées", boutique: "Boutique Prestige", prix: 6500,
    types: ["lunettes"], avis: "261", stock: 8,
    description: "Lunettes de soleil aux verres dégradés, pour un look tendance en toute saison.",
  },
  {
    id: "sac-chaine-bordeaux", nom: "Sac à chaîne bordeaux", boutique: "VIP Store", prix: 25000,
    types: ["sacs"], avis: "398", stock: 13,
    description: "Sac à chaîne bordeaux, élégant et compact, parfait pour les sorties et les cérémonies.",
  },
  {
    id: "lunettes-design", nom: "Lunettes de soleil design", boutique: "Boutique Prestige", prix: 8000,
    types: ["lunettes"], avis: "535", stock: 18,
    description: "Lunettes de soleil au design affirmé, pour compléter une tenue avec style.",
  },
  {
    id: "bracelets-dores", nom: "Set de bracelets dorés", boutique: "Boutique Prestige", prix: 4500,
    types: ["bijoux"], avis: "672", stock: 23,
    description: "Set de bracelets dorés à superposer ou à porter seuls, pour toutes les occasions.",
  },
  {
    id: "bagues-bracelets", nom: "Bagues et bracelets dorés", boutique: "Boutique Prestige", prix: 5500,
    types: ["bijoux"], avis: "809", stock: 28,
    description: "Bagues et bracelets dorés assortis, pour composer une parure simple et lumineuse.",
  },
  {
    id: "bracelets-joncs", nom: "Bracelets joncs assortis", boutique: "Boutique Prestige", prix: 4000,
    types: ["bijoux"], avis: "86", stock: 33,
    description: "Bracelets joncs assortis, à porter en série pour un effet chic et facile.",
  },
  {
    id: "bagues-dorees", nom: "Bagues dorées assorties", boutique: "Boutique Prestige", prix: 3500,
    types: ["bijoux"], avis: "223", stock: 38,
    description: "Bagues dorées assorties, fines et élégantes, à porter seules ou à empiler.",
  },
  {
    id: "boucles-oreilles", nom: "Boucles d’oreilles dorées", boutique: "Boutique Prestige", prix: 3000,
    types: ["bijoux"], avis: "360", stock: 10,
    description: "Boucles d'oreilles dorées légères, à porter au quotidien comme en soirée.",
  },
  {
    id: "casquettes", nom: "Casquettes unies", boutique: "VIP Store", prix: 3500,
    types: [], avis: "497", stock: 15,
    description: "Casquettes unies, confortables et faciles à assortir avec une tenue décontractée.",
  },
  {
    id: "bonnets", nom: "Bonnets en maille", boutique: "VIP Store", prix: 2500,
    types: [], avis: "634", stock: 20,
    description: "Bonnets en maille chauds et souples, pour les journées fraîches.",
  },
  {
    id: "lunettes-tendance", nom: "Collection de lunettes tendance", boutique: "VIP Store", prix: 12000,
    types: ["lunettes"], avis: "771", stock: 25,
    description: "Collection de lunettes tendance en plusieurs modèles, pour choisir celle qui vous ressemble.",
  },
  {
    id: "epingles-hijab", nom: "Épingles et broches pour hijab", boutique: "Anita Hijab", prix: 1500,
    types: [], avis: "48", stock: 30,
    description: "Épingles et broches pour hijab, pour fixer vos voiles proprement et avec élégance.",
  },
].map((produit) => ({
  rayon: "accessoires", note: "4,3", questions: [QUESTION], ...produit,
}));
