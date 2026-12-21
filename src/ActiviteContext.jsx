import { createContext, useContext, useState } from "react";
import { calculerGain, creerExemples } from "./data/commandesVendeur.js";
import { useStockage } from "./useStockage.js";
import { useVendeur } from "./VendeurContext.jsx";

const ActiviteContext = createContext(null);

/** Commandes reçues, solde et versements du vendeur connecté, gardés dans ce navigateur. */
export function ActiviteProvider({ children }) {
  const { vendeur: { telephone } } = useVendeur();
  const [enregistree, setEnregistree] = useStockage(`activiteVendeur:${telephone}`, null);
  const [exemples] = useState(creerExemples);
  const [notificationsLues, setNotificationsLues] = useStockage(`notificationsLues:${telephone}`, []);
  const activite = enregistree ?? exemples;
  const { commandes, solde, versements } = activite;

  const valeur = {
    commandes,
    solde,
    versements,
    nouvelles: commandes.filter(({ etat }) => etat === "nouvelle"),
    /** Gains des commandes confirmées mais pas encore livrées. */
    enAttente: commandes
      .filter(({ etat }) => etat === "preparation" || etat === "livraison")
      .reduce((total, { articles }) => total + calculerGain(articles).net, 0),
    modifierCommande: (numero, changements) => setEnregistree({
      ...activite,
      commandes: commandes.map((commande) => (commande.numero === numero ? { ...commande, ...changements } : commande)),
    }),
    retirer: (montant) => setEnregistree({
      ...activite,
      solde: solde - montant,
      versements: [{ id: Date.now().toString(36), date: Date.now(), montant }, ...versements],
    }),
    /** Identifiants des notifications ouvertes ou marquées comme lues. */
    notificationsLues,
    marquerNotifications: (ids) => setNotificationsLues([...new Set([...notificationsLues, ...ids])]),
    /** Vrai si l'exemple a été modifié ; `recommencer` le remet comme au départ. */
    modifiee: Boolean(enregistree),
    recommencer: () => setEnregistree(null),
  };

  return <ActiviteContext value={valeur}>{children}</ActiviteContext>;
}

export const useActivite = () => useContext(ActiviteContext);
