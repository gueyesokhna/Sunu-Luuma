import { ETATS } from "../data/commandesVendeur.js";

/** Étiquette de couleur d'une commande reçue par le vendeur. */
export default function BadgeCommande({ etat }) {
  return <span className={`badge badge--${etat}`}>{ETATS[etat].nom}</span>;
}
