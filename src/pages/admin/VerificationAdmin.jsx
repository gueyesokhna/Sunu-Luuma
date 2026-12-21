import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import CadreAdmin from "../../components/CadreAdmin.jsx";
import Icone from "../../components/Icone.jsx";
import SaisieCode, { RenvoiCode } from "../../components/SaisieCode.jsx";
import { masquerTelephone } from "../../data/admin.js";

const LONGUEUR = 4;

/** Vérification en deux étapes. Démonstration : aucun SMS ne part, tout code à 4 chiffres est accepté. */
export default function VerificationAdmin() {
  const { admin, attente, verifierCode, annulerConnexion } = useAdmin();
  const { state } = useLocation();
  const naviguer = useNavigate();
  const [code, setCode] = useState("");

  if (admin) return <Navigate to={state?.de ?? "/admin"} replace />;
  if (!attente) return <Navigate to="/admin/connexion" replace state={state} />;

  const verifier = (evenement) => {
    evenement.preventDefault();
    verifierCode();
    naviguer(state?.de ?? "/admin", { replace: true });
  };

  return (
    <CadreAdmin>
      <form className="acces-admin__etape" onSubmit={verifier}>
        <Link className="acces-admin__retour" to="/admin/connexion" state={state} onClick={annulerConnexion}>
          <Icone nom="admin/retour-18" width="18" height="18" />Modifier le numéro
        </Link>
        <div className="acces-admin__titre">
          <h1>Vérification en deux étapes</h1>
          <p>
            Cliquez sur les cases pour saisir le code à 4 chiffres envoyé par SMS au{" "}
            <span className="sans-coupure">{masquerTelephone(attente.telephone)}</span>.
          </p>
        </div>
        <SaisieCode longueur={LONGUEUR} code={code} onCode={setCode} className="code--admin" />
        <RenvoiCode icone="admin/horloge-16" />
        <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR}>Se connecter</button>
        <p className="verification__demo">Démonstration : aucun SMS n'est envoyé, saisissez 4 chiffres au choix.</p>
      </form>
    </CadreAdmin>
  );
}
