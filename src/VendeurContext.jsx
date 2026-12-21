import { createContext, useContext, useState } from "react";
import {
  changerMotDePasse, creerCompte, modifierCompte, reinitialiserMotDePasse, verifierCompte, verifierNumeroLibre,
} from "./data/comptes.js";
import { useStockage } from "./useStockage.js";

const ESPACE = "vendeurs";
const VendeurContext = createContext(null);

/** Vendeur connecté : { nom, telephone, activite, inscritLe, profil, boutique, notifications }. Séparé du compte acheteur. */
export function VendeurProvider({ children }) {
  const [vendeur, setVendeur] = useStockage("sessionVendeur", null);
  // Inscription en attente du code SMS. Gardée en mémoire seulement : elle contient le mot de passe.
  const [inscription, setInscription] = useState(null);

  const valeur = {
    vendeur,
    prenom: vendeur?.nom.split(" ")[0],
    inscription,
    preparerInscription: (infos) => {
      verifierNumeroLibre(ESPACE, infos.telephone);
      setInscription(infos);
    },
    validerInscription: async () => {
      setVendeur(await creerCompte(ESPACE, {
        ...inscription, inscritLe: Date.now(), profil: null, boutique: null,
      }));
      setInscription(null);
    },
    connecter: async (identifiants) => setVendeur(await verifierCompte(ESPACE, identifiants)),
    deconnecter: () => setVendeur(null),
    changerMotDePasse: (motsDePasse) => changerMotDePasse(ESPACE, vendeur.telephone, motsDePasse),
    reinitialiserMotDePasse: async (infos) => setVendeur(await reinitialiserMotDePasse(ESPACE, infos)),
    modifier: (changements) => {
      modifierCompte(ESPACE, vendeur.telephone, changements);
      setVendeur({ ...vendeur, ...changements });
    },
  };

  return <VendeurContext value={valeur}>{children}</VendeurContext>;
}

export const useVendeur = () => useContext(VendeurContext);
