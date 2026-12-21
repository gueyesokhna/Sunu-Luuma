import { useRef } from "react";
import { Link, Navigate, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import AvisDialogue from "../components/AvisDialogue.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import LivraisonConfirmee from "../components/LivraisonConfirmee.jsx";
import { heure, jourCourt } from "../dates.js";
import Introuvable from "./Introuvable.jsx";

/** Le livreur a validé la remise : récapitulatif, puis avis dans une popup. */
export default function CommandeLivree() {
  const { numero } = useParams();
  const { commandes } = useCompte();
  const avis = useRef(null);
  const commande = commandes.find((c) => c.numero === numero);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;
  const { recueLe, remise, zone, codeRemise } = commande;
  // Sans `remise` : pas encore livrée, ou confirmée avant l'arrivée du code QR.
  if (!remise) return <Navigate to={`/commandes/${numero}`} replace />;

  return (
    <>
      <EnteteRetour titre="Livraison confirmée" balise="p" repli={`/commandes/${numero}`} panier={false} />
      <LivraisonConfirmee
        titre="Commande livrée"
        texte={`Votre livraison est confirmée avec votre code de remise le ${jourCourt(recueLe)} à ${heure(recueLe)}. Merci d’avoir commandé sur Sunu Luuma\u00a0!`}
        lignes={[
          { nom: "Commande", valeur: numero },
          { nom: "Livrée à", valeur: zone },
          { nom: "Confirmation", valeur: `Code de remise · ${heure(recueLe)}` },
          { nom: "Code de remise", valeur: `${codeRemise} · utilisé`, valide: true },
        ]}
      >
        <div className="barre-fixe barre-fixe--pile">
          {!commande.avis && (
            <button className="bouton bouton--grand" type="button" onClick={() => avis.current.showModal()}>
              Donner mon avis
            </button>
          )}
          <Link className="bouton bouton--texte bouton--grand" to="/commandes">Voir mes commandes</Link>
        </div>
      </LivraisonConfirmee>
      <AvisDialogue ref={avis} commande={commande} />
    </>
  );
}
