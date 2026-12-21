import { useState } from "react";
import { Link } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { ToastAdmin, useToast } from "../../components/OutilsAdmin.jsx";
import {
  DERNIERES_COMMANDES, EVOLUTION, MEILLEURES_BOUTIQUES, PERIODES, STATUTS_COMMANDE, TACHES,
  TAUX_COMMISSION, VENDEUSES_ACTIVES, VENTES_SEMAINE,
} from "../../data/admin.js";
import { formaterNombre, formaterPrix, formaterPrixCourt } from "../../formaterPrix.js";
import { telechargerRapport } from "./rapportAdmin.js";

function Indicateur({ chemin, icone, evolution, valeur, libelle }) {
  const contenu = (
    <>
      <span className="kpi-admin__haut">
        <span className="kpi-admin__pastille"><Icone nom={`admin/${icone}`} width="20" height="20" /></span>
        <span className="badge badge--livree">{evolution}</span>
      </span>
      <strong className="kpi-admin__valeur">{valeur}</strong>
      <span className="kpi-admin__libelle">{libelle}</span>
    </>
  );
  return chemin
    ? <Link className="kpi-admin carte-admin" to={chemin}>{contenu}</Link>
    : <div className="kpi-admin carte-admin">{contenu}</div>;
}

/** Ventes des 7 derniers jours : la meilleure journée ressort en bordeaux, le montant s'affiche au survol. */
function VentesSemaine() {
  const meilleur = VENTES_SEMAINE.reduce((a, b) => (b.montant > a.montant ? b : a));
  return (
    <section className="carte-admin ventes-admin" aria-labelledby="ventes-admin-titre">
      <div className="carte-admin__entete">
        <h2 id="ventes-admin-titre">Ventes des 7 derniers jours</h2>
        <Link className="lien-admin" to="/admin/paiements">Voir les paiements</Link>
      </div>
      <ul className="ventes-admin__barres">
        {VENTES_SEMAINE.map(({ jour, montant }) => (
          <li key={jour}>
            <button
              type="button"
              className={jour === meilleur.jour ? "est-meilleur" : undefined}
              aria-label={`${jour} : ${formaterPrix(montant)}`}
            >
              <span className="ventes-admin__piste">
                <span style={{ height: `${(montant / meilleur.montant) * 100}%` }} data-montant={formaterPrixCourt(montant)} />
              </span>
              <span aria-hidden="true">{jour[0].toUpperCase() + jour.slice(1, 3)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="ventes-admin__note">
        <Icone nom="admin/note-statistiques" width="18" height="18" />
        Meilleur jour : {meilleur.jour} · {formaterPrix(meilleur.montant)}
      </p>
    </section>
  );
}

function Taches() {
  const { aTraiter } = useAdmin();
  const total = Object.values(aTraiter).reduce((somme, nombre) => somme + nombre, 0);
  return (
    <section className="carte-admin taches-admin" aria-labelledby="taches-admin-titre">
      <div className="carte-admin__entete">
        <h2 id="taches-admin-titre">À traiter</h2>
        <span className="badge">{total} éléments</span>
      </div>
      <ul>
        {TACHES.map(({ chemin, titre, detail, icone, rubrique }) => (
          <li key={chemin}>
            <Link className="tache-admin" to={chemin}>
              <span className="ligne-flottante__pastille"><Icone nom={`admin/${icone}`} width="18" height="18" /></span>
              <span className="ligne-flottante__texte"><strong>{titre}</strong><span>{detail}</span></span>
              <span className="badge">{aTraiter[rubrique]}</span>
              <Icone nom="admin/chevron-bas" className="tache-admin__chevron" width="18" height="18" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DernieresCommandes() {
  return (
    <section className="carte-admin commandes-admin" aria-labelledby="commandes-admin-titre">
      <div className="carte-admin__entete">
        <h2 id="commandes-admin-titre">Dernières commandes</h2>
        <Link className="lien-admin" to="/admin/commandes">Toutes les commandes</Link>
      </div>
      <table className="tableau-admin">
        <thead>
          <tr><th scope="col">N°</th><th scope="col">Cliente</th><th scope="col">Boutique</th><th scope="col">Total</th><th scope="col">Statut</th></tr>
        </thead>
        <tbody>
          {DERNIERES_COMMANDES.map(({ numero, cliente, boutique, total, statut }) => (
            <tr key={numero}>
              <th scope="row"><Link to={`/admin/commandes/${numero}`}>{numero}</Link></th>
              <td>{cliente}<span className="tableau-admin__boutique">{boutique}</span></td>
              <td className="tableau-admin__colonne-boutique">{boutique}</td>
              <td>{formaterPrixCourt(total)}</td>
              <td><span className={`badge ${STATUTS_COMMANDE[statut].classe}`}>{STATUTS_COMMANDE[statut].libelle}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function MeilleuresBoutiques() {
  return (
    <section className="carte-admin boutiques-admin" aria-labelledby="boutiques-admin-titre">
      <div className="carte-admin__entete">
        <h2 id="boutiques-admin-titre">Meilleures boutiques</h2>
        <p>30 jours</p>
      </div>
      <ol>
        {MEILLEURES_BOUTIQUES.map(({ id, nom, ventes, photo }, index) => (
          <li key={id}>
            <span className="boutiques-admin__rang">{index + 1}</span>
            <img src={`/assets/images/${photo}.jpg`} alt="" width="40" height="40" />
            <Link className="ligne-flottante__texte" to={`/admin/boutiques/${id}`}>
              <strong>{nom}</strong>
              <span>Commission : {formaterPrixCourt(ventes * TAUX_COMMISSION)}</span>
            </Link>
            <span className="boutiques-admin__ventes">{formaterPrixCourt(ventes)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function TableauDeBordAdmin() {
  const { admin, aTraiter } = useAdmin();
  const [periodeId, setPeriodeId] = useState("mois");
  const periode = PERIODES.find(({ id }) => id === periodeId);

  const [toast, afficherToast, fermerToast] = useToast();

  const exporter = () => {
    telechargerRapport({ periode, admin, aTraiter });
    afficherToast({ titre: "Rapport exporté", texte: "Le rapport PDF du tableau de bord est téléchargé." });
  };

  return (
    <div className="tableau-admin-page">
      <div className="titre-admin">
        <div>
          <h1>Bonjour {admin.nom.split(" ")[0]}</h1>
          <p>Voici l'activité de Sunu Luuma {periode.resume}.</p>
        </div>
        <div className="titre-admin__actions">
          <div className="onglets-admin" role="group" aria-label="Période">
            {PERIODES.map(({ id, onglet }) => (
              <button key={id} type="button" aria-pressed={id === periodeId} onClick={() => setPeriodeId(id)}>{onglet}</button>
            ))}
          </div>
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={exporter}>Exporter le rapport</button>
        </div>
      </div>

      <div className="indicateurs-admin" aria-live="polite">
        <Indicateur chemin="/admin/paiements" icone="kpi-portefeuille" evolution={EVOLUTION.ventes} valeur={formaterPrixCourt(periode.ventes)} libelle={periode.libelleVentes} />
        <Indicateur icone="kpi-statistiques" evolution={EVOLUTION.commission} valeur={formaterPrixCourt(periode.ventes * TAUX_COMMISSION)} libelle={`Commission Sunu Luuma (${TAUX_COMMISSION * 100} %)`} />
        <Indicateur chemin="/admin/commandes" icone="kpi-colis" evolution={EVOLUTION.commandes} valeur={formaterNombre(periode.commandes)} libelle="Commandes" />
        <Indicateur chemin="/admin/vendeuses" icone="kpi-boutique" evolution={EVOLUTION.vendeuses} valeur={VENDEUSES_ACTIVES} libelle="Vendeuses actives" />
      </div>

      <div className="grille-admin">
        <VentesSemaine />
        <Taches />
      </div>
      <div className="grille-admin">
        <DernieresCommandes />
        <MeilleuresBoutiques />
      </div>

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
