import { useState } from "react";
import { Navigate, useOutletContext } from "react-router";
import { useCompte } from "../../CompteContext.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import SaisieCode from "../../components/SaisieCode.jsx";

const LONGUEUR = 4;

/** Sans scan possible : le livreur saisit les 4 chiffres donnés par le client. */
export default function SaisirCode() {
  const { numero, zone, recueLe } = useOutletContext();
  const { confirmerRemise } = useCompte();
  const [code, setCode] = useState("");
  const [erreur, setErreur] = useState("");

  if (recueLe) return <Navigate to={`/livreur/${numero}/confirmee`} replace />;

  const valider = (evenement) => {
    evenement.preventDefault();
    if (confirmerRemise(numero, code, "code")) return;
    setErreur("Ce code n'est pas le bon. Vérifiez les 4 chiffres avec le client.");
    setCode("");
    evenement.currentTarget.querySelector("input").focus();
  };

  return (
    <>
      <EnteteRetour titre="Saisir le code" balise="p" repli={`/livreur/${numero}`} panier={false} />
      <form className="remise" onSubmit={valider}>
        <div className="remise__intro">
          <h1>Code de remise du client</h1>
          <p>Pas de scan possible ? Demandez au client les 4 chiffres affichés sur son écran « Code de remise ».</p>
        </div>
        <SaisieCode
          className="code--remise"
          longueur={LONGUEUR}
          code={code}
          onCode={(saisi) => {
            setCode(saisi);
            setErreur("");
          }}
        />
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <div className="remise__info">
          <p>Commande {numero} · {zone}</p>
          <p>Le code n’est valable que pour cette commande et ne peut être utilisé qu’une seule fois.</p>
        </div>
        <div className="barre-fixe">
          <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR}>Valider la livraison</button>
        </div>
      </form>
    </>
  );
}
