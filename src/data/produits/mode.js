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
    id: "sac-escarpins", nom: "Sac et escarpins bordeaux", boutique: "VIP Store", prix: 28000,
    types: ["chaussures"], avis: "322", stock: 40,
    description: "Ensemble sac et escarpins bordeaux assortis, pour une allure soignée de la tête aux pieds.",
  },
  {
    id: "ballerines-dentelle", nom: "Ballerines bordeaux en dentelle", boutique: "VIP Store", prix: 12000,
    types: ["chaussures"], avis: "459", stock: 12,
    description: "Ballerines bordeaux en dentelle, légères et élégantes, confortables toute la journée.",
  },
  {
    id: "baskets-bordeaux", nom: "Baskets bordeaux", boutique: "VIP Store", prix: 16000,
    types: ["chaussures"], avis: "596", stock: 17,
    description: "Baskets bordeaux à semelle souple, pour allier confort et style au quotidien.",
  },
  {
    id: "sabots-beiges", nom: "Sabots beiges", boutique: "VIP Store", prix: 9500,
    types: ["chaussures"], avis: "733", stock: 22,
    description: "Sabots beiges faciles à enfiler, confortables pour les journées bien remplies.",
  },
  {
    id: "claquettes", nom: "Claquettes à bandes", boutique: "VIP Store", prix: 5000,
    types: ["chaussures", "sandales"], avis: "870", stock: 27,
    description: "Claquettes à bandes, légères et pratiques, pour la maison, la plage ou la détente.",
  },
  {
    id: "sandales-bleues", nom: "Sandales bleues confort", boutique: "VIP Store", prix: 6500,
    types: ["chaussures", "sandales"], avis: "147", stock: 32,
    description: "Sandales bleues confort, à semelle souple, idéales pour la marche et les beaux jours.",
  },
  {
    id: "sabots-verts", nom: "Sabots verts", boutique: "VIP Store", prix: 8500,
    types: ["chaussures"], avis: "284", stock: 37,
    description: "Sabots verts faciles à enfiler, confortables et pratiques au quotidien.",
  },
  {
    id: "doudoune", nom: "Doudoune à capuche", boutique: "Boutique Prestige", prix: 24000,
    types: [], avis: "421", stock: 9,
    description: "Doudoune à capuche chaude et légère, pour les soirées fraîches.",
  },
  {
    id: "ensemble-polo", nom: "Ensemble polo et pantalon", boutique: "Boutique Prestige", prix: 13000,
    types: ["ensembles"], avis: "558", stock: 14,
    description: "Ensemble polo et pantalon assortis, simple à porter et toujours soigné.",
  },
  {
    id: "ensemble-short-blanc", nom: "Ensemble chemise et short blanc", boutique: "Boutique Prestige", prix: 11500,
    types: ["ensembles"], avis: "695", stock: 19,
    description: "Ensemble chemise et short blanc, léger et frais pour les journées chaudes.",
  },
  {
    id: "tenue-noire-doree", nom: "Tenue longue noire et dorée", boutique: "Boutique Prestige", prix: 32000,
    types: ["ensembles"], avis: "832", stock: 24,
    description: "Tenue longue noire et dorée, élégante, pour les cérémonies et les grandes occasions.",
  },
  {
    id: "ensemble-sportswear", nom: "Ensemble sportswear noir et gris", boutique: "Boutique Prestige", prix: 15000,
    types: ["ensembles"], avis: "109", stock: 29,
    description: "Ensemble sportswear noir et gris, confortable pour le sport comme pour la ville.",
  },
  {
    id: "bomber-jean", nom: "Veste bomber et jean large", boutique: "Boutique Prestige", prix: 20000,
    types: ["ensembles"], avis: "246", stock: 34,
    description: "Veste bomber et jean large, un ensemble décontracté et tendance.",
  },
  {
    id: "jupes-sirene", nom: "Jupes longues sirène", boutique: "Boutique Prestige", prix: 7500,
    types: [], avis: "383", stock: 39,
    description: "Jupes longues sirène qui épousent la silhouette, élégantes et confortables.",
  },
  {
    id: "pantalon-blanc", nom: "Pantalon large blanc", boutique: "Boutique Prestige", prix: 8500,
    types: [], avis: "520", stock: 11,
    description: "Pantalon large blanc à la coupe fluide, frais et facile à assortir.",
  },
  {
    id: "ponchos", nom: "Ponchos à franges", boutique: "Boutique Prestige", prix: 18000,
    types: [], avis: "657", stock: 16,
    description: "Ponchos à franges, chauds et originaux, pour une allure stylée en toute simplicité.",
  },
  {
    id: "jean-brode", nom: "Jean large brodé", boutique: "Boutique Prestige", prix: 12000,
    types: [], avis: "794", stock: 21,
    description: "Jean large brodé, confortable, avec des détails brodés pour un style unique.",
  },
  {
    id: "cargo-leopard", nom: "Pantalon cargo léopard", boutique: "Boutique Prestige", prix: 11000,
    types: [], avis: "71", stock: 26,
    description: "Pantalon cargo à motif léopard, pratique avec ses poches et très tendance.",
  },
  {
    id: "cape-top-marron", nom: "Cape et top marron", boutique: "Boutique Prestige", prix: 10000,
    types: ["ensembles"], avis: "208", stock: 31,
    description: "Cape et top marron assortis, pour une tenue élégante et facile à porter.",
  },
  {
    id: "robe-imprimee", nom: "Robe longue imprimée", boutique: "Anita Hijab", prix: 16000,
    types: ["robes"], avis: "345", stock: 36,
    description: "Robe longue imprimée, fluide et confortable, pour les journées comme pour les sorties.",
  },
  {
    id: "robe-verte", nom: "Robe verte à manches évasées", boutique: "Anita Hijab", prix: 19000,
    types: ["robes"], avis: "482", stock: 8,
    description: "Robe verte à manches évasées, élégante et légère, parfaite pour les occasions.",
  },
  {
    id: "robe-wax", nom: "Robe en wax orange", boutique: "Anita Hijab", prix: 17500,
    types: ["robes"], avis: "619", stock: 13,
    description: "Robe en wax orange aux motifs colorés, un style local affirmé et élégant.",
  },
  {
    id: "caftan-rose", nom: "Caftan rose imprimé", boutique: "Anita Hijab", prix: 21000,
    types: ["robes"], avis: "756", stock: 18,
    description: "Caftan rose imprimé, ample et confortable, parfait pour les fêtes et les cérémonies.",
  },
  {
    id: "abayas-sobres", nom: "Abayas sobres", boutique: "Anita Hijab", prix: 14000,
    types: ["robes"], avis: "893", stock: 23,
    description: "Abayas sobres à la coupe ample, élégantes et confortables au quotidien.",
  },
  {
    id: "abayas-assorties", nom: "Abayas assorties", boutique: "Anita Hijab", prix: 13500,
    types: ["robes"], avis: "170", stock: 28,
    description: "Abayas aux coloris assortis, amples et élégantes, pour toutes les occasions.",
  },
].map((produit) => ({
  rayon: "mode", note: "4,3", questions: [QUESTION], ...produit,
}));
