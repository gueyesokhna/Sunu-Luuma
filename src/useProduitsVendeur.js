import { useState } from "react";
import { ecrireProduits, lireProduits } from "./data/produitsVendeur.js";
import { useVendeur } from "./VendeurContext.jsx";

/** Produits du vendeur connecté, et de quoi les modifier. */
export function useProduitsVendeur() {
  const { vendeur: { telephone } } = useVendeur();
  const [produits, setProduits] = useState(() => lireProduits(telephone));

  const remplacer = (suivants) => {
    ecrireProduits(telephone, suivants);
    setProduits(suivants);
  };

  return {
    produits,
    /** Ajoute le produit en tête de liste, ou remplace celui qui a le même identifiant. */
    enregistrer: (produit) => remplacer(
      produits.some(({ id }) => id === produit.id)
        ? produits.map((autre) => (autre.id === produit.id ? produit : autre))
        : [produit, ...produits],
    ),
    supprimer: (id) => remplacer(produits.filter((produit) => produit.id !== id)),
    retirerExemples: () => remplacer(produits.filter(({ exemple }) => !exemple)),
  };
}
