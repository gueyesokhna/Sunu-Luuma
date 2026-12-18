import { createContext, useContext } from "react";
import { creerCompte, modifierCompte, verifierCompte } from "./data/comptes.js";
import { useStockage } from "./useStockage.js";

const ESPACE = "comptes";
const CompteContext = createContext(null);

/** Personne connectée et ses commandes. */
export function CompteProvider({ children }) {
  const [compte, setCompte] = useStockage("session", null); // { nom, telephone, adresse }
  const [toutes, setToutes] = useStockage("commandes", []); // de tous les comptes de ce navigateur

  const modifierCommande = (numero, changements) =>
    setToutes((liste) => liste.map((c) => (c.numero === numero ? { ...c, ...changements } : c)));

  const valeur = {
    compte,
    prenom: compte?.nom.split(" ")[0],
    inscrire: async (infos) => setCompte(await creerCompte(ESPACE, { ...infos, adresse: null })),
    connecter: async (identifiants) => setCompte(await verifierCompte(ESPACE, identifiants)),
    deconnecter: () => setCompte(null),
    changerAdresse: (adresse) => {
      modifierCompte(ESPACE, compte.telephone, { adresse });
      setCompte({ ...compte, adresse });
    },

    commandes: toutes.filter((c) => c.client === compte?.telephone), // la plus récente d'abord
    prochainNumero: `SL-${24817 + toutes.length}`,
    ajouterCommande: (commande) => setToutes((liste) => [{ ...commande, client: compte.telephone }, ...liste]),
    confirmerReception: (numero) => modifierCommande(numero, { recueLe: new Date().toISOString() }),
    donnerAvis: (numero, avis) => modifierCommande(numero, { avis }),
  };

  return <CompteContext value={valeur}>{children}</CompteContext>;
}

export const useCompte = () => useContext(CompteContext);
