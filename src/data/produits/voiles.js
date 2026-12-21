// Voiles & hijabs : suite des produits de démonstration (voir ../produits.js).
const QUESTION = {
  question: "Quelles couleurs sont disponibles ?",
  reponse: "Les coloris visibles sur la photo sont en stock. Pour un autre coloris, posez-nous la question ici.",
};

export default [
  {
    id: "hijab-jersey-bordeaux", nom: "Hijab bordeaux en jersey", boutique: "Anita Hijab", prix: 3500,
    types: ["jersey"], avis: "375", stock: 17,
    description: "Hijab en jersey bordeaux, souple et confortable, facile à draper et à porter toute la journée.",
  },
  {
    id: "chale-pashmina", nom: "Châle pashmina imprimé", boutique: "Anita Hijab", prix: 4500,
    types: ["pashmina"], avis: "512", stock: 22,
    description: "Châle pashmina à motifs, chaud et léger, qui se porte en voile ou en écharpe.",
  },
  {
    id: "foulards-pashmina", nom: "Foulards pashmina assortis", boutique: "Anita Hijab", prix: 9000,
    types: ["pashmina"], avis: "649", stock: 27,
    description: "Lot de foulards pashmina aux coloris assortis, doux et chauds pour toutes les occasions.",
  },
  {
    id: "foulards-colores", nom: "Collection de foulards colorés", boutique: "Anita Hijab", prix: 12000,
    types: [], avis: "786", stock: 32,
    description: "Collection de foulards aux couleurs vives pour varier les looks au fil des jours.",
  },
  {
    id: "foulards-imprimes", nom: "Foulards imprimés", boutique: "Anita Hijab", prix: 5000,
    types: [], avis: "63", stock: 37,
    description: "Foulards imprimés aux motifs variés, légers et faciles à assortir avec vos tenues.",
  },
  {
    id: "hijabs-soie-broche", nom: "Hijabs en soie avec broche", boutique: "Anita Hijab", prix: 6500,
    types: [], avis: "200", stock: 9,
    description: "Hijabs en soie livrés avec une broche, pour un maintien soigné et un rendu élégant.",
  },
  {
    id: "hijab-frange", nom: "Hijab uni à bords frangés", boutique: "Anita Hijab", prix: 3000,
    types: [], avis: "337", stock: 14,
    description: "Hijab uni aux bords frangés, simple et élégant, à porter au quotidien comme en cérémonie.",
  },
  {
    id: "chales-froisses", nom: "Châles froissés colorés", boutique: "Anita Hijab", prix: 4000,
    types: [], avis: "474", stock: 19,
    description: "Châles à effet froissé en coloris variés, agréables à porter et sans repassage.",
  },
  {
    id: "voiles-jersey-violets", nom: "Voiles en jersey violets", boutique: "Anita Hijab", prix: 3500,
    types: ["jersey"], avis: "611", stock: 24,
    description: "Voiles en jersey violet, extensibles et confortables, pour un port facile toute la journée.",
  },
  {
    id: "voiles-perles", nom: "Voiles perlés crème, marine, gris", boutique: "Anita Hijab", prix: 7500,
    types: [], avis: "748", stock: 29,
    description: "Voiles ornés de perles en crème, marine et gris, pour une touche raffinée.",
  },
  {
    id: "foulards-soie-colores", nom: "Foulards en soie colorés", boutique: "Anita Hijab", prix: 8000,
    types: [], avis: "885", stock: 34,
    description: "Foulards en soie colorés au toucher fluide, pour sublimer chaque tenue.",
  },
  {
    id: "foulards-soie-imprimes", nom: "Foulards en soie imprimés", boutique: "Anita Hijab", prix: 6000,
    types: [], avis: "162", stock: 39,
    description: "Foulards en soie imprimée au tombé léger, pour une allure élégante.",
  },
  {
    id: "hijabs-pastel", nom: "Hijabs pastel en coffret", boutique: "Anita Hijab", prix: 10000,
    types: [], avis: "299", stock: 11,
    description: "Hijabs aux teintes pastel présentés en coffret, une idée cadeau douce et soignée.",
  },
  {
    id: "coffret-foulard-bijou", nom: "Coffret cadeau foulard et bijou", boutique: "Anita Hijab", prix: 15000,
    types: [], avis: "436", stock: 16,
    description: "Coffret cadeau avec un foulard et un bijou assorti, prêt à offrir.",
  },
].map((produit) => ({
  rayon: "voiles", note: "4,3", questions: [QUESTION], ...produit,
}));
