import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Champ from "../../components/Champ.jsx";
import Icone from "../../components/Icone.jsx";
import { normaliserTelephone, verifierNumeroConnu } from "../../data/comptes.js";
import { ESPACES } from "./espaces.js";

/** Étape 1 : le numéro du compte. */
export default function MotDePasseOublie({ vendeur = false }) {
  const espace = vendeur ? ESPACES.vendeur : ESPACES.acheteur;
  const naviguer = useNavigate();
  const { state } = useLocation(); // { de, telephone } : page à rouvrir une fois connecté, numéro déjà saisi
  const [erreur, setErreur] = useState("");

  const envoyer = (evenement) => {
    evenement.preventDefault();
    const telephone = normaliserTelephone(new FormData(evenement.currentTarget).get("telephone"));
    if (!telephone) return setErreur("Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.");
    try {
      verifierNumeroConnu(espace.id, telephone);
    } catch (probleme) {
      return setErreur(probleme.message);
    }
    naviguer(`${espace.chemin}/code`, { state: { ...state, telephone } });
  };

  return (
    <CadreCompte titre="Mot de passe oublié" vendeur={vendeur} repli={espace.connexion}>
      <form className="compte__formulaire" onSubmit={envoyer}>
        <Icone nom="logo" className="compte__logo" width="128" height="60" />
        <div className="compte__titre compte__titre--centre">
          <h1>Mot de passe oublié ?</h1>
          <p>Saisissez le numéro de téléphone de votre compte {espace.nom}. Nous vous envoyons un code de vérification par SMS.</p>
        </div>
        <Champ
          etiquette="Numéro de téléphone" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 77 123 45 67" defaultValue={state?.telephone} erreur={erreur}
        />
        <button className="bouton bouton--grand" type="submit">Envoyer le code par SMS</button>
        <p className="compte__lien">
          Vous vous souvenez ? <Link to={espace.connexion} state={state}>Se connecter</Link>
        </p>
      </form>
      <p className="securite"><Icone nom="cadenas" />Connexion chiffrée et sécurisée</p>
    </CadreCompte>
  );
}
