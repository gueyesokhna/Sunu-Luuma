import { Link, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteSucces from "../components/EnteteSucces.jsx";
import ListeArticles from "../components/ListeArticles.jsx";
import { jourTitre } from "../dates.js";
import { formaterPrix } from "../formaterPrix.js";
import Introuvable from "./Introuvable.jsx";

export default function Confirmation() {
  const { numero } = useParams();
  const { commandes, prenom } = useCompte();
  const commande = commandes.find((c) => c.numero === numero);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;

  return (
    <div className="confirmation sans-entete">
      <EnteteSucces
        titre={`Merci ${prenom}, votre commande est confirmée\u00a0!`}
        texte={`Paiement ${commande.moyen} reçu. Les vendeuses préparent vos articles.`}
      />
      <div className="confirmation__contenu">
        <dl className="montants">
          <div><dt>N° de commande</dt><dd>{numero}</dd></div>
          <div><dt>Livraison prévue</dt><dd>{jourTitre(commande.livraisonPrevue)}</dd></div>
          <div><dt>Adresse</dt><dd className="montants__adresse">{commande.adresse.lieu.split(",")[0]}</dd></div>
          <div className="montants__total">
            <dt>Total payé</dt>
            <dd>{formaterPrix(commande.montants.total)}</dd>
          </div>
        </dl>
        <ListeArticles articles={commande.articles} />
        <Encadre
          lignes={[{
            icone: "notification",
            titre: "Vous serez notifiée à chaque étape",
            texte: "Par SMS et dans « Mes commandes ».",
          }]}
        />
        <div className="barre-fixe barre-fixe--pile">
          <Link className="bouton bouton--grand" to={`/commandes/${numero}`}>Suivre ma commande</Link>
          <Link className="bouton bouton--texte bouton--grand" to="/">Continuer mes achats</Link>
        </div>
      </div>
    </div>
  );
}
