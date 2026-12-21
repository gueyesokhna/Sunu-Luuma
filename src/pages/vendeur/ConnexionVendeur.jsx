import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Champ from "../../components/Champ.jsx";
import Icone from "../../components/Icone.jsx";
import TypeDeCompte from "../../components/TypeDeCompte.jsx";
import { normaliserTelephone } from "../../data/comptes.js";
import { useVendeur } from "../../VendeurContext.jsx";

export default function ConnexionVendeur() {
  const { vendeur, connecter } = useVendeur();
  const { state } = useLocation(); // { de } : page à rouvrir une fois connecté
  const [erreurs, setErreurs] = useState({});
  const [envoi, setEnvoi] = useState(false);

  if (vendeur) return <Navigate to={state?.de ?? "/vendeur"} replace />;

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    const { telephone: saisie, motDePasse } = Object.fromEntries(new FormData(evenement.currentTarget));
    const telephone = normaliserTelephone(saisie);
    if (!telephone) return setErreurs({ telephone: "Entrez un numéro à 9 chiffres, par exemple 77 123 45 67." });

    setEnvoi(true);
    setErreurs({});
    try {
      await connecter({ telephone, motDePasse });
    } catch (erreur) {
      setErreurs({ general: erreur.message });
      setEnvoi(false);
    }
  };

  return (
    <CadreCompte titre="Connexion vendeur" vendeur repli="/devenir-vendeur">
      <form className="compte__formulaire" onSubmit={envoyer}>
        <Icone nom="logo" className="compte__logo" width="128" height="60" />
        <div className="compte__titre compte__titre--centre">
          <h1>Votre espace vendeur</h1>
          <p>Connectez-vous pour gérer votre boutique et vos commandes.</p>
        </div>
        <TypeDeCompte actif="Vendeur" autre="/connexion" />
        <Champ
          etiquette="Numéro de téléphone" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 77 123 45 67" erreur={erreurs.telephone}
        />
        <Champ
          etiquette="Mot de passe" name="motDePasse" type="password" autoComplete="current-password"
          placeholder="Votre mot de passe"
        />
        <Link className="compte__oublie" to="/vendeur/mot-de-passe-oublie" state={state}>Mot de passe oublié ?</Link>
        {erreurs.general && <p className="erreur" role="alert">{erreurs.general}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={envoi}>Se connecter</button>
        <p className="compte__lien">Pas encore vendeur ? <Link to="/vendeur/inscription">Devenir vendeur</Link></p>
      </form>
      <p className="securite"><Icone nom="cadenas" />Connexion chiffrée et sécurisée</p>
    </CadreCompte>
  );
}
