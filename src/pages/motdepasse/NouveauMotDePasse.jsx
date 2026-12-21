import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import { useCompte } from "../../CompteContext.jsx";
import CadreCompte from "../../components/CadreCompte.jsx";
import Champ from "../../components/Champ.jsx";
import Icone from "../../components/Icone.jsx";
import { verifierNouveauMotDePasse } from "../../data/comptes.js";
import { useVendeur } from "../../VendeurContext.jsx";
import { ESPACES } from "./espaces.js";

/** Étape 3 : le nouveau mot de passe, puis connexion automatique. Écran absent de la maquette. */
export default function NouveauMotDePasse({ vendeur = false }) {
  const espace = vendeur ? ESPACES.vendeur : ESPACES.acheteur;
  const { state } = useLocation();
  const acheteur = useCompte();
  const boutique = useVendeur();
  const connecte = vendeur ? boutique.vendeur : acheteur.compte;
  const { reinitialiserMotDePasse } = vendeur ? boutique : acheteur;
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  if (connecte) return <Navigate to={state?.de ?? espace.accueil} replace />;
  if (!state?.verifie) return <Navigate to={espace.chemin} replace />;

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    const { nouveau, confirmation } = Object.fromEntries(new FormData(evenement.currentTarget));
    setErreur("");
    setEnvoi(true);
    try {
      verifierNouveauMotDePasse(espace.id, { nouveau, confirmation });
      await reinitialiserMotDePasse({ telephone: state.telephone, nouveau });
    } catch (probleme) {
      setErreur(probleme.message);
      setEnvoi(false);
    }
  };

  return (
    <CadreCompte titre="Nouveau mot de passe" vendeur={vendeur} repli={espace.chemin}>
      <form className="compte__formulaire" onSubmit={envoyer}>
        <Icone nom="logo" className="compte__logo" width="128" height="60" />
        <div className="compte__titre compte__titre--centre">
          <h1>Nouveau mot de passe</h1>
          <p>Choisissez un nouveau mot de passe. Vous serez ensuite connecté(e) à votre compte.</p>
        </div>
        <input className="masque" name="identifiant" autoComplete="username" value={state.telephone} readOnly tabIndex={-1} aria-hidden="true" />
        <Champ
          etiquette="Nouveau mot de passe" name="nouveau" type="password" autoComplete="new-password" minLength="8"
          placeholder="Votre nouveau mot de passe" aide={vendeur ? "Au moins 8 caractères dont un chiffre" : "8 caractères minimum"}
        />
        <Champ
          etiquette="Confirmer le mot de passe" name="confirmation" type="password" autoComplete="new-password"
          placeholder="Le même mot de passe"
        />
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={envoi}>Enregistrer et me connecter</button>
      </form>
      <p className="securite"><Icone nom="cadenas" />Connexion chiffrée et sécurisée</p>
    </CadreCompte>
  );
}
