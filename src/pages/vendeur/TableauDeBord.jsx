import { useState } from "react";
import { Link } from "react-router";
import GraphiqueVentes from "../../components/GraphiqueVentes.jsx";
import Icone from "../../components/Icone.jsx";
import { etatProduit } from "../../data/produitsVendeur.js";
import { AVIS, PERIODES, VENTES_DE_LA_SEMAINE } from "../../data/tableauDeBord.js";
import { heureLimite, quandLimite } from "../../data/commandesVendeur.js";
import { formaterNombre, formaterPrixCourt } from "../../formaterPrix.js";
import { useActivite } from "../../ActiviteContext.jsx";
import { useProduitsVendeur } from "../../useProduitsVendeur.js";
import { useVendeur } from "../../VendeurContext.jsx";

const RACCOURCIS = [
  { nom: "Ajouter un produit", icone: "plus", lien: "/vendeur/produits/nouveau" },
  { nom: "Voir ma vitrine", icone: "boutiques", lien: "/vendeur/boutique" },
  { nom: "Mes ventes", icone: "statistiques-raccourci", lien: "/vendeur/ventes" },
];

export default function TableauDeBord() {
  const { vendeur, prenom } = useVendeur();
  const { produits } = useProduitsVendeur();
  const { nouvelles } = useActivite();
  const stockFaible = produits.filter((produit) => etatProduit(produit).id === "stock-faible").slice(0, 3);
  const [idPeriode, setIdPeriode] = useState("semaine");
  const { ventes, commandes, visites, evolution, phrase } = PERIODES.find(({ id }) => id === idPeriode);

  const indicateurs = [
    { nom: "Chiffre d'affaires", icone: "portefeuille-20", valeur: formaterPrixCourt(ventes), note: evolution.ventes },
    { nom: "Commandes", icone: "colis-20", valeur: commandes, note: evolution.commandes },
    { nom: "Visites boutique", icone: "oeil", valeur: formaterNombre(visites), note: evolution.visites },
    { nom: "Note moyenne", icone: "etoile-20", valeur: AVIS.moyenne, note: `${AVIS.nombre} avis`, neutre: true },
  ];

  return (
    <div className="tableau">
      <div className="tableau__bienvenue">
        <h1>Bonjour {prenom} <span aria-hidden="true">👋</span></h1>
        <p>Voici l'activité de {vendeur.boutique.nom} {phrase}.</p>
      </div>

      {nouvelles.length > 0 && (
        <section className="alerte" aria-label="Nouvelles commandes">
          <Icone nom="colis-24" />
          <div>
            <p>{nouvelles.length} nouvelle{nouvelles.length > 1 && "s"} commande{nouvelles.length > 1 && "s"}</p>
            <p>{quandLimite(Math.min(...nouvelles.map(({ date }) => heureLimite(date))))}</p>
          </div>
          <Link className="bouton" to="/vendeur/commandes">Voir</Link>
        </section>
      )}

      <section className="tableau__indicateurs" aria-label="Indicateurs">
        <div className="puces" role="group" aria-label="Période">
          {PERIODES.map(({ id, nom }) => (
            <button key={id} className="puce" type="button" aria-pressed={id === idPeriode} onClick={() => setIdPeriode(id)}>
              {nom}
            </button>
          ))}
        </div>
        <dl className="indicateurs">
          {indicateurs.map(({ nom, icone, valeur, note, neutre }) => (
            <div key={nom} className="cadre indicateur">
              <dt>{nom}</dt>
              <dd className="indicateur__valeur">{valeur}</dd>
              <dd className={`indicateur__note ${neutre ? "indicateur__note--neutre" : ""}`}>
                <Icone nom={icone} />{note}
              </dd>
            </div>
          ))}
        </dl>
        <p className="tableau__exemple">Chiffres d'exemple, en attendant vos premières ventes.</p>
      </section>

      <section className="tableau__ventes">
        <div className="section__titre">
          <h2>Ventes de la semaine</h2>
          <Link to="/vendeur/ventes">Détails</Link>
        </div>
        <GraphiqueVentes ventes={VENTES_DE_LA_SEMAINE} />
      </section>

      <section className="tableau__actions">
        <div className="section__titre"><h2>Actions rapides</h2></div>
        <ul className="raccourcis">
          {RACCOURCIS.map(({ nom, icone, lien }) => (
            <li key={nom}><Link to={lien}><span><Icone nom={icone} /></span>{nom}</Link></li>
          ))}
        </ul>
      </section>

      <section className="tableau__stock">
        <div className="section__titre">
          <h2>Stock faible</h2>
          <Link to="/vendeur/produits">Gérer</Link>
        </div>
        {stockFaible.length ? (
          <ul className="pile">
            {stockFaible.map(({ id, nom, photos, quantite }) => (
              <li key={id} className="cadre stock">
                <img src={photos[0]} alt="" width="48" height="48" />
                <div>
                  <p>{nom}</p>
                  <p>{quantite} restant{quantite > 1 ? "s" : ""}</p>
                </div>
                <Link className="bouton bouton--secondaire" to={`/vendeur/produits/${id}`}>Réapprovisionner</Link>
              </li>
            ))}
          </ul>
        ) : <p className="tableau__exemple">Aucun produit bientôt épuisé.</p>}
      </section>
    </div>
  );
}
