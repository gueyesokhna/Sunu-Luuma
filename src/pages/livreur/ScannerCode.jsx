import { useState } from "react";
import { Link, Navigate, useOutletContext } from "react-router";
import { useCompte } from "../../CompteContext.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import LecteurQr from "../../components/LecteurQr.jsx";
import { lireQr } from "../../data/remise.js";

/** Le livreur filme le code QR du client : s'il est bon, la livraison est aussitôt confirmée. */
export default function ScannerCode() {
  const { numero, zone, recueLe } = useOutletContext();
  const { confirmerRemise } = useCompte();
  const [erreur, setErreur] = useState("");

  if (recueLe) return <Navigate to={`/livreur/${numero}/confirmee`} replace />;

  const verifier = (texte) => {
    const lu = lireQr(texte);
    if (!lu) return setErreur("Ce n'est pas un code de remise Sunu Luuma.");
    if (lu.numero !== numero) return setErreur(`Ce code est celui de la commande ${lu.numero}, pas de ${numero}.`);
    setErreur(confirmerRemise(numero, lu.code, "qr") ? "" : "Ce code n'est pas le bon. Demandez au client de rouvrir sa commande.");
  };

  return (
    <>
      <EnteteRetour titre="Scanner le code QR" repli="/livreur" direct panier={false} />
      <div className="remise">
        <div className="cadre livreur livreur--commande">
          <span><Icone nom="colis-noir" /></span>
          <div>
            <p>Commande {numero}</p>
            <p className="livreur__code">À remettre à {zone} · Espace livreur</p>
          </div>
        </div>
        <LecteurQr onLecture={verifier} />
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <p className="remise__note">
          Le scan confirme la remise du colis. La plateforme marque aussitôt la commande comme livrée.
        </p>
        <div className="barre-fixe">
          <Link className="bouton bouton--secondaire bouton--grand" to={`/livreur/${numero}/code`}>
            Saisir le code manuellement
          </Link>
        </div>
      </div>
    </>
  );
}
