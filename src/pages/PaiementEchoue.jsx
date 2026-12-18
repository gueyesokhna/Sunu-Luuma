import { Link, Navigate, useLocation } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { useCompte } from "../CompteContext.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { MOYENS_DE_PAIEMENT } from "../data/catalogue.js";
import { formaterPrix } from "../formaterPrix.js";

export default function PaiementEchoue() {
  const { state } = useLocation();
  const { prochainNumero } = useCompte();
  const { articles, montants } = useAchats();
  const moyen = MOYENS_DE_PAIEMENT.find(({ id }) => id === state?.moyen);

  if (!moyen || !articles.length) return <Navigate to="/commande/paiement" replace />;

  return (
    <>
      <EnteteRetour titre="Paiement" balise="p" repli="/commande/paiement" panier={false} />
      <div className="echec">
        <div className="echec__picto"><Icone nom="alerte" /></div>
        <h1>Le paiement n'a pas abouti</h1>
        <p>{moyen.nom} n'a pas confirmé la transaction. Aucun montant n'a été débité de votre compte.</p>

        <dl className="montants">
          <div><dt>Commande</dt><dd>{prochainNumero}</dd></div>
          <div><dt>Moyen choisi</dt><dd>{moyen.nom}</dd></div>
          <div><dt>Montant</dt><dd>{formaterPrix(montants.total)}</dd></div>
        </dl>

        <Encadre
          lignes={[{
            icone: "aide",
            titre: "Que faire ?",
            texte: "Vérifiez votre solde et votre connexion, puis réessayez. Votre panier est conservé.",
          }]}
        />

        <div className="pile">
          <Link
            className="bouton bouton--grand"
            to="/commande/paiement-en-cours"
            replace
            state={{ moyen: moyen.id, nouvelleTentative: true }}
          >
            Réessayer le paiement
          </Link>
          <Link className="bouton bouton--secondaire bouton--grand" to="/commande/paiement" replace state={{ moyen: moyen.id }}>
            Changer de moyen de paiement
          </Link>
        </div>
      </div>
    </>
  );
}
