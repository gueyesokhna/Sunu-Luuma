import { startTransition } from "react";
import { useNavigate } from "react-router";
import { useVendeur } from "./VendeurContext.jsx";

/** Déconnecte le vendeur et revient à l'accueil du site. */
export function useDeconnexionVendeur() {
  const naviguer = useNavigate();
  const { deconnecter } = useVendeur();

  // Les deux ensemble : sinon l'espace, déjà fermé, renverrait à la page de connexion.
  return () => startTransition(() => {
    naviguer("/");
    deconnecter();
  });
}
