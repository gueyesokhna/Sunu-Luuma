import { Link, Navigate, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import CodeQr from "../components/CodeQr.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { ecrireQr } from "../data/remise.js";
import Introuvable from "./Introuvable.jsx";

/**
 * Code QR à montrer au livreur. Dès qu'il est validé, la page laisse place à « Commande livrée ».
 * En attendant le scan par le livreur (version 2), toucher le QR ou « J'ai reçu ma commande » simule le scan.
 */
export default function CodeRemise() {
  const { numero } = useParams();
  const { commandes } = useCompte();
  const commande = commandes.find((c) => c.numero === numero);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;
  if (commande.recueLe) return <Navigate to={`/commandes/${numero}/livree`} replace />;

  const scan = `/commandes/${numero}/scan`;
  return (
    <>
      <EnteteRetour titre="Code de remise" balise="p" repli={`/commandes/${numero}`} panier={false} />
      <div className="remise remise--code">
        <div className="remise__intro">
          <h1>Faites scanner ce code au livreur</h1>
          <p>
            Le livreur scanne ce QR code quand vous recevez votre colis. Vous pouvez aussi lui donner le code à 4
            chiffres. La commande est alors marquée comme livrée.
          </p>
        </div>
        <section className="cadre remise__carte" aria-label="Votre code de remise">
          <Link className="cadre remise__qr" to={scan} aria-describedby="astuce-scan">
            <CodeQr texte={ecrireQr(commande)} titre={`Code QR de la commande ${numero}`} />
          </Link>
          <p className="remise__astuce" id="astuce-scan">Touchez le QR code pour simuler le scan du livreur</p>
          <p className="remise__ou">Ou donnez ce code à 4 chiffres</p>
          <p className="remise__code">{commande.codeRemise}</p>
          <p className="remise__commande">Commande {numero} · Livreur Ibrahima</p>
        </section>
        <p className="remise__securite">
          <Icone nom="bouclier-20" />
          Ne donnez ce code qu’au moment où vous recevez votre colis. Aucun paiement n’est demandé à la livraison.
        </p>
        <Link className="remise__lien" to={`/commandes/${numero}/saisie`}>Scan impossible ? Saisir le code</Link>
        <div className="barre-fixe">
          <Link className="bouton bouton--grand" to={scan}>J’ai reçu ma commande</Link>
        </div>
      </div>
    </>
  );
}
