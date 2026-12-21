import { useState } from "react";
import { Navigate, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import SaisieCode from "../components/SaisieCode.jsx";
import Introuvable from "./Introuvable.jsx";

const LONGUEUR = 4;

/** Si le scan est impossible : l'acheteur saisit son code à 4 chiffres pour confirmer la remise. */
export default function SaisieRemise() {
  const { numero } = useParams();
  const { commandes, confirmerRemise } = useCompte();
  const [code, setCode] = useState("");
  const [erreur, setErreur] = useState("");
  const commande = commandes.find((c) => c.numero === numero);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;
  if (commande.recueLe) return <Navigate to={`/commandes/${numero}/livree`} replace />;

  const valider = (evenement) => {
    evenement.preventDefault();
    if (confirmerRemise(numero, code, "code")) return;
    setErreur("Ce code n'est pas le bon. Vérifiez les 4 chiffres sur l'écran « Code de remise ».");
    setCode("");
    evenement.currentTarget.querySelector("input").focus();
  };

  return (
    <>
      <EnteteRetour titre="Saisir le code" balise="p" repli={`/commandes/${numero}/code`} panier={false} />
      <form className="remise" onSubmit={valider}>
        <div className="remise__intro">
          <h1>Saisissez votre code de remise</h1>
          <p>Le scan ne fonctionne pas ? Entrez les 4 chiffres de votre code de remise pour confirmer la livraison.</p>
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
          <p>Commande {numero} · Livreur Ibrahima</p>
          <p>Ne validez qu’une fois votre colis en main. Le code ne peut être utilisé qu’une seule fois.</p>
        </div>
        <div className="barre-fixe">
          <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR}>Confirmer la livraison</button>
        </div>
      </form>
    </>
  );
}
