import { useRef, useState } from "react";
import { Link } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import {
  BarreOutilsAdmin, contient, FenetreAdmin, InfosAdmin, passeFiltres, TableauAdmin, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import { COMMANDES, FILTRES_RETOURS, RETOURS_OUVERTS, RETOURS_RESOLUS, STATISTIQUES_RETOURS, STATUTS_RETOUR } from "../../data/admin.js";
import { formaterPrixCourt } from "../../formaterPrix.js";

const COLONNES_OUVERTS = [
  { id: "retour", libelle: "Retour", largeur: 72, principal: true },
  { id: "cliente", libelle: "Cliente" },
  { id: "motif", libelle: "Motif" },
  { id: "statut", libelle: "Statut", largeur: 104 },
];

const COLONNES_RESOLUS = [
  { id: "retour", libelle: "Retour", largeur: 90, principal: true },
  { id: "produit", libelle: "Produit" },
  { id: "cliente", libelle: "Cliente", largeur: 140 },
  { id: "decision", libelle: "Décision", largeur: 140 },
  { id: "date", libelle: "Clôturé le", largeur: 90 },
];

const RESULTATS = {
  echange: "Échange proposé : la vendeuse renvoie l'article une fois le colis récupéré.",
  rembourse: "Remboursement lancé : la cliente est remboursée sous 48 h.",
  rejete: "Demande rejetée : la commande reste acquise à la vendeuse.",
};

const moyenDe = (numero) => {
  const paiement = COMMANDES.find((commande) => commande.numero === numero)?.paiement ?? "Wave";
  return paiement === "Carte" ? "carte bancaire" : paiement;
};

/** Le motif part par SMS à la cliente et à la vendeuse. */
function FenetreRejet({ retour, onRejeter, onFermer }) {
  const [motif, setMotif] = useState("");
  return (
    <FenetreAdmin
      titre="Rejeter la demande"
      texte={`${retour.cliente} et ${retour.boutique} reçoivent ce motif par SMS. La commande reste acquise à la vendeuse.`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!motif.trim()} onClick={() => { onRejeter(motif.trim()); fermer(); }}>Rejeter et prévenir</button>
        </>
      )}
    >
      <label className="champ-admin">
        <span>Raison du refus</span>
        <textarea
          rows="3"
          placeholder="Par exemple : le délai de retour de 7 jours est dépassé."
          value={motif}
          onChange={(evenement) => setMotif(evenement.target.value)}
        />
      </label>
    </FenetreAdmin>
  );
}

/** Pièces du dossier et décision de l'équipe pour un retour ouvert. */
function DetailRetour({ retour, decision, motif, onDecider, zone }) {
  const statut = STATUTS_RETOUR[decision ?? retour.statut];
  return (
    <section className="carte-admin retour-admin" aria-labelledby="retour-titre" ref={zone} tabIndex="-1">
      <div className="carte-admin__entete">
        <h2 id="retour-titre">Retour {retour.id}</h2>
        <span className={`badge ${statut.classe}`}>{statut.libelle}</span>
      </div>
      <div className="retour-admin__article">
        <img src={`/assets/images/${retour.photo}.jpg`} alt="" width="64" height="64" />
        <p>
          <strong>{retour.produit}</strong>
          <span>
            {retour.boutique} · {formaterPrixCourt(retour.prix)} · <Link to={`/admin/commandes/${retour.commande}`}>commande {retour.commande}</Link>
          </span>
        </p>
      </div>
      <InfosAdmin lignes={[
        ["Cliente", retour.cliente],
        ["Livrée le", retour.livreeLe],
        ["Demande faite", retour.demande],
      ]} />
      <div className="retour-admin__bloc retour-admin__bloc--sable">
        <span>Motif de la cliente</span>
        <p>« {retour.message} »</p>
      </div>
      <div className="retour-admin__photos">
        {retour.photos.map((photo, index) => (
          <img key={photo} src={`/assets/images/${photo}.jpg`} alt={`Photo jointe ${index + 1} par la cliente`} width="100" height="80" loading="lazy" />
        ))}
        <span>{retour.photos.length} photo{retour.photos.length > 1 ? "s" : ""} jointe{retour.photos.length > 1 ? "s" : ""}</span>
      </div>
      <div className="retour-admin__bloc">
        <span>Réponse de {retour.boutique} (via Sunu Luuma)</span>
        <p>« {retour.reponse} »</p>
      </div>
      {decision ? (
        <p className="dossier-admin__resultat" role="status">{RESULTATS[decision]}{decision === "rejete" && motif && ` Raison : ${motif}`}</p>
      ) : (
        <>
          <button className="bouton bouton--grand bouton--admin-grand" type="button" onClick={() => onDecider("echange")}>Proposer un échange</button>
          <div className="retour-admin__actions">
            <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => onDecider("rembourse")}>Rembourser</button>
            <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => onDecider("rejete")}>Rejeter</button>
          </div>
        </>
      )}
      <p className="retour-admin__note">La cliente et la vendeuse sont prévenues par SMS de la décision.</p>
    </section>
  );
}

export default function RetoursAdmin() {
  const { moderation, decider } = useAdmin();
  const [onglet, setOnglet] = useState("ouverts");
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState({});
  const [rejet, setRejet] = useState(false);
  const [choisi, setChoisi] = useState(RETOURS_OUVERTS[0].id);
  const [toast, afficherToast, fermerToast] = useToast();
  const zoneDetail = useRef(null);

  const decisions = moderation.retours;
  const restants = RETOURS_OUVERTS.filter(({ id }) => !decisions[id]);
  const decides = RETOURS_OUVERTS.filter(({ id }) => decisions[id]);
  const rembourses = decides.filter(({ id }) => decisions[id] === "rembourse").reduce((somme, { prix }) => somme + prix, 0);

  const lireFiltre = (groupe, retour, choix) => (groupe === "motif"
    ? retour.motifFiltre === choix
    : (retour.filtre ?? STATUTS_RETOUR[decisions[retour.id]]?.filtre) === choix);
  const garder = (retour) => contient([retour.id, retour.commande, retour.cliente], recherche) && passeFiltres(filtres, retour, lireFiltre);
  const vide = recherche.trim() ? `Aucun retour ne correspond à « ${recherche.trim()} ».` : "Aucun retour ne correspond à ces filtres.";

  const ouverts = RETOURS_OUVERTS.filter(garder);
  const resolus = [
    ...decides.map((retour) => ({
      ...retour, decision: STATUTS_RETOUR[decisions[retour.id]].resolu, classe: STATUTS_RETOUR[decisions[retour.id]].classe, date: "Aujourd'hui",
    })),
    ...RETOURS_RESOLUS,
  ].filter(garder);
  // Le retour affiché reste visible tant qu'il passe la recherche ; sinon, le premier de la liste.
  const retour = ouverts.find(({ id }) => id === choisi) ?? ouverts[0];

  const choisir = (id) => {
    setChoisi(id);
    // Sur une seule colonne, le détail est sous la liste : on l'amène à l'écran.
    if (window.matchMedia("(max-width: 1099.98px)").matches) {
      requestAnimationFrame(() => zoneDetail.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const trancher = (decision, motif) => {
    decider("retours", { [retour.id]: decision, ...(motif && { [`motif-${retour.id}`]: motif }) });
    afficherToast({
      echange: { titre: "Échange proposé", texte: `${retour.echange} ${retour.cliente} a été prévenue par SMS.` },
      rembourse: { titre: "Remboursement lancé", texte: `${formaterPrixCourt(retour.prix)} renvoyés à ${retour.cliente} par ${moyenDe(retour.commande)}.` },
      rejete: { titre: "Demande rejetée", texte: `${retour.cliente} et ${retour.boutique} ont été prévenues par SMS.` },
    }[decision]);
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Retours et litiges" texte="Traitez les demandes couvertes par la garantie de retour Sunu Luuma." />

      <BarreOutilsAdmin
        libelleOnglets="Statut des retours"
        onglets={[
          { id: "ouverts", libelle: `Ouverts (${restants.length})` },
          { id: "resolus", libelle: `Résolus (${STATISTIQUES_RETOURS.resolus + decides.length})` },
        ]}
        actif={onglet}
        onOnglet={setOnglet}
        recherche={recherche}
        onRecherche={setRecherche}
        placeholder="N° de retour ou commande"
        groupes={FILTRES_RETOURS}
        filtres={filtres}
        onFiltres={(choix) => { setFiltres(choix); afficherToast({ titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." }); }}
      />

      {onglet === "ouverts" ? (
        <div className="colonnes-admin colonnes-admin--large">
          <div className="colonnes-admin__principal">
            <TableauAdmin
              titre="Demandes ouvertes"
              colonnes={COLONNES_OUVERTS}
              compact
              lignes={ouverts}
              cle="id"
              vide={vide}
              choix={{ actif: retour?.id, onChoisir: choisir, libelle: (ligne) => `Afficher le retour ${ligne.id} de ${ligne.cliente}` }}
              cellules={(ligne) => {
                const statut = STATUTS_RETOUR[decisions[ligne.id] ?? ligne.statut];
                return {
                  retour: ligne.id,
                  cliente: (
                    <span className="identite-admin__texte">
                      <strong>{ligne.cliente}</strong>
                      <span>{ligne.commande} · {ligne.boutique}</span>
                    </span>
                  ),
                  motif: ligne.motif,
                  statut: <span className={`badge ${statut.classe}`}>{statut.libelle}</span>,
                };
              }}
            />
            <section className="carte-admin carte-admin--infos" aria-labelledby="retours-garantie">
              <div className="carte-admin__entete"><h2 id="retours-garantie">Garantie de retour</h2></div>
              <InfosAdmin lignes={[
                ["Retours ouverts", restants.length],
                ["Résolus ce mois", STATISTIQUES_RETOURS.resolus + decides.length],
                ["Remboursements ce mois", formaterPrixCourt(STATISTIQUES_RETOURS.remboursements + rembourses)],
                ["Délai moyen de traitement", STATISTIQUES_RETOURS.delai],
              ]} />
            </section>
          </div>
          <div className="colonnes-admin__cote">
            {retour
              ? <DetailRetour key={retour.id} retour={retour} decision={decisions[retour.id]} motif={decisions[`motif-${retour.id}`]} onDecider={(decision) => (decision === "rejete" ? setRejet(true) : trancher(decision))} zone={zoneDetail} />
              : <p className="carte-admin page-admin__vide">Choisissez un retour pour voir son dossier.</p>}
          </div>
        </div>
      ) : (
        <TableauAdmin
          titre="Retours résolus"
          sousTitre="Garantie retour Sunu Luuma"
          colonnes={COLONNES_RESOLUS}
          lignes={resolus}
          cle="id"
          vide={vide}
          cellules={(ligne) => ({
            retour: ligne.id,
            produit: (
              <span className="identite-admin__texte">
                <strong>{ligne.produit}</strong>
                <span>{ligne.boutique}</span>
              </span>
            ),
            cliente: ligne.cliente,
            decision: <span className={`badge ${ligne.classe}`}>{ligne.decision}</span>,
            date: <span className="donnees-admin__discret">{ligne.date}</span>,
          })}
        />
      )}

      {rejet && retour && <FenetreRejet retour={retour} onFermer={() => setRejet(false)} onRejeter={(motif) => trancher("rejete", motif)} />}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
