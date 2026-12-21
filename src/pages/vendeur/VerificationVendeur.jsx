import { useState } from "react";
import { Link, Navigate } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Icone from "../../components/Icone.jsx";
import SaisieCode, { RenvoiCode } from "../../components/SaisieCode.jsx";
import { useVendeur } from "../../VendeurContext.jsx";

const LONGUEUR = 4;

/** Code reçu par SMS. Démonstration : aucun SMS ne part, tout code à 4 chiffres est accepté. */
export default function VerificationVendeur() {
  const { vendeur, inscription, validerInscription } = useVendeur();
  const [code, setCode] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");

  if (vendeur) return <Navigate to="/vendeur" replace />;
  if (!inscription) return <Navigate to="/vendeur/inscription" replace />;

  const verifier = async (evenement) => {
    evenement.preventDefault();
    setEnvoi(true);
    try {
      await validerInscription();
    } catch (probleme) {
      setErreur(probleme.message);
      setEnvoi(false);
    }
  };

  return (
    <CadreCompte titre="Vérification" vendeur repli="/vendeur/inscription">
      <form className="verification" onSubmit={verifier}>
        <div className="verification__picto"><Icone nom="telephone-sms" /></div>
        <h1>Entrez le code reçu par SMS</h1>
        <p>Nous avons envoyé un code à 4 chiffres au {inscription.telephone}.</p>

        <SaisieCode longueur={LONGUEUR} code={code} onCode={setCode} />

        <RenvoiCode />
        <Link className="verification__lien" to="/vendeur/inscription">Mauvais numéro ? Modifier</Link>
        <p className="verification__demo">Démonstration : aucun SMS n'est envoyé, saisissez 4 chiffres au choix.</p>
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR || envoi}>Vérifier</button>
      </form>
    </CadreCompte>
  );
}
