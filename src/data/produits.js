// Produits de démonstration (textes de la maquette), à remplacer plus tard par ceux du serveur.
import ACCESSOIRES from "./produits/accessoires.js";
import MODE from "./produits/mode.js";
import VOILES from "./produits/voiles.js";

const ORIGINAUX = {
  question: "Les produits sont-ils originaux ?",
  reponse: "Oui, tous nos produits sont authentiques et vérifiés avant l'envoi.",
};
const TYPES_DE_PEAU = {
  question: "Convient-il à tous les types de peau ?",
  reponse:
    "Oui, il convient à la plupart des peaux. En cas de peau très sensible, testez d'abord sur une petite zone.",
};

// Prix en FCFA. L'ordre de la liste est l'ordre de popularité.
// `types` : sous-rayons (voir RAYONS dans catalogue.js). `motsCles` : mots trouvés aussi par la recherche.
const LISTE = [
  {
    id: "cerave", nom: "Gamme CeraVe", boutique: "Beauty Shop", prix: 15000, rayon: "soins", types: ["visage"],
    note: "4,8", avis: "1,2k", stock: 12,
    description: "Routine complète pour le visage : lotion hydratante, crème et nettoyant. Convient à l'usage quotidien. Produits vérifiés par Beauty Shop avant envoi.",
    questions: [{ question: "Est-ce adapté aux peaux sensibles ?", reponse: "Oui, la gamme convient aux peaux sensibles. Faites un test sur une petite zone avant la première utilisation." }],
  },
  {
    id: "lip-laneige", nom: "Lip Laneige", boutique: "Beauty Shop", prix: 5000, rayon: "soins", types: ["levres"],
    note: "4,7", avis: "860", stock: 20,
    description: "Masque de nuit pour les lèvres à la baie. Il nourrit et adoucit les lèvres sèches pendant le sommeil. Pot de 20 g.",
    questions: [{ question: "Combien de temps dure un pot ?", reponse: "Environ trois mois en usage quotidien : une fine couche suffit le soir." }],
  },
  {
    id: "evoluderm", nom: "Gamme complète Evoluderm", boutique: "Belle peau", prix: 15000, rayon: "soins", types: ["visage"],
    note: "4,6", avis: "412", stock: 8,
    description: "Gel nettoyant, lotion tonique et crème de jour à l'huile d'argan, pour une peau nette et éclatante au quotidien.",
    questions: [{ question: "Convient-elle aux peaux grasses ?", reponse: "Oui, la gamme convient à tous les types de peau, y compris les peaux grasses." }],
  },
  {
    id: "soins-cheveux", nom: "Gamme de soins pour cheveux", boutique: "Aicha hair", prix: 13000, rayon: "soins", types: ["cheveux"],
    note: "4,9", avis: "530", stock: 6,
    description: "Shampoing, masque et huile nourrissante pour cheveux crépus et bouclés. Fortifie la fibre et réduit la casse.",
    questions: [{ question: "Est-ce adapté aux cheveux défrisés ?", reponse: "Oui, la gamme s'utilise aussi bien sur cheveux naturels que défrisés." }],
  },
  {
    id: "lip-serum", nom: "Lip Sérum", boutique: "Salihate Shop", prix: 1000, rayon: "soins", types: ["levres"],
    note: "4,5", avis: "210", stock: 35,
    description: "Sérum brillant pour les lèvres, léger effet repulpant. Texture non collante, format de poche.",
    questions: [{ question: "Existe-t-il plusieurs teintes ?", reponse: "Oui : transparent, rose et nude. Précisez la teinte au moment de la commande." }],
  },
  {
    id: "coffret-bain", nom: "Coffret de bain", boutique: "Zahra Skin", prix: 3000, rayon: "soins", types: ["corps"],
    note: "4,7", avis: "145", stock: 4,
    description: "Gel douche, lait corporel et savon parfumés à la fleur d'oranger. Idéal à offrir.",
    questions: [{ question: "Le coffret est-il emballé pour un cadeau ?", reponse: "Oui, il est livré dans une boîte prête à offrir." }],
  },
  {
    id: "voiles-pashmina", nom: "Voiles Pashmina", boutique: "Anita Hijab", prix: 2000, rayon: "voiles", types: ["pashmina"],
    note: "4,8", avis: "690", stock: 40, motsCles: "noir beige bordeaux rose poudré gris",
    description: "Voile pashmina doux et léger, 180 × 70 cm. Il tient bien sans glisser. Plusieurs couleurs disponibles.",
    questions: [{ question: "Quelles couleurs sont disponibles ?", reponse: "Noir, beige, bordeaux, rose poudré et gris. Indiquez la couleur à la commande." }],
  },
  {
    id: "sac", nom: "Sac tendance", boutique: "VIP Store", prix: 3500, rayon: "accessoires", types: ["sacs"],
    note: "4,4", avis: "230", stock: 10,
    description: "Sac à main en simili cuir avec bandoulière amovible. Le bon format pour le quotidien.",
    questions: [{ question: "Quelles sont les dimensions ?", reponse: "30 × 22 × 12 cm : il contient un téléphone, un portefeuille et une trousse." }],
  },
  {
    id: "bijoux", nom: "Bijoux inoxydables", boutique: "Boutique Prestige", prix: 8000, rayon: "accessoires", types: ["bijoux"],
    note: "4,8", avis: "320", stock: 15,
    description: "Parure en acier inoxydable doré : collier, bracelet et boucles d'oreilles. Ne noircit pas et résiste à l'eau.",
    questions: [{ question: "Les bijoux noircissent-ils avec le temps ?", reponse: "Non, l'acier inoxydable ne noircit pas et supporte le contact de l'eau." }],
  },
  {
    id: "chaussures", nom: "Chaussures tendance", boutique: "Beauty Shop", prix: 9000, rayon: "mode", types: ["chaussures"],
    note: "4,6", avis: "188", stock: 9,
    description: "Chaussures femme légères et confortables, semelle antidérapante. Pointures du 36 au 41.",
    questions: [{ question: "Quelles pointures sont disponibles ?", reponse: "Du 36 au 41. Précisez votre pointure au moment de la commande." }],
  },
  {
    id: "ensemble", nom: "Ensemble pantalon et chemise", boutique: "Beauty Shop", prix: 11000, rayon: "mode", types: ["ensembles"],
    note: "4,7", avis: "96", stock: 7,
    description: "Ensemble haut et pantalon en tissu fluide, coupe ample. Tailles S à XL.",
    questions: [{ question: "Le tissu est-il épais ?", reponse: "Il est léger et fluide, agréable par temps chaud." }],
  },
  {
    id: "sandales", nom: "Sandales Hermès", boutique: "VIP Store", prix: 10000, rayon: "mode", types: ["chaussures", "sandales"],
    note: "4,5", avis: "140", stock: 5,
    description: "Sandales plates en cuir, bride large et semelle confortable. Pointures du 36 au 41.",
    questions: [{ question: "Taillent-elles grand ?", reponse: "Elles taillent normalement : prenez votre pointure habituelle." }],
  },
  {
    id: "gel-nettoyant", nom: "Gel nettoyant et sérum visage", boutique: "Belle peau", prix: 16000, rayon: "soins", types: ["visage"],
    note: "4,3", avis: "40", stock: 8,
    description: "Duo visage : un gel nettoyant doux et un sérum éclat pour une peau propre, souple et lumineuse au quotidien.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "savons-kojique", nom: "Savons éclat au kojique", boutique: "Zahra Skin", prix: 4500, rayon: "soins", types: ["visage", "corps"],
    note: "4,3", avis: "177", stock: 13,
    description: "Savons au kojique pour unifier le teint et apporter de l'éclat. Utilisation quotidienne, visage et corps.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "fleurs-douche", nom: "Fleurs de douche", boutique: "Zahra Skin", prix: 1500, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "314", stock: 18,
    description: "Fleurs de douche douces, idéales pour faire mousser le gel douche et exfolier en douceur. Coloris assortis.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "lotions-corps", nom: "Lotions corps parfumées", boutique: "Beauty Shop", prix: 7500, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "451", stock: 23,
    description: "Lotions corps parfumées qui hydratent la peau et laissent une senteur agréable toute la journée.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "serum-vitamine-c", nom: "Sérum vitamine C", boutique: "Belle peau", prix: 14000, rayon: "soins", types: ["visage"],
    note: "4,3", avis: "588", stock: 28,
    description: "Sérum à la vitamine C pour raviver l'éclat du visage. À appliquer matin et soir sur peau propre.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "hygiene-intime", nom: "Soins d’hygiène intime", boutique: "Beauty Shop", prix: 6000, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "725", stock: 33,
    description: "Gamme de soins d'hygiène intime douce, pour un confort et une fraîcheur au quotidien.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "cremes-mains", nom: "Crèmes mains et corps", boutique: "Beauty Shop", prix: 5500, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "862", stock: 38,
    description: "Crèmes mains et corps nourrissantes à la texture légère, qui laissent la peau douce sans effet gras.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "huile-soin", nom: "Huile de soin et disques", boutique: "Belle peau", prix: 9500, rayon: "soins", types: ["visage"],
    note: "4,3", avis: "139", stock: 10,
    description: "Huile de soin accompagnée de disques démaquillants, pour nettoyer et nourrir la peau en douceur.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "masques-visage", nom: "Lot de masques visage", boutique: "Zahra Skin", prix: 3500, rayon: "soins", types: ["visage"],
    note: "4,3", avis: "276", stock: 15,
    description: "Lot de masques visage à poser pour hydrater et rafraîchir la peau en quelques minutes.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "bain-bouche", nom: "Bain de bouche fraîcheur", boutique: "Beauty Shop", prix: 3000, rayon: "soins", types: [],
    note: "4,3", avis: "413", stock: 20,
    description: "Bain de bouche à la fraîcheur durable, pour compléter le brossage et garder une haleine nette.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "dentifrices", nom: "Dentifrices dents sensibles", boutique: "Beauty Shop", prix: 2500, rayon: "soins", types: [],
    note: "4,3", avis: "550", stock: 25,
    description: "Dentifrices pour dents sensibles, doux pour les gencives, pour un brossage confortable.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "parfum-oriental", nom: "Parfum oriental en pochette", boutique: "Salihate Shop", prix: 20000, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "687", stock: 30,
    description: "Parfum aux notes orientales présenté en pochette, pratique à offrir ou à emporter partout.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "trio-parfums", nom: "Trio de parfums", boutique: "Salihate Shop", prix: 30000, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "824", stock: 35,
    description: "Trio de parfums en petits formats, pour découvrir plusieurs senteurs ou les glisser dans le sac.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "coffrets-parfums", nom: "Coffrets de parfums", boutique: "Salihate Shop", prix: 25000, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "101", stock: 40,
    description: "Coffrets de parfums élégants, prêts à offrir pour un anniversaire, une fête ou un mariage.",
    questions: [TYPES_DE_PEAU],
  },
  {
    id: "parfum-oud", nom: "Parfum oud en flacon", boutique: "Salihate Shop", prix: 18000, rayon: "soins", types: ["corps"],
    note: "4,3", avis: "238", stock: 12,
    description: "Parfum aux notes boisées d'oud, en flacon, pour une senteur intense et durable.",
    questions: [TYPES_DE_PEAU],
  },
  ...VOILES,
  ...ACCESSOIRES,
  ...MODE,
];

export const PRODUITS = LISTE.map((produit) => ({
  ...produit,
  image: `/assets/images/produit-${produit.id}.jpg`,
  questions: [...produit.questions, ORIGINAUX],
}));

export const trouverProduit = (id) => PRODUITS.find((produit) => produit.id === id);
