import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import CadreAdmin from "../../components/CadreAdmin.jsx";
import Champ from "../../components/Champ.jsx";
import { ADMIN_DEMO } from "../../data/admin.js";

export default function ConnexionAdmin() {
  const { admin, identifier } = useAdmin();
  const { state } = useLocation(); // { de } : page à rouvrir une fois connecté
  const naviguer = useNavigate();
  const [erreurs, setErreurs] = useState({});

  if (admin) return <Navigate to={state?.de ?? "/admin"} replace />;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    const { telephone, motDePasse } = Object.fromEntries(new FormData(evenement.currentTarget));
    try {
      identifier({ telephone, motDePasse });
      naviguer("/admin/verification", { state });
    } catch (erreur) {
      setErreurs(erreur.message.startsWith("Entrez") ? { telephone: erreur.message } : { general: erreur.message });
    }
  };

  return (
    <CadreAdmin>
      <form className="acces-admin__etape" onSubmit={envoyer} noValidate>
        <div className="acces-admin__titre">
          <h1>Connexion administrateur</h1>
          <p>Saisissez votre numéro de téléphone et votre mot de passe. Un code de vérification vous sera envoyé par SMS.</p>
        </div>
        <Champ
          etiquette="Numéro de téléphone" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 77 123 45 67" erreur={erreurs.telephone}
        />
        <Champ
          etiquette="Mot de passe" name="motDePasse" type="password" autoComplete="current-password"
          placeholder="Votre mot de passe"
        />
        <Link className="acces-admin__oublie" to="/admin/mot-de-passe-oublie">Mot de passe oublié ?</Link>
        {erreurs.general && <p className="erreur" role="alert">{erreurs.general}</p>}
        <button className="bouton bouton--grand" type="submit">Recevoir le code par SMS</button>
        <p className="verification__demo">
          Démonstration : {ADMIN_DEMO.telephone} · mot de passe {ADMIN_DEMO.motDePasse}
        </p>
      </form>
    </CadreAdmin>
  );
}
