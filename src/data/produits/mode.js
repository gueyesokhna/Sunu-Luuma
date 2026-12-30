// Mode & chaussures : suite des produits de démonstration (voir ../produits.js).
const QUESTION = {
  question: "Quelles tailles sont disponibles ?",
  reponse: "Les tailles courantes sont disponibles. Indiquez la vôtre dans une question et la boutique vous répond.",
};

export default [
  {
    id: "sandales-talons", nom: "Sandales à talons dorées", boutique: "VIP Store", prix: 14000,
    types: ["chaussures", "sandales"], avis: "185", stock: 35,
    description: "Sandales à talons dorées, élégantes et confortables, parfaites pour les cérémonies.",
  },
  {
    id: "sac-escarpins", nom: "Sac et escarpins bordeaux", boutique: "VIP Store", prix: 25000,
    types: ["chaussures"], avis: "322", stock: 40,
    description: "Ensemble sac et escarpins bordeaux assortis, pour une allure soignée de la tête aux pieds.",
  },
  {
    id: "ballerines-dentelle", nom: "Ballerines bordeaux en dentelle", boutique: "VIP Store", prix: 10000,
    types: ["chaussures"], avis: "459", stock: 12,
    description: "Ballerines bordeaux en dentelle, légères et élégantes, confortables toute la journée.",
  },
  {
    id: "baskets-bordeaux", nom: "Samba bordeaux", boutique: "VIP Store", prix: 16000,
    types: ["chaussures"], avis: "596", stock: 17,
    description: "Baskets bordeaux à semelle souple, pour allier confort et style au quotidien.",
  },
  {
    id: "sabots-beiges", nom: "Sabots beiges", boutique: "VIP Store", prix: 6000,
    types: ["chaussures"], avis: "733", stock: 22,
    description: "Sabots beiges faciles à enfiler, confortables pour les journées bien remplies.",
  },
  {
    id: "claquettes", nom: "Sandales adidas", boutique: "VIP Store", prix: 5000,
    types: ["chaussures", "sandales"], avis: "870", stock: 27,
    description: "Claquettes à bandes, légères et pratiques, pour la maison, la plage ou la détente.",
  },
  {
    id: "sandales-bleues", nom: "Sandales bleues confort", boutique: "VIP Store", prix: 6500,
    types: ["chaussures", "sandales"], avis: "147", stock: 32,
    description: "Sandales bleues confort, à semelle souple, idéales pour la marche et les beaux jours.",
  },
  {
    id: "sabots-verts", nom: "Sabots verts", boutique: "VIP Store", prix: 7500,
    types: ["chaussures"], avis: "284", stock: 37,
    description: "Sabots verts faciles à enfiler, confortables et pratiques au quotidien.",
  },
  {
    id: "doudoune", nom: "Pull à capuche", boutique: "Boutique Prestige", prix: 9000,
    types: [], avis: "421", stock: 9,
    description: "Pull à capuche chaud et léger, pour les soirées fraîches.",
  },
  {
    id: "ensemble-polo", nom: "Ensemble polo et pantalon", boutique: "Boutique Prestige", prix: 13000,
    types: ["ensembles"], avis: "558", stock: 14,
    description: "Ensemble polo et pantalon assortis, simple à porter et toujours soigné.",
  },
  {
    id: "ensemble-short-blanc", nom: "Ensemble chemise et short", boutique: "Boutique Prestige", prix: 12500,
    types: ["ensembles"], avis: "695", stock: 19,
    description: "Ensemble chemise et short, léger et frais pour les journées chaudes.",
  },
  {
    id: "tenue-noire-doree", nom: "Jalabé Homme", boutique: "Boutique Prestige", prix: 11000,
    types: [], avis: "832", stock: 24,
    description: "Jalabé pour homme à la coupe ample, élégante, pour les cérémonies et les grandes occasions.",
  },
  {
    id: "ensemble-sportswear", nom: "Ensemble Blouson", boutique: "Boutique Prestige", prix: 15000,
    types: ["ensembles"], avis: "109", stock: 29,
    description: "Ensemble blouson noir et gris, confortable pour le sport comme pour la ville.",
  },
  {
    id: "bomber-jean", nom: "Veste en cuir", boutique: "Boutique Prestige", prix: 20000,
    types: [], avis: "246", stock: 34,
    description: "Veste en cuir bordeaux, élégante et tendance.",
  },
  {
    id: "jupes-sirene", nom: "Jupes longues sirène", boutique: "Boutique Prestige", prix: 10000,
    types: [], avis: "383", stock: 39,
    description: "Jupes longues sirène qui épousent la silhouette, élégantes et confortables.",
  },
  {
    id: "pantalon-blanc", nom: "Bas large", boutique: "Boutique Prestige", prix: 5500,
    types: [], avis: "520", stock: 11, motsCles: "pantalon blanc noir",
    description: "Bas large à la coupe fluide, en blanc ou en noir, frais et facile à assortir.",
  },
  {
    id: "ponchos", nom: "Ponchos", boutique: "Boutique Prestige", prix: 7000,
    types: [], avis: "657", stock: 16,
    description: "Ponchos à franges, chauds et originaux, pour une allure stylée en toute simplicité.",
  },
  {
    id: "jean-brode", nom: "Jean large", boutique: "Boutique Prestige", prix: 7000,
    types: [], avis: "794", stock: 21,
    description: "Jean large brodé, confortable, avec des détails brodés pour un style unique.",
  },
  {
    id: "cargo-leopard", nom: "Pantalon cargo léopard", boutique: "Boutique Prestige", prix: 8000,
    types: [], avis: "71", stock: 26,
    description: "Pantalon cargo à motif léopard, pratique avec ses poches et très tendance.",
  },
  {
    id: "cape-top-marron", nom: "Cape et top marron", boutique: "Boutique Prestige", prix: 6000,
    types: ["ensembles"], avis: "208", stock: 31,
    description: "Cape et top marron assortis, pour une tenue élégante et facile à porter.",
  },
  {
    id: "robe-imprimee", nom: "Robe longue", boutique: "Anita Hijab", prix: 8000,
    types: ["robes"], avis: "345", stock: 36,
    description: "Robe longue, fluide et confortable, pour les journées comme pour les sorties.",
  },
  {
    id: "robe-verte", nom: "Top", boutique: "Anita Hijab", prix: 4000,
    types: [], avis: "482", stock: 8,
    description: "Top à manches courtes, léger et élégant, facile à assortir.",
  },
  {
    id: "robe-wax", nom: "Ensemble en wax", boutique: "Anita Hijab", prix: 14500,
    types: ["ensembles"], avis: "619", stock: 13,
    description: "Ensemble en wax aux motifs colorés, un style local affirmé et élégant.",
  },
  {
    id: "caftan-rose", nom: "Ensemble bas large et body", boutique: "Anita Hijab", prix: 12000,
    types: ["ensembles"], avis: "756", stock: 18,
    description: "Ensemble bas large et body, confortable et élégant pour les sorties.",
  },
  {
    id: "abayas-sobres", nom: "Chemise Femme", boutique: "Anita Hijab", prix: 6000,
    types: [], avis: "893", stock: 23,
    description: "Chemise pour femme à la coupe ample, élégante et confortable au quotidien.",
  },
  {
    id: "abayas-assorties", nom: "Abaya et Ximaar", boutique: "Anita Hijab", prix: 11500,
    types: ["robes"], avis: "170", stock: 28,
    description: "Abaya et ximaar assortis, amples et élégants, pour toutes les occasions.",
  },
].map((produit) => ({
  rayon: "mode", note: "4,3", questions: [QUESTION], ...produit,
}));
