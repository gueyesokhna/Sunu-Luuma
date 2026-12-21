import { createContext, useContext } from "react";
import { changerMotDePasse, creerCompte, modifierCompte, reinitialiserMotDePasse, verifierCompte } from "./data/comptes.js";
import { useStockage } from "./useStockage.js";

const ESPACE = "comptes";
const CompteContext = createContext(null);

/** Personne connectée et ses commandes. */
export function CompteProvider({ children }) {
  const [session, setSession] = useStockage("session", null);
  const [toutes, setToutes] = useStockage("commandes", []); // de tous les comptes de ce navigateur

  const modifierCommande = (numero, changements) =>
    setToutes((liste) => liste.map((c) => (c.numero === numero ? { ...c, ...changements } : c)));

  // Les comptes créés avant « Mes adresses » n'ont qu'une `adresse`.
  const adresses = session?.adresses ?? (session?.adresse ? [{ id: "domicile", nom: "Domicile", ...session.adresse }] : []);
  // { nom, telephone, photo, inscritLe, motDePasseLe, adresses: [{ id, nom, lieu, telephone }] }
  // La première adresse est celle par défaut : c'est `adresse`, utilisée pour les commandes.
  const compte = session && { ...session, adresses, adresse: adresses[0] ?? null };

  const modifier = (changements) => {
    modifierCompte(ESPACE, session.telephone, changements);
    setSession({ ...session, ...changements });
  };

  const valeur = {
    compte,
    prenom: compte?.nom.split(" ")[0],
    inscrire: async (infos) => setSession(await creerCompte(ESPACE, { ...infos, inscritLe: Date.now(), adresses: [] })),
    connecter: async (identifiants) => setSession(await verifierCompte(ESPACE, identifiants)),
    deconnecter: () => setSession(null),
    modifier,
    changerMotDePasse: async (motsDePasse) =>
      modifier({ motDePasseLe: await changerMotDePasse(ESPACE, session.telephone, motsDePasse) }),
    reinitialiserMotDePasse: async (infos) => setSession(await reinitialiserMotDePasse(ESPACE, infos)),
    /** Adresse saisie pendant la commande : met à jour celle par défaut, ou crée la première. */
    changerAdresse: (adresse) =>
      modifier({ adresses: [{ id: Date.now(), nom: "Domicile", ...adresses[0], ...adresse }, ...adresses.slice(1)] }),

    commandes: toutes.filter((c) => c.client === compte?.telephone), // la plus récente d'abord
    prochainNumero: `SL-${24817 + toutes.length}`,
    ajouterCommande: (commande) => setToutes((liste) => [{ ...commande, client: compte.telephone }, ...liste]),
    donnerAvis: (numero, avis) => modifierCommande(numero, { avis }),

    /** Espace livreur : toutes les commandes, sans le code que le client doit donner. */
    livraisons: toutes.map(({ codeRemise: _, ...commande }) => commande),
    /** Vrai si le code est bon : la commande est alors livrée. `remise` : « qr » ou « code ». */
    confirmerRemise: (numero, code, remise) => {
      const commande = toutes.find((c) => c.numero === numero);
      if (!commande || commande.recueLe || commande.codeRemise !== code) return false;
      modifierCommande(numero, { recueLe: new Date().toISOString(), remise });
      return true;
    },
  };

  return <CompteContext value={valeur}>{children}</CompteContext>;
}

export const useCompte = () => useContext(CompteContext);
