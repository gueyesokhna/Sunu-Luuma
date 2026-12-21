import { verifierNouveauMotDePasse } from "../data/comptes.js";
import Champ from "./Champ.jsx";
import FenetreFormulaire from "./FenetreFormulaire.jsx";

/** Changement du mot de passe. `espace` : "comptes" (acheteurs) ou "vendeurs". `onChanger` lève une erreur si l'ancien est faux. */
export default function FenetreMotDePasse({ titre, espace, telephone, onChanger, onFermer }) {
  const valider = async ({ actuel, nouveau, confirmation }) => {
    verifierNouveauMotDePasse(espace, { nouveau, confirmation });
    await onChanger({ actuel, nouveau });
  };

  return (
    <FenetreFormulaire titre={titre} onEnregistrer={valider} onFermer={onFermer}>
      <input className="masque" name="identifiant" autoComplete="username" value={telephone} readOnly tabIndex={-1} aria-hidden="true" />
      <Champ etiquette="Mot de passe actuel" name="actuel" type="password" autoComplete="current-password" />
      <Champ
        etiquette="Nouveau mot de passe" name="nouveau" type="password" autoComplete="new-password" minLength="8"
        aide={espace === "vendeurs" ? "Au moins 8 caractères dont un chiffre" : "8 caractères minimum"}
      />
      <Champ etiquette="Confirmer le nouveau mot de passe" name="confirmation" type="password" autoComplete="new-password" />
    </FenetreFormulaire>
  );
}
