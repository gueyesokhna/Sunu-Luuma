import { useState } from "react";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import {
  BarreOutilsAdmin, contient, FenetreAdmin, IdentiteAdmin, InformationAdmin, passeFiltres, TableauAdmin, TitreAdmin,
  ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import {
  dansTranchePrix, FILTRES_PRODUITS, PRODUITS_A_MODERER, PRODUITS_PUBLIES_TOUS, PRODUITS_REFUSES, TOTAUX_PRODUITS,
} from "../../data/admin.js";
import { formaterNombre, formaterPrix, formaterPrixCourt } from "../../formaterPrix.js";

const PAR_PAGE = 10;

const lireFiltre = (groupe, produit, choix) => (groupe === "categorie" ? produit.filtre === choix : dansTranchePrix(produit.prix, choix));

const COLONNES_PUBLIES = [
  { id: "produit", libelle: "Produit", principal: true },
  { id: "prix", libelle: "Prix", largeur: 96, droite: true },
  { id: "date", libelle: "Publié le", largeur: 96 },
  { id: "ventes", libelle: "Ventes", largeur: 70, droite: true },
  { id: "statut", libelle: "Statut", largeur: 90 },
];

const COLONNES_REFUSES = [
  { id: "produit", libelle: "Produit", principal: true },
  { id: "motif", libelle: "Motif du refus", largeur: 250 },
  { id: "date", libelle: "Refusé le", largeur: 90 },
  { id: "statut", libelle: "Statut", largeur: 90 },
];

/** Fiche d'un produit en attente : contrôle automatique, puis décision de l'équipe. */
function CarteModeration({ produit, decision, onApprouver, onRefuser }) {
  return (
    <li className="carte-admin moderation-admin">
      <img src={`/assets/images/${produit.photo}.jpg`} alt="" width="240" height="170" loading="lazy" />
      <span className="badge badge--brouillon">{produit.categorie}</span>
      <h3>{produit.nom}</h3>
      <p className="moderation-admin__prix">
        <span>{produit.boutique}</span>
        <strong>{formaterPrix(produit.prix)}</strong>
      </p>
      <p className={`moderation-admin__controle${produit.alerte ? " moderation-admin__controle--alerte" : ""}`}>
        <Icone nom={produit.alerte ? "admin/alerte-16" : "admin/succes-16"} width="16" height="16" />
        {produit.alerte ?? "Photo nette · prix cohérent"}
      </p>
      {decision ? (
        <p className="moderation-admin__decision" role="status">
          {decision.etat === "publie"
            ? <span className="badge badge--livree">Publié dans la vitrine</span>
            : <span className="badge badge--nouvelle">Refusé · vendeuse prévenue</span>}
        </p>
      ) : (
        <div className="moderation-admin__actions">
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={onRefuser} aria-label={`Refuser ${produit.nom}`}>Refuser</button>
          <button className="bouton bouton--admin" type="button" onClick={onApprouver} aria-label={`Approuver ${produit.nom}`}>Approuver</button>
        </div>
      )}
    </li>
  );
}

/** Le motif part par SMS à la vendeuse ; l'alerte du contrôle automatique est proposée d'office. */
function FenetreRefus({ produit, onRefuser, onFermer }) {
  const [motif, setMotif] = useState(produit.alerte ?? "");
  return (
    <FenetreAdmin
      titre={`Refuser « ${produit.nom} »`}
      texte={`La vendeuse de ${produit.boutique} reçoit ce motif par SMS et peut corriger son produit depuis son espace vendeur.`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!motif.trim()} onClick={() => { onRefuser(motif.trim()); fermer(); }}>Refuser et prévenir</button>
        </>
      )}
    >
      <label className="champ-admin">
        <span>Motif du refus</span>
        <textarea rows="3" placeholder="Par exemple : la photo ne montre pas le produit réel." value={motif} onChange={(evenement) => setMotif(evenement.target.value)} />
      </label>
    </FenetreAdmin>
  );
}

export default function ProduitsAdmin() {
  const { moderation, decider } = useAdmin();
  const [onglet, setOnglet] = useState("en-attente");
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState({});
  const [page, setPage] = useState(0);
  const [refus, setRefus] = useState(null);
  const [toast, afficherToast, fermerToast] = useToast();

  const decisions = moderation.produits;
  const enAttente = PRODUITS_A_MODERER.filter(({ id }) => !decisions[id]);
  const approuves = PRODUITS_A_MODERER.filter(({ id }) => decisions[id]?.etat === "publie");
  const refuses = PRODUITS_A_MODERER.filter(({ id }) => decisions[id]?.etat === "refuse");

  const publies = [
    ...approuves.map((produit) => ({ ...produit, publieLe: "Aujourd'hui", ventes: 0 })),
    ...PRODUITS_PUBLIES_TOUS,
  ];
  const tousRefuses = [
    ...refuses.map((produit) => ({ ...produit, motif: decisions[produit.id].motif, refuseLe: "Aujourd'hui" })),
    ...PRODUITS_REFUSES,
  ];

  const onglets = [
    { id: "en-attente", libelle: `En attente (${enAttente.length})` },
    { id: "publies", libelle: `Publiés (${publies.length})` },
    { id: "refuses", libelle: `Refusés (${TOTAUX_PRODUITS.refuses + refuses.length})` },
  ];

  const garder = (produit) => contient([produit.nom, produit.boutique], recherche) && passeFiltres(filtres, produit, lireFiltre);
  const vide = recherche.trim() ? `Aucun produit ne correspond à « ${recherche.trim()} ».` : "Aucun produit ne correspond à ces filtres.";
  const cartes = PRODUITS_A_MODERER.filter(garder);
  const publiesFiltres = publies.filter(garder);
  const pages = Math.max(1, Math.ceil(publiesFiltres.length / PAR_PAGE));
  const pageCourante = Math.min(page, pages - 1);
  const visibles = publiesFiltres.slice(pageCourante * PAR_PAGE, (pageCourante + 1) * PAR_PAGE);

  const approuver = (produit) => {
    decider("produits", { [produit.id]: { etat: "publie" } });
    afficherToast({ titre: "Produit publié", texte: `« ${produit.nom} » est maintenant visible dans la vitrine de ${produit.boutique}.` });
  };

  const toutApprouver = () => {
    decider("produits", Object.fromEntries(enAttente.map(({ id }) => [id, { etat: "publie" }])));
    afficherToast({ titre: "Produits publiés", texte: "Les produits en attente sont maintenant visibles dans les vitrines." });
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Produits" texte="Chaque nouveau produit est relu avant d'apparaître dans les vitrines.">
        <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={toutApprouver} disabled={!enAttente.length}>Tout approuver</button>
      </TitreAdmin>

      <BarreOutilsAdmin
        libelleOnglets="Statut des produits"
        onglets={onglets}
        actif={onglet}
        onOnglet={setOnglet}
        recherche={recherche}
        onRecherche={(texte) => { setRecherche(texte); setPage(0); }}
        placeholder="Rechercher un produit"
        groupes={FILTRES_PRODUITS}
        filtres={filtres}
        onFiltres={(choix) => { setFiltres(choix); setPage(0); afficherToast({ titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." }); }}
      />

      {onglet === "en-attente" && (
        cartes.length ? (
          <ul className="moderations-admin" aria-label="Produits à modérer">
            {cartes.map((produit) => (
              <CarteModeration
                key={produit.id}
                produit={produit}
                decision={decisions[produit.id]}
                onApprouver={() => approuver(produit)}
                onRefuser={() => setRefus(produit)}
              />
            ))}
          </ul>
        ) : <p className="carte-admin page-admin__vide">{vide}</p>
      )}

      {onglet === "publies" && (
        <TableauAdmin
          titre="Produits publiés"
          sousTitre={`${formaterNombre(publies.length)} produits en ligne`}
          colonnes={COLONNES_PUBLIES}
          lignes={visibles}
          cle="id"
          vide={vide}
          cellules={(produit) => ({
            produit: <IdentiteAdmin image={produit.photo} vignette taille={44} nom={produit.nom} detail={produit.boutique} />,
            prix: formaterPrixCourt(produit.prix),
            date: <span className="donnees-admin__discret">{produit.publieLe}</span>,
            ventes: produit.ventes,
            statut: <span className="badge badge--livree">Publié</span>,
          })}
        >
          {publiesFiltres.length > PAR_PAGE && (
            <nav className="pagination-admin" aria-label="Pages de produits">
              <p aria-live="polite">
                Affichage de {pageCourante * PAR_PAGE + 1} à {pageCourante * PAR_PAGE + visibles.length} sur {formaterNombre(publiesFiltres.length)}
              </p>
              <div>
                <button className="bouton bouton--secondaire bouton--admin" type="button" disabled={pageCourante === 0} onClick={() => setPage(pageCourante - 1)}>Précédent</button>
                <button className="bouton bouton--secondaire bouton--admin" type="button" disabled={pageCourante >= pages - 1} onClick={() => setPage(pageCourante + 1)}>Suivant</button>
              </div>
            </nav>
          )}
        </TableauAdmin>
      )}

      {onglet === "refuses" && (
        <TableauAdmin
          titre="Produits refusés"
          sousTitre="La vendeuse reçoit le motif par SMS"
          colonnes={COLONNES_REFUSES}
          lignes={tousRefuses.filter(garder)}
          cle="id"
          vide={vide}
          cellules={(produit) => ({
            produit: <IdentiteAdmin image={produit.photo} vignette taille={44} nom={produit.nom} detail={produit.boutique} />,
            motif: produit.motif,
            date: <span className="donnees-admin__discret">{produit.refuseLe}</span>,
            statut: <span className="badge badge--nouvelle">Refusé</span>,
          })}
        />
      )}

      <InformationAdmin icone="alerte-18" taille={18}>
        En cas de refus, la vendeuse reçoit le motif par SMS et peut corriger son produit depuis son espace vendeur.
      </InformationAdmin>

      {refus && (
        <FenetreRefus
          produit={refus}
          onFermer={() => setRefus(null)}
          onRefuser={(motif) => {
            decider("produits", { [refus.id]: { etat: "refuse", motif } });
            afficherToast({ titre: "Produit refusé", texte: `Le motif a été envoyé par SMS à la vendeuse de ${refus.boutique}.` });
          }}
        />
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
