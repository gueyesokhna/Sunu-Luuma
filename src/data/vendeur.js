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

export const DESCRIPTION_MAX = 200;

export const MOYENS_DE_VERSEMENT = [
  { nom: "Wave", logo: "/assets/images/paiement-wave.png" },
  { nom: "Orange Money", logo: "/assets/images/paiement-orange-money.png" },
];

/** « Beauté d'Awa » → « beaute-d-awa » */
export const creerAdresse = (nom) =>
  nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Vrai si aucune autre boutique n'utilise cette adresse. */
export const adresseLibre = (adresse) =>
  !BOUTIQUES.some(({ id }) => id === adresse) &&
  !listerComptes("vendeurs").some(({ boutique }) => boutique?.adresse === adresse);

/** Où les livreurs récupèrent les colis. Par défaut, l'adresse donnée dans le profil. */
export const lieuDeRamassage = ({ boutique, profil }) =>
  boutique.ramassage ?? { ville: profil?.ville, quartier: profil?.quartier, repere: "" };

/** État affiché de la boutique : { nom, visible }. */
export function etatBoutique({ ouverte = true, vacances = false }) {
  if (vacances) return { nom: "En vacances", visible: false };
  return ouverte ? { nom: "Ouverte", visible: true } : { nom: "Fermée", visible: false };
}

/** Où le vendeur reçoit son argent : { moyen: "Wave", numero: "78 230 41 77" }. */
export function moyenDeVersement({ telephone, profil }) {
  const [moyen, numero] = (profil?.versement ?? `Wave · ${telephone}`).split(" · ");
  return { moyen, numero: numero.replaceAll(" ", "\u00a0") };
}
