import { etatProduit } from "../data/produitsVendeur.js";

/** Étiquette de couleur : En ligne, Stock faible, Rupture ou Brouillon. */
export default function EtatProduit({ produit }) {
  const { id, nom } = etatProduit(produit);
  return <span className={`badge badge--${id}`}>{nom}</span>;
}
