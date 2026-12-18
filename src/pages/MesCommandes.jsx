import { Link, useSearchParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import Badge from "../components/Badge.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import { jourAnnee } from "../dates.js";
import { formaterPrix } from "../formaterPrix.js";

// « En attente » et « Annulées » resteront vides tant que ces états n'existent pas côté serveur.
const ONGLETS = [
  { id: "toutes", nom: "Toutes", garder: () => true },
  { id: "attente", nom: "En attente", garder: () => false },
  { id: "cours", nom: "En cours", garder: (c) => !c.recueLe },
  { id: "livrees", nom: "Livrées", garder: (c) => c.recueLe },
  { id: "annulees", nom: "Annulées", garder: () => false },
];

function CarteCommande({ commande: { numero, date, recueLe, articles, montants } }) {
  const nombre = articles.reduce((total, { quantite }) => total + quantite, 0);

  return (
    <li className="cadre carte-commande">
      <div className="carte-commande__haut">
        <div>
          <h2>Commande {numero}</h2>
          <p>{recueLe ? `Livrée le ${jourAnnee(recueLe)}` : `Passée le ${jourAnnee(date)}`}</p>
        </div>
        <Badge livree={Boolean(recueLe)} />
      </div>
      <div className="miniatures">
        {articles.slice(0, 3).map(({ id, image }) => <img key={id} src={image} alt="" width="52" height="52" />)}
        <p>{nombre} article{nombre > 1 ? "s" : ""}</p>
      </div>
      <div className="carte-commande__bas">
        <p>{formaterPrix(montants.total)}</p>
        <Link className={`bouton ${recueLe ? "bouton--secondaire" : ""}`} to={`/commandes/${numero}`}>
          {recueLe ? "Voir le détail" : "Suivre"}
        </Link>
      </div>
    </li>
  );
}

export default function MesCommandes() {
  const { commandes } = useCompte();
  const [parametres, setParametres] = useSearchParams();
  const onglet = ONGLETS.find(({ id }) => id === parametres.get("statut")) ?? ONGLETS[0];
  const visibles = commandes.filter(onglet.garder);

  return (
    <>
      <EnteteRetour titre="Mes commandes" panier={false} />
      <div className="puces puces--defilement defilement" role="group" aria-label="Statut des commandes">
        {ONGLETS.map(({ id, nom }) => (
          <button
            key={id}
            className="puce"
            type="button"
            aria-pressed={id === onglet.id}
            onClick={() => setParametres(id === ONGLETS[0].id ? {} : { statut: id }, { replace: true })}
          >
            {nom}
          </button>
        ))}
      </div>
      <div className="liste">
        {visibles.length > 0
          ? <ul className="commandes">{visibles.map((c) => <CarteCommande key={c.numero} commande={c} />)}</ul>
          : (
            <div className="liste__vide">
              <p>{commandes.length ? "Aucune commande dans cet onglet." : "Vous n'avez pas encore de commande."}</p>
              {!commandes.length && <Link className="bouton" to="/">Découvrir les produits</Link>}
            </div>
          )}
      </div>
    </>
  );
}
