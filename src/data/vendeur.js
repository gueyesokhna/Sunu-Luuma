import { BOUTIQUES } from "./catalogue.js";
import { listerComptes } from "./comptes.js";

export const ACTIVITES = [
  "Soins & beauté", "Mode & vêtements", "Voiles & accessoires", "Bijoux & accessoires", "Autre activité",
];

export const VILLES = [
  "Dakar", "Pikine", "Guédiawaye", "Rufisque", "Thiès", "Mbour", "Saint-Louis", "Touba", "Kaolack", "Ziguinchor",
];

export const CATEGORIES = ["Soins & beauté", "Mode", "Voiles", "Accessoires", "Chaussures"];

// Catégories cochées d'avance selon l'activité déclarée à l'inscription.
export const CATEGORIES_PAR_ACTIVITE = {
  "Soins & beauté": ["Soins & beauté"],
  "Mode & vêtements": ["Mode"],
  "Voiles & accessoires": ["Voiles", "Accessoires"],
  "Bijoux & accessoires": ["Accessoires"],
};

/** « Beauté d'Awa » → « beaute-d-awa » */
export const creerAdresse = (nom) =>
  nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Vrai si aucune autre boutique n'utilise cette adresse. */
export const adresseLibre = (adresse) =>
  !BOUTIQUES.some(({ id }) => id === adresse) &&
  !listerComptes("vendeurs").some(({ boutique }) => boutique?.adresse === adresse);

/** Où le vendeur reçoit son argent : { moyen: "Wave", numero: "78 230 41 77" }. */
export function moyenDeVersement({ telephone, profil }) {
  const [moyen, numero] = (profil?.versement ?? `Wave · ${telephone}`).split(" · ");
  return { moyen, numero: numero.replaceAll(" ", "\u00a0") };
}
