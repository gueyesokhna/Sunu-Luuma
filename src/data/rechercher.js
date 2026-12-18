import { RAYONS } from "./catalogue.js";
import { PRODUITS } from "./produits.js";

const MOTS_VIDES = new Set(["de", "du", "des", "la", "le", "les", "et", "en", "au", "aux", "pour", "un", "une"]);

// « Crème Visage » → ["creme", "visage"], sans accents ni majuscules.
export const decouper = (texte) =>
  texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[a-z0-9]+/g) ?? [];

const INDEX = PRODUITS.map((produit) => {
  const { titre, types } = RAYONS.find(({ id }) => id === produit.rayon);
  const sousRayons = types.filter(({ id }) => produit.types.includes(id)).map(({ nom }) => nom);
  return {
    produit,
    nom: decouper(produit.nom),
    tout: decouper([
      produit.nom, produit.boutique, titre, ...sousRayons, produit.description, produit.motsCles,
    ].join(" ")),
  };
});

/** Produits qui contiennent tous les mots cherchés ; ceux trouvés par leur nom passent d'abord. */
export function rechercher(requete) {
  const mots = decouper(requete)
    .filter((mot) => !MOTS_VIDES.has(mot))
    .map((mot) => (mot.length > 3 ? mot.replace(/[sx]$/, "") : mot)); // « sacs » trouve « sac »
  if (!mots.length) return [];

  const contient = (liste) => mots.every((mot) => liste.some((autre) => autre.startsWith(mot)));
  const trouves = INDEX.filter(({ tout }) => contient(tout));
  return [
    ...trouves.filter(({ nom }) => contient(nom)),
    ...trouves.filter(({ nom }) => !contient(nom)),
  ].map(({ produit }) => produit);
}
