import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { FenetreAdmin, InformationAdmin, InfosAdmin as Infos } from "../../components/OutilsAdmin.jsx";
import { DOSSIERS, TAUX_COMMISSION } from "../../data/admin.js";
import { formaterPrix, formaterPrixCourt } from "../../formaterPrix.js";

const ETATS = {
  validee: { libelle: "Validée", classe: "badge--livree", resultat: "Boutique validée et mise en ligne." },
  refusee: { libelle: "Refusée", classe: "badge--nouvelle", resultat: "Dossier refusé, motif envoyé." },
};

/** Aperçu de la vitrine telle que les acheteuses la verront après validation. */
function FenetreVitrine({ dossier, onFermer }) {
  return (
    <FenetreAdmin
      titre="Aperçu de la vitrine"
      texte="Voici ce que verront les acheteuses si le dossier est validé."
      onFermer={onFermer}
      actions={(fermer) => <button className="bouton bouton--admin" type="button" onClick={fermer}>Fermer l'aperçu</button>}
    >
      <div className="vitrine-admin__entete">
        <img src={`/assets/images/admin-logo-${dossier.id}.jpg`} alt="" width="56" height="56" />
        <p>
          <strong>{dossier.boutique}</strong>
          <span>{dossier.categorie} · {dossier.responsable} · {dossier.ville}</span>
        </p>
      </div>
      <p className="vitrine-admin__devise">« À chacun sa vitrine »</p>
      <ul className="vitrine-admin__produits">
        {dossier.produits.map((produit) => (
          <li key={produit.nom}>
            <img src={`/assets/images/${produit.photo}.jpg`} alt="" width="136" height="120" />
            <span>{produit.nom}</span>
            <strong>{formaterPrixCourt(produit.prix)}</strong>
          </li>
        ))}
      </ul>
      <InformationAdmin icone="oeil-18" taille={18}>
        Vitrine non publiée · visible uniquement par l'équipe tant que le dossier n'est pas validé.
      </InformationAdmin>
    </FenetreAdmin>
  );
}

/** Le motif part par SMS à la vendeuse, qui peut corriger son dossier. */
function FenetreRefus({ dossier, onRefuser, onFermer }) {
  const [motif, setMotif] = useState("");
  return (
    <FenetreAdmin
      titre="Refuser le dossier"
      texte={`${dossier.responsable} recevra ce motif par SMS au ${dossier.telephone} et pourra compléter son dossier.`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!motif.trim()} onClick={() => onRefuser(motif.trim())}>Refuser et prévenir</button>
        </>
      )}
    >
      <label className="champ-admin">
        <span>Motif du refus</span>
        <textarea
          rows="3"
          placeholder="Par exemple : les prix des produits doivent être corrigés."
          value={motif}
          onChange={(evenement) => setMotif(evenement.target.value)}
        />
      </label>
    </FenetreAdmin>
  );
}

export default function DossierVendeuseAdmin() {
  const { id } = useParams();
  const { moderation, decider } = useAdmin();
  const naviguer = useNavigate();
  const [fenetre, setFenetre] = useState(null);
  const dossier = DOSSIERS.find((candidat) => candidat.id === id && candidat.complet);

  if (!dossier) return <Navigate to="/admin/vendeuses" replace />;

  const etat = ETATS[moderation.dossiers[dossier.id]];
  const prenom = dossier.responsable.split(" ")[0];

  const valider = () => {
    decider("dossiers", { [dossier.id]: "validee" });
    naviguer("/admin/vendeuses", {
      state: { toast: { titre: `${dossier.boutique} est validée`, texte: `La boutique est en ligne. ${dossier.responsable} a été prévenue par SMS.` } },
    });
  };

  const refuser = () => {
    decider("dossiers", { [dossier.id]: "refusee" });
    naviguer("/admin/vendeuses", {
      state: { toast: { titre: `Dossier ${dossier.boutique} refusé`, texte: `Le motif a été envoyé par SMS à ${dossier.responsable}.` } },
    });
  };

  return (
    <div className="page-admin">
      <div className="titre-admin">
        <div className="dossier-admin__identite">
          <img src={`/assets/images/admin-logo-${dossier.id}.jpg`} alt="" width="64" height="64" />
          <div>
            <h1>{dossier.boutique}</h1>
            <p>Dossier reçu le {dossier.recuDetail} · {dossier.categorie}</p>
          </div>
        </div>
        <div className="titre-admin__actions dossier-admin__actions">
          <Link className="bouton bouton--texte bouton--admin" to="/admin/vendeuses">Retour à la liste</Link>
          <span className={`badge ${etat?.classe ?? ""}`}>{etat?.libelle ?? "À valider"}</span>
        </div>
      </div>

      <div className="dossier-admin">
        <div className="dossier-admin__principal">
          <section className="carte-admin carte-admin--infos" aria-labelledby="dossier-boutique">
            <div className="carte-admin__entete">
              <h2 id="dossier-boutique">Informations de la boutique</h2>
              <button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setFenetre("vitrine")}>Voir la vitrine</button>
            </div>
            <Infos lignes={[
              ["Nom de la boutique", dossier.boutique],
              ["Catégorie", dossier.categorie],
              ["Ville", dossier.ville],
              ["Zones de livraison", dossier.zonesLivraison],
            ]} />
            <div className="dossier-admin__description">
              <h3>Description</h3>
              <p>{dossier.description}</p>
            </div>
          </section>

          <section className="carte-admin carte-admin--produits" aria-labelledby="dossier-produits">
            <div className="carte-admin__entete">
              <h2 id="dossier-produits">Produits proposés ({dossier.produits.length})</h2>
              <span className="badge">À modérer avant publication</span>
            </div>
            <ul className="dossier-admin__produits">
              {dossier.produits.map((produit) => (
                <li key={produit.nom}>
                  <img src={`/assets/images/${produit.photo}.jpg`} alt="" width="240" height="150" loading="lazy" />
                  <span>{produit.nom}</span>
                  <strong>{formaterPrix(produit.prix)}</strong>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="dossier-admin__cote">
          <section className="carte-admin carte-admin--infos" aria-label="Responsable de la boutique">
            <div className="dossier-admin__responsable">
              <img src={`/assets/images/${dossier.photo}.jpg`} alt="" width="48" height="48" />
              <p><strong>{dossier.responsable}</strong><span>Responsable de la boutique</span></p>
            </div>
            <Infos lignes={[
              ["Téléphone", dossier.telephone],
              ["Numéro", <span className="badge badge--livree" key="numero">Vérifié par SMS</span>],
              ["Pièce d'identité", <span className="badge badge--livree" key="piece">Fournie</span>],
            ]} />
          </section>

          <section className="carte-admin carte-admin--infos" aria-labelledby="dossier-versements">
            <div className="carte-admin__entete"><h2 id="dossier-versements">Versements</h2></div>
            <Infos lignes={[
              ["Moyen", dossier.moyen],
              ["Commission", `${TAUX_COMMISSION * 100} % par vente`],
              ["Versement", "Après chaque livraison"],
            ]} />
          </section>

          <section className="carte-admin dossier-admin__decision" aria-labelledby="dossier-decision">
            <div className="carte-admin__entete"><h2 id="dossier-decision">Décision</h2></div>
            <ul>
              {dossier.controles.map(({ texte, ok }) => (
                <li key={texte}>
                  <Icone nom={ok ? "admin/succes-18" : "admin/alerte-18"} width="18" height="18" />
                  <span>{texte}<span className="masque">{ok ? " : conforme" : " : à vérifier"}</span></span>
                </li>
              ))}
            </ul>
            {etat ? (
              <p className="dossier-admin__resultat">
                {etat.resultat} {prenom} a été prévenue par SMS.
              </p>
            ) : (
              <>
                <button className="bouton bouton--grand bouton--admin-grand" type="button" onClick={valider}>Valider la boutique</button>
                <button className="bouton bouton--secondaire bouton--grand bouton--admin-grand" type="button" onClick={() => setFenetre("refus")}>Refuser le dossier</button>
                <p className="dossier-admin__note">La vendeuse est prévenue par SMS de la décision.</p>
              </>
            )}
          </section>
        </div>
      </div>

      {fenetre === "vitrine" && <FenetreVitrine dossier={dossier} onFermer={() => setFenetre(null)} />}
      {fenetre === "refus" && <FenetreRefus dossier={dossier} onFermer={() => setFenetre(null)} onRefuser={refuser} />}
    </div>
  );
}
