import { useActivite } from "./ActiviteContext.jsx";
import { calculerGain, heureLimite, quandLimite } from "./data/commandesVendeur.js";
import { etatProduit, lireProduits } from "./data/produitsVendeur.js";
import { VENTES_DE_LA_SEMAINE } from "./data/tableauDeBord.js";
import { moyenDeVersement } from "./data/vendeur.js";
import { ajouterJours } from "./dates.js";
import { formaterPrix } from "./formaterPrix.js";
import { useVendeur } from "./VendeurContext.jsx";

const HEURE = 3_600_000;
const JOUR = 24 * HEURE;
// Le stock faible n'a pas de date : l'alerte est datée de l'ouverture du site (exemple).
const ALERTE_STOCK = Date.now() - 5 * HEURE;

/** Dimanche dernier à 20 h : envoi du récapitulatif de la semaine. */
function dernierRecapitulatif(maintenant) {
  const date = new Date(maintenant);
  date.setDate(date.getDate() - date.getDay());
  date.setHours(20, 0, 0, 0);
  return date > maintenant ? ajouterJours(date, -7).getTime() : date.getTime();
}

const minuscule = (texte) => texte[0].toLowerCase() + texte.slice(1);

/**
 * Notifications du vendeur, de la plus récente à la plus ancienne, tirées de son activité.
 * Lue : ouverte, marquée comme lue, ou de plus d'un jour.
 */
export function useNotificationsVendeur() {
  const { vendeur } = useVendeur();
  const { commandes, versements, notificationsLues: lues, marquerNotifications: marquer } = useActivite();
  const maintenant = Date.now();
  const { moyen } = moyenDeVersement(vendeur);

  const ventes = VENTES_DE_LA_SEMAINE.reduce((total, { montant }) => total + montant, 0);
  const meilleur = VENTES_DE_LA_SEMAINE.reduce((a, b) => (b.montant > a.montant ? b : a));

  const toutes = [
    ...commandes.filter(({ etat }) => etat === "nouvelle").map(({ numero, date, cliente, articles }) => ({
      id: `commande:${numero}`,
      icone: "colis-20",
      titre: `Nouvelle commande ${numero}`,
      texte: `${cliente} · ${formaterPrix(calculerGain(articles).brut)} · ${minuscule(quandLimite(heureLimite(date)))}`,
      date,
      lien: `/vendeur/commandes/${numero}`,
    })),
    ...commandes.filter(({ etat }) => etat === "livree").map(({ numero, livreeLe, articles }) => ({
      id: `livree:${numero}`,
      icone: "livraison-20",
      titre: `Commande ${numero} livrée`,
      texte: maintenant - livreeLe < JOUR
        ? "Code de remise validé · versement en cours"
        : `Code de remise validé · ${formaterPrix(calculerGain(articles).net)} ajoutés au solde`,
      date: livreeLe,
      lien: `/vendeur/commandes/${numero}/suivi`,
    })),
    ...lireProduits(vendeur.telephone).filter((produit) => etatProduit(produit).id === "stock-faible").map(({ id, nom, quantite }) => ({
      id: `stock:${id}:${quantite}`,
      icone: "alerte-20",
      titre: `Stock faible : ${nom}`,
      texte: `Il reste ${quantite} article${quantite > 1 ? "s" : ""} en boutique`,
      date: ALERTE_STOCK,
      lien: `/vendeur/produits/${id}`,
    })),
    ...versements.map(({ id, date, montant }) => ({
      id: `versement:${id}`,
      icone: "portefeuille-20",
      titre: `Versement envoyé : ${formaterPrix(montant)}`,
      texte: `Sur votre compte ${moyen}`,
      date,
      lien: "/vendeur/ventes",
    })),
    {
      id: "question:cerave",
      icone: "question-20",
      titre: "Nouvelle question sur Gamme CeraVe",
      texte: "Une cliente demande la taille du flacon",
      date: maintenant - 11 * JOUR,
      lien: "/vendeur/produits",
    },
    {
      id: `recapitulatif:${dernierRecapitulatif(maintenant)}`,
      icone: "statistiques-20",
      titre: "Votre récapitulatif de la semaine",
      texte: `${formaterPrix(ventes)} de ventes, meilleur jour : ${meilleur.jour}`,
      date: dernierRecapitulatif(maintenant),
      lien: "/vendeur",
    },
  ]
    .map((notification) => ({
      ...notification,
      lue: lues.includes(notification.id) || maintenant - notification.date > JOUR,
    }))
    .sort((a, b) => b.date - a.date);

  return {
    notifications: toutes,
    nonLues: toutes.filter(({ lue }) => !lue).length,
    marquerLue: (id) => marquer([id]),
    toutMarquerLu: () => marquer(toutes.map(({ id }) => id)),
  };
}
