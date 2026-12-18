// Produits du vendeur, gardés dans ce navigateur. À remplacer par des appels au serveur.
const CLE = "produitsVendeurs";
const SEUIL_STOCK_FAIBLE = 5;

export const COMMISSION = 0.1;
export const PHOTOS_MAX = 6;
export const COULEURS = ["Noir", "Beige", "Bordeaux", "Kaki"];

// Produits d'EXEMPLE de la maquette, montrés tant que le vendeur ne les a pas retirés.
const EXEMPLES = [
  { id: "cerave", nom: "Gamme CeraVe", categorie: "Soins & beauté", prix: 15000, quantite: 12, photo: "cerave.png" },
  { id: "lip-laneige", nom: "Lip Laneige", categorie: "Soins & beauté", prix: 5000, quantite: 2, photo: "lip-laneige.png" },
  { id: "chaussures", nom: "Chaussures tendance", categorie: "Chaussures", prix: 9000, quantite: 7, photo: "chaussures.png" },
  { id: "ensemble", nom: "Ensemble pantalon et chemise", categorie: "Mode", prix: 11000, quantite: 0, photo: "ensemble.jpg" },
  { id: "coffret-bain", nom: "Coffret de bain", categorie: "Soins & beauté", prix: 3000, quantite: null, photo: "coffret-bain.png", publie: false },
].map(({ photo, ...produit }) => ({
  publie: true, description: "", couleurs: [], exemple: true, ...produit, photos: [`/assets/images/produit-${photo}`],
}));

const lire = () => JSON.parse(localStorage.getItem(CLE) ?? "{}");

export const lireProduits = (telephone) => lire()[telephone] ?? EXEMPLES;

/** Lève une erreur à afficher si le navigateur n'a plus de place. */
export function ecrireProduits(telephone, produits) {
  try {
    localStorage.setItem(CLE, JSON.stringify({ ...lire(), [telephone]: produits }));
  } catch {
    throw new Error("Le produit n'a pas pu être enregistré : l'espace est plein. Retirez quelques photos.");
  }
}

/** État affiché d'un produit : { id, nom }. */
export function etatProduit({ publie, quantite }) {
  if (!publie) return { id: "brouillon", nom: "Brouillon" };
  if (!quantite) return { id: "rupture", nom: "Rupture" };
  if (quantite <= SEUIL_STOCK_FAIBLE) return { id: "stock-faible", nom: "Stock faible" };
  return { id: "en-ligne", nom: "En ligne" };
}
