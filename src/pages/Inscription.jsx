import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import CadreCompte from "../components/CadreCompte.jsx";
import Champ from "../components/Champ.jsx";
import TypeDeCompte from "../components/TypeDeCompte.jsx";
import { normaliserTelephone } from "../data/comptes.js";

export default function Inscription() {
  const { compte, inscrire } = useCompte();
  const { state } = useLocation(); // { de } : page à rouvrir une fois inscrit
  const [accepte, setAccepte] = useState(false);
  const [erreurs, setErreurs] = useState({});
  const [envoi, setEnvoi] = useState(false);

  if (compte) return <Navigate to={state?.de ?? "/"} replace />;

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    const saisie = Object.fromEntries(new FormData(evenement.currentTarget));
    const nom = saisie.nom.trim().replace(/\s+/g, " ");
    const telephone = normaliserTelephone(saisie.telephone);
    const problemes = {
      nom: nom ? undefined : "Entrez votre prénom et votre nom.",
      telephone: telephone ? undefined : "Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.",
    };
    if (problemes.nom || problemes.telephone) return setErreurs(problemes);

    setEnvoi(true);
    setErreurs({});
    try {
      await inscrire({ nom, telephone, motDePasse: saisie.motDePasse });
    } catch (erreur) {
      setErreurs({ general: erreur.message });
      setEnvoi(false);
    }
  };

  return (
    <CadreCompte titre="Créer un compte" photoMobile>
      <form className="compte__formulaire" onSubmit={envoyer}>
        <div className="compte__titre">
          <h1>Rejoignez Sunu Luuma</h1>
          <p>Un seul compte pour commander, payer et suivre vos achats.</p>
        </div>
        <TypeDeCompte autre="/devenir-vendeur" />
        <Champ
          etiquette="Prénom et nom" name="nom" autoComplete="name"
          placeholder="Votre prénom et nom" erreur={erreurs.nom}
        />
        <Champ
          etiquette="Téléphone" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 77 123 45 67" erreur={erreurs.telephone}
        />
        <Champ
          etiquette="Mot de passe" name="motDePasse" type="password" autoComplete="new-password"
          placeholder="Votre mot de passe" minLength="8" aide="8 caractères minimum"
        />
        <label className="case">
          <input type="checkbox" checked={accepte} onChange={(e) => setAccepte(e.target.checked)} />
          J'accepte les conditions d'utilisation et la politique de confidentialité de Sunu Luuma.
        </label>
        {erreurs.general && <p className="erreur" role="alert">{erreurs.general}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={!accepte || envoi}>Créer mon compte</button>
        <p className="compte__lien">
          Déjà un compte ? <Link to="/connexion" state={state}>Se connecter</Link>
        </p>
      </form>
    </CadreCompte>
  );
}
