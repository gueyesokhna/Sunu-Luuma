import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Icone from "../../components/Icone.jsx";
import { useVendeur } from "../../VendeurContext.jsx";

const LONGUEUR = 6;
const ATTENTE = 45; // secondes avant de pouvoir demander un nouveau code

/** Code reçu par SMS. Démonstration : aucun SMS ne part, tout code à 6 chiffres est accepté. */
export default function VerificationVendeur() {
  const { vendeur, inscription, validerInscription } = useVendeur();
  const [code, setCode] = useState("");
  const [reste, setReste] = useState(ATTENTE);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    if (!reste) return;
    const minuteur = setTimeout(() => setReste(reste - 1), 1000);
    return () => clearTimeout(minuteur);
  }, [reste]);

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
      <form className="verification sans-pied" onSubmit={verifier}>
        <div className="verification__picto"><Icone nom="telephone-sms" /></div>
        <h1>Entrez le code reçu par SMS</h1>
        <p>Nous avons envoyé un code à 6 chiffres au {inscription.telephone}.</p>

        {/* Un seul vrai champ, invisible, posé sur les 6 cases : le collage et le remplissage auto marchent. */}
        <div className="code">
          <input
            aria-label="Code à 6 chiffres"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, LONGUEUR))}
          />
          {Array.from({ length: LONGUEUR }, (_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={index < code.length ? "est-rempli" : index === code.length ? "est-actif" : undefined}
            >
              {code[index]}
            </span>
          ))}
        </div>

        {reste > 0 ? (
          <p className="verification__renvoi">
            <Icone nom="horloge" />Renvoyer le code dans 0:{String(reste).padStart(2, "0")}
          </p>
        ) : (
          <button className="verification__lien" type="button" onClick={() => setReste(ATTENTE)}>Renvoyer le code</button>
        )}
        <Link className="verification__lien" to="/vendeur/inscription">Mauvais numéro ? Modifier</Link>
        <p className="verification__demo">Démonstration : aucun SMS n'est envoyé, saisissez 6 chiffres au choix.</p>
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR || envoi}>Vérifier</button>
      </form>
    </CadreCompte>
  );
}
