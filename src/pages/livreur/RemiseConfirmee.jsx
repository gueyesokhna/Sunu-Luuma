import { Link, Navigate, useOutletContext } from "react-router";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import LivraisonConfirmee from "../../components/LivraisonConfirmee.jsx";
import { REMISES } from "../../data/remise.js";
import { jourHeure } from "../../dates.js";

export default function RemiseConfirmee() {
  const { numero, zone, recueLe, remise } = useOutletContext();

  if (!remise) return <Navigate to={recueLe ? "/livreur" : `/livreur/${numero}`} replace />;

  const scan = remise === "qr";
  return (
    <>
      <EnteteRetour titre="Livraison confirmée" balise="p" repli="/livreur" direct panier={false} />
      <LivraisonConfirmee
        titre="Livraison confirmée"
        texte={`${scan ? "Code QR scanné" : "Code de remise vérifié"}. Sunu Luuma a été informée\u00a0: la commande est livrée et le vendeur est payé.`}
        lignes={[
          { nom: "Commande", valeur: numero },
          { nom: "Remise à", valeur: zone },
          { nom: scan ? "Heure du scan" : "Heure de remise", valeur: jourHeure(recueLe) },
          { nom: "Méthode", valeur: REMISES[remise].methode, valide: true },
        ]}
      >
        <div className="barre-fixe">
          <Link className="bouton bouton--grand" to="/livreur">Retour à mes livraisons</Link>
        </div>
      </LivraisonConfirmee>
    </>
  );
}
