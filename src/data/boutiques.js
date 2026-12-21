import { BOUTIQUES, RAYONS } from "./catalogue.js";
import { listerComptes } from "./comptes.js";
import { PRODUITS } from "./produits.js";
import { lireProduits } from "./produitsVendeur.js";
import { etatBoutique, lieuDeRamassage } from "./vendeur.js";

/** Types du produit (« Visage »), ou son rayon (« Mode ») s'il n'en a pas. */
function groupesDuProduit({ rayon: idRayon, types }) {
  const rayon = RAYONS.find(({ id }) => id === idRayon);
  return types.length ? rayon.types.filter(({ id }) => types.includes(id)).map(({ nom }) => nom) : [rayon.nom];
}

/**
 * Boutique à montrer aux clientes, ou null. `apercu` : boutique créée par un vendeur dans ce
 * navigateur ; ses produits ne sont pas encore en vente sur le site.
 * `vendeur` : vendeur connecté, dont les données sont les plus à jour.
 */
export function trouverBoutique(id, vendeur) {
  const duCatalogue = BOUTIQUES.find((boutique) => boutique.id === id);
  if (duCatalogue) {
    return {
      ...duCatalogue,
      logo: duCatalogue.image,
      visible: true,
      produits: PRODUITS.filter(({ boutique }) => boutique === duCatalogue.nom)
        .map((produit) => ({ ...produit, groupes: groupesDuProduit(produit) })),
    };
  }

  const proprietaire = [vendeur, ...listerComptes("vendeurs")].find((compte) => compte?.boutique?.adresse === id);
  if (!proprietaire) return null;
  const { boutique, telephone } = proprietaire;
  return {
    ...boutique,
    apercu: true,
    etat: etatBoutique(boutique).nom,
    visible: etatBoutique(boutique).visible,
    lieu: lieuDeRamassage(proprietaire).ville, // l'adresse précise reste privée
    produits: lireProduits(telephone).filter(({ publie }) => publie)
      .map((produit) => ({ ...produit, image: produit.photos[0], groupes: [produit.categorie] })),
  };
}
