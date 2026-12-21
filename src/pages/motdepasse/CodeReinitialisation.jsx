import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Icone from "../../components/Icone.jsx";
import SaisieCode, { RenvoiCode } from "../../components/SaisieCode.jsx";
import { ESPACES } from "./espaces.js";

const LONGUEUR = 4;
/** « 77 412 58 63 » → « +221 77 ••• •• 63 » */
const masquer = (telephone) => `+221 ${telephone.slice(0, 2)} ••• •• ${telephone.slice(-2)}`.replaceAll(" ", "\u00a0");

/** Étape 2 : le code reçu par SMS. Démonstration : aucun SMS ne part, tout code à 4 chiffres est accepté. */
export default function CodeReinitialisation({ vendeur = false }) {
  const espace = vendeur ? ESPACES.vendeur : ESPACES.acheteur;
  const naviguer = useNavigate();
  const { state } = useLocation();
  const [code, setCode] = useState("");

  if (!state?.telephone) return <Navigate to={espace.chemin} replace />;

  const verifier = (evenement) => {
    evenement.preventDefault();
    naviguer(`${espace.chemin}/nouveau`, { replace: true, state: { ...state, verifie: true } });
  };

  return (
    <CadreCompte titre="Code de réinitialisation" vendeur={vendeur} repli={espace.chemin}>
      <form className="compte__formulaire reinitialisation" onSubmit={verifier}>
        <Icone nom="logo" className="compte__logo" width="128" height="60" />
        <div className="compte__titre compte__titre--centre">
          <h1>Code de réinitialisation</h1>
          <p>Saisissez le code à 4 chiffres reçu par SMS au {masquer(state.telephone)}.</p>
        </div>
        <SaisieCode className="code--large" longueur={LONGUEUR} code={code} onCode={setCode} />
        <RenvoiCode icone="horloge-24" />
        <p className="verification__demo">Démonstration : aucun SMS n'est envoyé, saisissez 4 chiffres au choix.</p>
        <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR}>Vérifier le code</button>
        <p className="compte__lien">
          Mauvais numéro ? <Link to={espace.chemin} state={state}>Modifier le numéro</Link>
        </p>
      </form>
      <p className="securite"><Icone nom="cadenas" />Connexion chiffrée et sécurisée</p>
    </CadreCompte>
  );
}
