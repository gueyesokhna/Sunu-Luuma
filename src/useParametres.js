import { useSearchParams } from "react-router";

/** Filtres et tri d'une liste, gardés dans l'adresse de la page. */
export function useParametres() {
  const [parametres, setParametres] = useSearchParams();

  return {
    parametres,
    /** Remplace les valeurs d'un paramètre ; une liste vide le retire. */
    modifier: (nom, valeurs) =>
      setParametres((avant) => {
        const apres = new URLSearchParams(avant);
        apres.delete(nom);
        valeurs.forEach((valeur) => apres.append(nom, valeur));
        return apres;
      }, { replace: true }),
    /** Retire les paramètres donnés, ou tous. */
    effacer: (...noms) =>
      setParametres((avant) => {
        const apres = new URLSearchParams(noms.length ? avant : undefined);
        noms.forEach((nom) => apres.delete(nom));
        return apres;
      }, { replace: true }),
  };
}
