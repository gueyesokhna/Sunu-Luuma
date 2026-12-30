// Voiles & hijabs : suite des produits de démonstration (voir ../produits.js).
const QUESTION = {
  question: "Quelles couleurs sont disponibles ?",
  reponse: "Les coloris visibles sur la photo sont en stock. Pour un autre coloris, posez-nous la question ici.",
};

export default [
  {
    id: "hijab-jersey-bordeaux", nom: "Hijab bordeaux en jersey", boutique: "Anita Hijab", prix: 1500,
    types: ["jersey"], avis: "375", stock: 17,
    description: "Hijab en jersey bordeaux, souple et confortable, facile à draper et à porter toute la journée.",
  },
  {
    id: "chale-pashmina", nom: "Châle pashmina imprimé", boutique: "Anita Hijab", prix: 3500,
    types: ["pashmina"], avis: "512", stock: 22,
    description: "Châle pashmina à motifs, chaud et léger, qui se porte en voile ou en écharpe.",
  },
  {
    id: "foulards-pashmina", nom: "Foulards pashmina", boutique: "Anita Hijab", prix: 1000,
    types: ["pashmina"], avis: "649", stock: 27,
    description: "Foulards pashmina aux coloris variés, doux et chauds pour toutes les occasions.",
  },
  {
    id: "foulards-colores", nom: "Pashmina original", boutique: "Anita Hijab", prix: 3500,
    types: ["pashmina"], avis: "786", stock: 32,
    description: "Pashmina original aux couleurs vives pour varier les looks au fil des jours.",
  },
  {
    id: "foulards-imprimes", nom: "Foulards en soie", boutique: "Anita Hijab", prix: 2000,
    types: [], avis: "63", stock: 37,
    description: "Foulards en soie aux motifs variés, légers et faciles à assortir avec vos tenues.",
  },
  {
    id: "hijabs-soie-broche", nom: "Jersey plissé", boutique: "Anita Hijab", prix: 1500,
    types: ["jersey"], avis: "200", stock: 9,
    description: "Voiles en jersey plissé, souples et confortables, faciles à porter au quotidien.",
  },
  {
    id: "hijab-frange", nom: "Mousseline à bords frangés", boutique: "Anita Hijab", prix: 3000,
    types: [], avis: "337", stock: 14,
    description: "Voile en mousseline aux bords frangés, simple et élégant, à porter au quotidien comme en cérémonie.",
  },
  {
    id: "chales-froisses", nom: "Voiles Habiba", boutique: "Anita Hijab", prix: 1000,
    types: [], avis: "474", stock: 19,
    description: "Voiles Habiba en coloris variés, agréables à porter au quotidien.",
  },
  {
    id: "voiles-jersey-violets", nom: "Voiles en jersey violets", boutique: "Anita Hijab", prix: 3500,
    types: ["jersey"], avis: "611", stock: 24,
    description: "Voiles en jersey violet, extensibles et confortables, pour un port facile toute la journée.",
  },
  {
    id: "voiles-perles", nom: "Voile Khadija", boutique: "Anita Hijab", prix: 3000,
    types: [], avis: "748", stock: 29,
    description: "Voiles ornés de perles en crème, marine et gris, pour une touche raffinée.",
  },
  {
    id: "foulards-soie-colores", nom: "Voile Asma", boutique: "Anita Hijab", prix: 2500,
    types: [], avis: "885", stock: 34,
    description: "Voiles Asma en coloris variés, au toucher fluide, pour sublimer chaque tenue.",
  },
  {
    id: "foulards-soie-imprimes", nom: "Box de foulards en soie imprimés", boutique: "Anita Hijab", prix: 6000,
    types: [], avis: "162", stock: 39,
    description: "Foulards en soie imprimée au tombé léger, pour une allure élégante.",
  },
  {
    id: "hijabs-pastel", nom: "Voiles Mousseline en coffret", boutique: "Anita Hijab", prix: 8500,
    types: [], avis: "299", stock: 11,
    description: "Voiles en mousseline présentés en coffret, une idée cadeau douce et soignée.",
  },
  {
    id: "coffret-foulard-bijou", nom: "Coffret cadeau foulard et bijou", boutique: "Anita Hijab", prix: 5000,
    types: [], avis: "436", stock: 16,
    description: "Coffret cadeau avec un foulard et un bijou assorti, prêt à offrir.",
  },
].map((produit) => ({
  rayon: "voiles", note: "4,3", questions: [QUESTION], ...produit,
}));
