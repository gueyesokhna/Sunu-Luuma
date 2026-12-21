import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import {
  BarreOutilsAdmin, contient, FenetreAdmin, IdentiteAdmin, InformationAdmin, KpiAdmin, passeFiltres, TableauAdmin,
  telechargerCsv, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import {
  BOUTIQUES_ACTIVES, BOUTIQUES_SUSPENDUES, DOSSIERS, FILTRES_VENDEUSES, initiales, STATISTIQUES_VENDEUSES,
} from "../../data/admin.js";
import { formaterPrixCourt } from "../../formaterPrix.js";

const TOAST_FILTRES = { titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." };

/** Ce que comparent les filtres « Catégorie » et « Zone ». */
const lireFiltre = (groupe, element, choix) => (groupe === "categorie" ? element.filtre : element.zone) === choix;

const COLONNES_DOSSIERS = [
  { id: "boutique", libelle: "Boutique", principal: true },
  { id: "responsable", libelle: "Responsable", largeur: 186 },
  { id: "ville", libelle: "Ville", largeur: 100 },
  { id: "recu", libelle: "Reçu le", largeur: 66 },
  { id: "dossier", libelle: "Dossier", largeur: 124 },
  { id: "action", libelle: "", largeur: 160, action: true },
];

const COLONNES_ACTIVES = [
  { id: "boutique", libelle: "Boutique", principal: true },
  { id: "responsable", libelle: "Responsable", largeur: 180 },
  { id: "produits", libelle: "Produits", largeur: 70, droite: true },
  { id: "ventes", libelle: "Ventes du mois", largeur: 120, droite: true },
  { id: "statut", libelle: "Statut", largeur: 80 },
  { id: "voir", libelle: "", largeur: 44, action: true, masqueMobile: true },
];

const COLONNES_SUSPENDUES = [
  { id: "boutique", libelle: "Boutique", principal: true },
  { id: "motif", libelle: "Motif", largeur: 190 },
  { id: "depuis", libelle: "Depuis", largeur: 70 },
  { id: "action", libelle: "Action", largeur: 150, action: true },
  { id: "voir", libelle: "", largeur: 44, action: true, masqueMobile: true },
];

const voir = <span className="donnees-admin__voir" aria-hidden="true">Voir</span>;

/** Fenêtre de relance d'une boutique suspendue : le message est modifiable avant l'envoi. */
function FenetreRelance({ boutique, onEnvoyer, onFermer }) {
  const [message, setMessage] = useState(boutique.message);
  return (
    <FenetreAdmin
      titre={`Relancer ${boutique.responsable} par SMS`}
      texte={`Boutique ${boutique.nom} · le message part au ${boutique.telephone}.`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button
            className="bouton bouton--admin"
            type="button"
            disabled={!message.trim()}
            onClick={() => { onEnvoyer(); fermer(); }}
          >
            Envoyer le SMS
          </button>
        </>
      )}
    >
      <label className="champ-admin">
        <span>Message</span>
        <textarea rows="4" placeholder="Écrivez votre message…" value={message} onChange={(evenement) => setMessage(evenement.target.value)} />
      </label>
    </FenetreAdmin>
  );
}

export default function VendeusesAdmin() {
  const { moderation, decider, aTraiter } = useAdmin();
  const { pathname, state } = useLocation();
  const naviguer = useNavigate();
  const [onglet, setOnglet] = useState(state?.onglet ?? "a-valider");
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState({});
  const [relance, setRelance] = useState(null);
  const [toast, afficherToast, fermerToast] = useToast(state?.toast ?? null);

  // Le message venu du dossier ne doit pas revenir si la page est rechargée.
  useEffect(() => {
    if (state) naviguer(pathname, { replace: true, state: null });
  }, [state, pathname, naviguer]);

  const valides = DOSSIERS.filter(({ id }) => moderation.dossiers[id] === "validee");
  const actives = [
    ...BOUTIQUES_ACTIVES,
    ...valides.map((dossier) => ({
      id: dossier.id, nom: dossier.boutique, categorie: dossier.categorie, filtre: dossier.filtre, zone: dossier.zone,
      responsable: dossier.responsable, photoResponsable: dossier.photo,
      logo: `admin-logo-${dossier.id}`, produits: dossier.produits.length, ventes: 0,
    })),
  ];
  const totalActives = STATISTIQUES_VENDEUSES.actives + valides.length;

  const onglets = [
    { id: "a-valider", libelle: `À valider (${aTraiter.vendeuses})` },
    { id: "actives", libelle: `Actives (${totalActives})` },
    { id: "suspendues", libelle: `Suspendues (${BOUTIQUES_SUSPENDUES.length})` },
  ];

  const garder = (element, champs) => contient(champs, recherche) && passeFiltres(filtres, element, lireFiltre);
  const dossiers = DOSSIERS.filter((dossier) => garder(dossier, [dossier.boutique, dossier.categorie, dossier.responsable, dossier.ville]));
  const boutiques = actives.filter((boutique) => garder(boutique, [boutique.nom, boutique.categorie, boutique.responsable]));
  const suspendues = BOUTIQUES_SUSPENDUES.filter((boutique) => garder(boutique, [boutique.nom, boutique.responsable, boutique.motif]));
  const vide = recherche.trim() ? `Aucune boutique ne correspond à « ${recherche.trim()} ».` : "Aucune boutique ne correspond à ces filtres.";

  const changerOnglet = (id) => {
    setOnglet(id);
    document.querySelector(".barre-outils-admin")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const relancerDossier = (dossier) => {
    decider("dossiers", { [dossier.id]: "relancee" });
    afficherToast({ titre: "SMS de relance envoyé", texte: dossier.relance });
  };

  const exporter = () => {
    const nom = `sunu-luuma-vendeuses-${onglet}.csv`;
    if (onglet === "a-valider") {
      telechargerCsv(nom, ["Boutique", "Catégorie", "Responsable", "Téléphone", "Ville", "Reçu le", "Dossier"],
        dossiers.map((d) => [d.boutique, d.categorie, d.responsable, d.telephone, d.ville, d.recuLe, d.complet ? "Complet" : "Pièce manquante"]));
    } else if (onglet === "actives") {
      telechargerCsv(nom, ["Boutique", "Catégorie", "Responsable", "Produits", "Ventes du mois (FCFA)"],
        boutiques.map((b) => [b.nom, b.categorie, b.responsable, b.produits, b.ventes]));
    } else {
      telechargerCsv(nom, ["Boutique", "Responsable", "Motif", "Depuis"], suspendues.map((b) => [b.nom, b.responsable, b.motif, b.depuis]));
    }
    afficherToast({ titre: "Liste exportée", texte: "Le fichier des vendeuses (.csv) est téléchargé." });
  };

  const actionDossier = (dossier) => {
    const decision = moderation.dossiers[dossier.id];
    if (decision === "validee") return <span className="badge badge--livree">Validée</span>;
    if (decision === "refusee") return <span className="badge badge--nouvelle">Refusée</span>;
    if (!dossier.complet) {
      return decision === "relancee"
        ? <span className="badge badge--livree">SMS envoyé</span>
        : <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => relancerDossier(dossier)}>Relancer par SMS</button>;
    }
    return <Link className="bouton bouton--admin" to={`/admin/vendeuses/${dossier.id}`}>Examiner</Link>;
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Vendeuses" texte="Validez les nouvelles boutiques et suivez les vendeuses inscrites.">
        <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={exporter}>Exporter la liste</button>
      </TitreAdmin>

      <div className="indicateurs-admin">
        <KpiAdmin icone="kpi-boutique" badge={aTraiter.vendeuses ? STATISTIQUES_VENDEUSES.attenteDepuis : undefined} valeur={aTraiter.vendeuses} libelle="Dossiers à valider" />
        <KpiAdmin icone="kpi-succes" badge={`+${STATISTIQUES_VENDEUSES.nouvellesCeMois + valides.length} ce mois`} classeBadge="badge--livree" valeur={totalActives} libelle="Vendeuses actives" onClick={() => changerOnglet("actives")} />
        <KpiAdmin icone="kpi-alerte" valeur={BOUTIQUES_SUSPENDUES.length} libelle="Boutiques suspendues" onClick={() => changerOnglet("suspendues")} />
        <KpiAdmin icone="kpi-horloge" badge={STATISTIQUES_VENDEUSES.objectif} classeBadge="badge--livree" valeur={STATISTIQUES_VENDEUSES.delaiMoyen} libelle="Délai moyen de validation" />
      </div>

      <BarreOutilsAdmin
        libelleOnglets="Statut des boutiques"
        onglets={onglets}
        actif={onglet}
        onOnglet={setOnglet}
        recherche={recherche}
        onRecherche={setRecherche}
        placeholder="Rechercher une boutique"
        groupes={FILTRES_VENDEUSES}
        filtres={filtres}
        onFiltres={(choix) => { setFiltres(choix); afficherToast(TOAST_FILTRES); }}
      />

      {onglet === "a-valider" && (
        <TableauAdmin
          titre="Dossiers à valider"
          sousTitre="Du plus ancien au plus récent"
          colonnes={COLONNES_DOSSIERS}
          lignes={dossiers}
          cle="id"
          vide={vide}
          cellules={(dossier) => ({
            boutique: <IdentiteAdmin image={`admin-logo-${dossier.id}`} nom={dossier.boutique} detail={dossier.categorie} />,
            responsable: <IdentiteAdmin image={dossier.photo} rond taille={36} nom={dossier.responsable} detail={dossier.telephone} />,
            ville: dossier.ville,
            recu: dossier.recuLe,
            dossier: dossier.complet
              ? <span className="badge badge--livree">Complet</span>
              : <span className="badge badge--nouvelle">Pièce manquante</span>,
            action: actionDossier(dossier),
          })}
        />
      )}

      {onglet === "actives" && (
        <TableauAdmin
          titre="Boutiques actives"
          sousTitre={`${totalActives} boutiques · triées par ventes`}
          colonnes={COLONNES_ACTIVES}
          lignes={boutiques}
          cle="id"
          vide={vide}
          lien={(boutique) => ({ to: `/admin/boutiques/${boutique.id}`, libelle: `Voir la boutique ${boutique.nom}` })}
          cellules={(boutique) => ({
            boutique: <IdentiteAdmin image={boutique.logo} nom={boutique.nom} detail={boutique.categorie} />,
            responsable: <IdentiteAdmin image={boutique.photoResponsable} initiales={initiales(boutique.responsable)} rond taille={32} nom={boutique.responsable} />,
            produits: boutique.produits,
            ventes: formaterPrixCourt(boutique.ventes),
            statut: <span className="badge badge--livree">Active</span>,
            voir,
          })}
        />
      )}

      {onglet === "suspendues" && (
        <TableauAdmin
          titre="Boutiques suspendues"
          sousTitre="Vitrines masquées pour les acheteuses"
          colonnes={COLONNES_SUSPENDUES}
          lignes={suspendues}
          cle="id"
          vide={vide}
          lien={(boutique) => ({ to: `/admin/boutiques/${boutique.id}`, libelle: `Voir la boutique ${boutique.nom}` })}
          cellules={(boutique) => ({
            boutique: <IdentiteAdmin image={boutique.logo} nom={boutique.nom} detail={boutique.responsable} />,
            motif: boutique.motif,
            depuis: <span className="donnees-admin__discret">{boutique.depuis}</span>,
            action: moderation.relances[boutique.id]
              ? <span className="badge badge--livree">Relance envoyée</span>
              : <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setRelance(boutique)}>Relancer par SMS</button>,
            voir,
          })}
        />
      )}

      <InformationAdmin>
        Une boutique n'est visible par les clientes qu'après validation de son dossier. La vendeuse est prévenue par SMS de chaque décision.
      </InformationAdmin>

      {relance && (
        <FenetreRelance
          boutique={relance}
          onFermer={() => setRelance(null)}
          onEnvoyer={() => {
            decider("relances", { [relance.id]: true });
            afficherToast({ titre: "Relance envoyée", texte: `SMS envoyé à ${relance.responsable} · ${relance.telephone}` });
          }}
        />
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
