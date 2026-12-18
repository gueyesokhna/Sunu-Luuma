import { Link, useLocation, useSearchParams } from "react-router";
import { useActivite } from "../../ActiviteContext.jsx";
import BadgeCommande from "../../components/BadgeCommande.jsx";
import Icone from "../../components/Icone.jsx";
import NoteExemple from "../../components/NoteExemple.jsx";
import { calculerGain, compterArticles, ETATS } from "../../data/commandesVendeur.js";
import { depuis } from "../../dates.js";
import { formaterPrix } from "../../formaterPrix.js";

const ONGLETS = [
  { id: "nouvelles", nom: "Nouvelles", etats: ["nouvelle"], compter: true, vide: "Aucune nouvelle commande pour l'instant." },
  { id: "cours", nom: "En cours", etats: ["preparation", "livraison"], compter: true, vide: "Aucune commande en cours." },
  { id: "terminees", nom: "Terminées", etats: ["livree", "refusee"], vide: "Aucune commande terminée." },
];

function CarteCommande({ commande: { numero, etat, date, cliente, quartier, articles } }) {
  const nombre = compterArticles(articles);
  const { page, action } = ETATS[etat];

  return (
    <li className="cadre carte-commande carte-commande--vendeur">
      <div className="carte-commande__haut">
        <div>
          <h2>Commande {numero}</h2>
          <p>{depuis(date)}</p>
        </div>
        <BadgeCommande etat={etat} />
      </div>
      <p className="carte-commande__cliente"><Icone nom="localisation-16" />{cliente} · {quartier}</p>
      <div className="miniatures">
        {articles.map(({ id, image }) => <img key={id} src={image} alt="" width="48" height="48" />)}
        <p>{nombre} article{nombre > 1 && "s"}</p>
      </div>
      <div className="carte-commande__bas">
        <p>{formaterPrix(calculerGain(articles).brut)}</p>
        <Link
          className={`bouton ${etat === "nouvelle" || etat === "preparation" ? "" : "bouton--secondaire"}`}
          to={`/vendeur/commandes/${numero}${page}`}
          aria-label={`${action} ${numero}`}
        >
          {action}
        </Link>
      </div>
    </li>
  );
}

export default function CommandesVendeur() {
  const { state } = useLocation();
  const { commandes } = useActivite();
  const [parametres, setParametres] = useSearchParams();
  const onglet = ONGLETS.find(({ id }) => id === parametres.get("statut")) ?? ONGLETS[0];
  const dansOnglet = ({ etats }) => commandes.filter(({ etat }) => etats.includes(etat));
  const visibles = dansOnglet(onglet);

  return (
    <div className="mes-commandes">
      <h1 className="masque">Mes commandes</h1>
      {state?.message && <p className="message" role="status">{state.message}</p>}
      <div className="puces puces--defilement defilement" role="group" aria-label="Statut des commandes">
        {ONGLETS.map((autre) => (
          <button
            key={autre.id} className="puce" type="button" aria-pressed={autre === onglet}
            onClick={() => setParametres(autre === ONGLETS[0] ? {} : { statut: autre.id }, { replace: true })}
          >
            {autre.nom}{autre.compter && ` (${dansOnglet(autre).length})`}
          </button>
        ))}
      </div>
      {visibles.length > 0
        ? <ul className="commandes">{visibles.map((c) => <CarteCommande key={c.numero} commande={c} />)}</ul>
        : <p className="liste__vide" role="status">{onglet.vide}</p>}
      <NoteExemple>Commandes d'exemple, en attendant vos premières ventes.</NoteExemple>
    </div>
  );
}
