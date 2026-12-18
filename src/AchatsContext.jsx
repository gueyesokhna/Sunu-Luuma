import { createContext, useContext } from "react";
import { CODES_PROMO, ZONES } from "./data/catalogue.js";
import { trouverProduit } from "./data/produits.js";
import { useStockage } from "./useStockage.js";

const AchatsContext = createContext(null);

/** Panier, livraison choisie et favoris, partagés par tout le site. */
export function AchatsProvider({ children }) {
  const [panier, setPanier] = useStockage("panier", {}); // { idProduit: quantité }
  const [favoris, setFavoris] = useStockage("favoris", []); // [idProduit]
  const [codePromo, setCodePromo] = useStockage("codePromo", "");
  const [idZone, setIdZone] = useStockage("zone", ZONES[0].id);

  // Un produit retiré du catalogue ne doit plus compter dans le panier.
  const articles = Object.entries(panier)
    .map(([id, quantite]) => ({ produit: trouverProduit(id), quantite }))
    .filter(({ produit }) => produit);

  const zone = ZONES.find(({ id }) => id === idZone) ?? ZONES[0];
  const sousTotal = articles.reduce((total, { produit, quantite }) => total + produit.prix * quantite, 0);
  const reduction = Math.round(sousTotal * (CODES_PROMO[codePromo] ?? 0));

  const valeur = {
    articles, // [{ produit, quantite }]
    nombreArticles: articles.reduce((total, { quantite }) => total + quantite, 0),
    montants: { sousTotal, reduction, livraison: zone.prix, total: sousTotal - reduction + zone.prix },
    ajouterAuPanier: ({ id, stock }) =>
      setPanier((p) => ({ ...p, [id]: Math.min((p[id] ?? 0) + 1, stock) })),
    changerQuantite: (id, quantite) => setPanier((p) => ({ ...p, [id]: quantite })),
    retirerDuPanier: (id) => setPanier(({ [id]: _, ...reste }) => reste),
    viderPanier: () => {
      setPanier({});
      setCodePromo("");
    },
    codePromo,
    setCodePromo,
    zone,
    choisirZone: setIdZone,
    favoris,
    basculerFavori: (id) =>
      setFavoris((f) => (f.includes(id) ? f.filter((autre) => autre !== id) : [...f, id])),
  };

  return <AchatsContext value={valeur}>{children}</AchatsContext>;
}

export const useAchats = () => useContext(AchatsContext);
