import { createContext, useContext, useState } from "react";
import { A_TRAITER, ADMIN_DEMO, DOSSIERS, NOTIFICATIONS_PAGE, PRODUITS_A_MODERER, QUESTIONS_A_RELIRE, RETOURS_OUVERTS, TICKETS_OUVERTS } from "./data/admin.js";
import { normaliserTelephone } from "./data/comptes.js";
import { useStockage } from "./useStockage.js";

const AdminContext = createContext(null);

const MODERATION_VIDE = { dossiers: {}, relances: {}, produits: {}, questions: {}, retours: {}, commandes: {}, versements: {}, support: {}, notifications: {}, boutiques: {} };

/**
 * Session de l'équipe Sunu Luuma : mot de passe, puis code SMS (vérification en deux étapes).
 * Garde aussi les décisions de la séance : dossiers, relances, produits, questions, retours et commandes.
 */
export function AdminProvider({ children }) {
  const [admin, setAdmin] = useStockage("sessionAdmin", null);
  // Numéro en attente du code SMS : gardé en mémoire seulement.
  const [attente, setAttente] = useState(null);
  // Démonstration : le mot de passe modifié reste dans le navigateur.
  const [motDePasse, setMotDePasse] = useStockage("motDePasseAdmin", ADMIN_DEMO.motDePasse);
  const [stockee, setModeration] = useStockage("moderationAdmin", MODERATION_VIDE);
  // Les rubriques ajoutées depuis une visite précédente démarrent vides.
  const moderation = { ...MODERATION_VIDE, ...stockee };

  /**
   * `type` : dossiers (validee, refusee, relancee), relances (true), produits (publie, refuse),
   * questions (publie, refuse), retours (echange, rembourse, rejete), commandes (en-cours, annulee),
   * versements ({ lance: true }), support ({ etat: repondu|resolu, reponse }) notifications (true : lue) ou boutiques ({ etat, evenement, heure, motif }).
   */
  const decider = (type, decisions) => setModeration((actuelle) => ({
    ...actuelle,
    [type]: { ...actuelle?.[type], ...decisions },
  }));

  // Un dossier relancé reste à valider ; un dossier validé ou refusé ne l'est plus.
  const dossiersTraites = DOSSIERS.filter(({ id }) => ["validee", "refusee"].includes(moderation.dossiers[id])).length;
  const ticketsResolus = TICKETS_OUVERTS.filter(({ id }) => moderation.support[id]?.etat === "resolu").length;
  const nonLues = NOTIFICATIONS_PAGE.filter(({ id, nonLue }) => nonLue && !moderation.notifications[id]).length;
  const traites = (liste, type) => liste.filter(({ id }) => moderation[type][id]).length;

  const valeur = {
    admin,
    attente,
    motDePasse,
    changerMotDePasse: setMotDePasse,
    moderation,
    decider,
    nonLues,
    aTraiter: {
      ...A_TRAITER,
      vendeuses: A_TRAITER.vendeuses - dossiersTraites,
      produits: PRODUITS_A_MODERER.length - traites(PRODUITS_A_MODERER, "produits"),
      questions: A_TRAITER.questions - traites(QUESTIONS_A_RELIRE, "questions"),
      retours: A_TRAITER.retours - traites(RETOURS_OUVERTS, "retours"),
      support: A_TRAITER.support - ticketsResolus,
    },
    /** Étape 1. Démonstration : seul le compte ADMIN_DEMO est reconnu. */
    identifier: ({ telephone: saisie, motDePasse: saisi }) => {
      const telephone = normaliserTelephone(saisie);
      if (!telephone) throw new Error("Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.");
      if (telephone !== ADMIN_DEMO.telephone || saisi !== motDePasse) {
        throw new Error("Numéro ou mot de passe incorrect.");
      }
      setAttente({ telephone });
    },
    /** Étape 2. Démonstration : tout code à 4 chiffres est accepté. */
    verifierCode: () => {
      const { nom, role, telephone } = ADMIN_DEMO;
      setAdmin({ nom, role, telephone, connecteLe: Date.now() });
      setAttente(null);
    },
    annulerConnexion: () => setAttente(null),
    deconnecter: () => setAdmin(null),
  };

  return <AdminContext value={valeur}>{children}</AdminContext>;
}

export const useAdmin = () => useContext(AdminContext);
