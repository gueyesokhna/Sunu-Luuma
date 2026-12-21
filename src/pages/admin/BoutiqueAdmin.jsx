import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { FenetreAdmin, InfosAdmin as Infos, KpiAdmin, TableauAdmin, ToastAdmin, useToast } from "../../components/OutilsAdmin.jsx";
import { ficheBoutique, initiales, MOTIFS_SUSPENSION } from "../../data/admin.js";
import { formaterPrixCourt } from "../../formaterPrix.js";

const STATUTS = {
  livree: { libelle: "Livrée", classe: "badge--livree" },
  encours: { libelle: "En cours", classe: "" },
  nouvelle: { libelle: "Nouvelle", classe: "badge--nouvelle" },
};

const heure = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

const COLONNES_RECENTES = [
  { id: "numero", libelle: "Commande", largeur: 110, principal: true },
  { id: "cliente", libelle: "Cliente" },
  { id: "montant", libelle: "Montant", largeur: 96, droite: true },
  { id: "date", libelle: "Date", largeur: 76 },
  { id: "statut", libelle: "Statut", largeur: 110 },
];

const COLONNES_CONCERNEES = [
  { id: "numero", libelle: "Commande", largeur: 110, principal: true },
  { id: "cliente", libelle: "Cliente" },
  { id: "montant", libelle: "Montant", largeur: 96, droite: true },
  { id: "payee", libelle: "Payée le", largeur: 84 },
  { id: "statut", libelle: "Statut", largeur: 120 },
];

/** Message libre à la vendeuse, ou relance d'une boutique suspendue (message pré-rempli). */
function FenetreSms({ fiche, relance, onEnvoyer, onFermer }) {
  const prenom = fiche.responsable.split(" ")[0];
  const [message, setMessage] = useState(relance ? `Bonjour ${prenom}, 3 commandes attendent d'être expédiées. Expédiez-les pour réactiver votre boutique.` : "");
  return (
    <FenetreAdmin
      titre={relance ? `Relancer ${fiche.responsable} par SMS` : `Envoyer un SMS à ${fiche.responsable}`}
      texte={relance
        ? `Le message part au ${fiche.telephone}. Les coordonnées des clientes ne sont jamais partagées.`
        : `Le message part au ${fiche.telephone} depuis le numéro de Sunu Luuma.`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!message.trim()} onClick={() => { onEnvoyer(); fermer(); }}>Envoyer le SMS</button>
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

function FenetreSuspendre({ fiche, onSuspendre, onFermer }) {
  const [motif, setMotif] = useState("");
  const [note, setNote] = useState("");
  return (
    <FenetreAdmin
      titre={`Suspendre ${fiche.nom} ?`}
      texte="La vitrine et les produits seront masqués. Les commandes en cours restent à expédier."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!motif} onClick={() => { onSuspendre(motif); fermer(); }}>Suspendre</button>
        </>
      )}
    >
      <div className="champ-admin" role="group" aria-labelledby="motif-suspension">
        <span id="motif-suspension">Motif de la suspension</span>
        <div className="puces-admin">
          {MOTIFS_SUSPENSION.map((libelle) => (
            <button key={libelle} className="puce-admin" type="button" aria-pressed={motif === libelle} onClick={() => setMotif(libelle)}>{libelle}</button>
          ))}
        </div>
      </div>
      <label className="champ-admin">
        <span>Note interne (facultative)</span>
        <textarea rows="3" placeholder="Visible uniquement par l'équipe." value={note} onChange={(evenement) => setNote(evenement.target.value)} />
      </label>
    </FenetreAdmin>
  );
}

function FenetreConfirmation({ titre, texte, avertissement, libelle, danger, onConfirmer, onFermer }) {
  return (
    <FenetreAdmin
      titre={titre}
      texte={texte}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className={`bouton bouton--admin${danger ? " bouton--danger-admin" : ""}`} type="button" onClick={() => { onConfirmer(); fermer(); }}>{libelle}</button>
        </>
      )}
    >
      {avertissement && (
        <p className="information-admin information-admin--rose">
          <Icone nom="admin/alerte-18" width="18" height="18" /><span>{avertissement}</span>
        </p>
      )}
    </FenetreAdmin>
  );
}

const BANDEAUX = {
  suspendue: "rose",
  relance: "ambre",
  reactivee: "vert",
  fermee: "rose",
  suspension: "rose",
  sms: "sable",
};

export default function BoutiqueAdmin() {
  const { id } = useParams();
  const { moderation, decider } = useAdmin();
  const naviguer = useNavigate();
  const [fenetre, setFenetre] = useState(null);
  const [toast, afficherToast, fermerToast] = useToast();
  const fiche = ficheBoutique(id);

  if (!fiche) return <Navigate to="/admin/vendeuses" replace />;

  const decision = moderation.boutiques?.[id] ?? {};
  const etat = decision.etat ?? fiche.etatInitial; // active | suspendue | fermee
  const suspendue = etat === "suspendue";
  const fermee = etat === "fermee";
  const prenom = fiche.responsable.split(" ")[0];
  const nbProduits = fiche.kpis.produits;
  const retour = suspendue || fermee ? { onglet: "suspendues", libelle: "Vendeuses · Suspendues" } : { onglet: "actives", libelle: "Vendeuses · Actives" };

  const noter = (changement) => decider("boutiques", { [id]: { ...decision, ...changement } });

  // Bandeau : l'événement le plus récent, sinon la raison de la suspension.
  let bandeau = null;
  if (decision.evenement === "relance") bandeau = ["relance", `Relance envoyée par SMS à ${fiche.responsable} aujourd'hui à ${decision.heure} · en attente de sa réponse.`];
  else if (decision.evenement === "reactivee") bandeau = ["reactivee", `Boutique réactivée · la vitrine et les ${nbProduits} produits sont de nouveau visibles. ${fiche.responsable} a été prévenue par SMS.`];
  else if (decision.evenement === "fermee") bandeau = ["fermee", `Boutique fermée définitivement · les ${fiche.commandesConcernees.length} commandes concernées sont remboursées aux clientes.`];
  else if (decision.evenement === "suspension") bandeau = ["suspension", `Boutique suspendue · la vitrine et les ${nbProduits} produits sont masqués pour les acheteuses. ${fiche.responsable} a été prévenue par SMS.`];
  else if (decision.evenement === "sms") bandeau = ["sms", `Message envoyé par SMS à ${fiche.responsable} aujourd'hui à ${decision.heure}.`];
  else if (suspendue) bandeau = ["suspendue", `Boutique suspendue depuis le ${fiche.depuisLong} · Motif : ${fiche.motifLong}. La vitrine et les ${nbProduits} produits sont masqués pour les acheteuses pendant la suspension.`];

  const envoyerSms = (relance) => {
    noter({ evenement: relance ? "relance" : "sms", heure: heure() });
    if (relance) decider("relances", { [id]: true });
    afficherToast(relance
      ? { titre: "Relance envoyée", texte: `SMS envoyé à ${fiche.responsable} · ${fiche.telephone}` }
      : { titre: "SMS envoyé", texte: `${fiche.responsable} a reçu votre message.` });
  };

  const reactiver = () => {
    noter({ etat: "active", evenement: "reactivee" });
    afficherToast({ titre: "Boutique réactivée", texte: `${fiche.nom} est de nouveau visible sur Sunu Luuma.` });
  };

  const suspendre = (motif) => {
    noter({ etat: "suspendue", evenement: "suspension", motif, depuis: "9 déc. 2026" });
    afficherToast({ titre: "Boutique suspendue", texte: `${fiche.nom} est masquée · la vendeuse est prévenue par SMS.` });
  };

  const fermer = () => {
    noter({ etat: "fermee", evenement: "fermee" });
    afficherToast({ titre: "Boutique fermée", texte: "Les clientes concernées seront remboursées sous 48 h." });
  };

  const badge = fermee ? { libelle: "Fermée", classe: "badge--brouillon" } : suspendue ? { libelle: "Suspendue", classe: "badge--nouvelle" } : { libelle: "Active", classe: "badge--livree" };
  const historique = [
    ...(decision.motif ? [{ icone: "alerte", ton: "rose", titre: "Suspension manuelle", detail: `${decision.depuis} · ${heure()} · ${decision.motif}` }] : []),
    ...fiche.historique.filter(({ titre }) => !decision.motif || !titre.startsWith("Suspension")),
  ];

  const responsable = (
    <section className="carte-admin carte-admin--infos" aria-label="Responsable">
      <div className="carte-admin__entete"><h2>Responsable</h2></div>
      <div className="dossier-admin__responsable">
        {fiche.photoResponsable
          ? <img src={`/assets/images/${fiche.photoResponsable}.jpg`} alt="" width="48" height="48" />
          : <span className="identite-admin__initiales identite-admin__initiales--grand" aria-hidden="true">{initiales(fiche.responsable)}</span>}
        <p><strong>{fiche.responsable}</strong><span>Vendeuse depuis {fiche.responsableDepuis}</span></p>
      </div>
      <Infos lignes={suspendue || fermee ? [
        ["Téléphone", <span className="sans-coupure" key="t">{fiche.telephone}</span>],
        ["Produits", `${nbProduits} (masqués)`],
        ["Commandes", fiche.totalCommandes],
        ["Note moyenne", fiche.note],
      ] : [
        ["Téléphone", <span className="sans-coupure" key="t">{fiche.telephone}</span>],
        ["Commission", `${fiche.commission} %`],
        ["Prochain versement", fiche.versement],
        ["Retours ce mois", fiche.retours],
      ]} />
    </section>
  );

  return (
    <div className="page-admin">
      <Link className="acces-admin__retour" to="/admin/vendeuses" state={{ onglet: retour.onglet }}>
        <Icone nom="admin/retour-18" width="18" height="18" />{retour.libelle}
      </Link>

      <div className="titre-admin">
        <div className="dossier-admin__identite">
          <img src={`/assets/images/${fiche.logo}.jpg`} alt="" width="64" height="64" />
          <div>
            <h1>{fiche.nom}</h1>
            <p>
              {fiche.responsable} · {fiche.categorie} · {fiche.ville}
              {(suspendue || fermee) && ` · inscrite le ${fiche.inscrite}`}
            </p>
          </div>
        </div>
        <div className="titre-admin__actions dossier-admin__actions">
          <span className={`badge ${badge.classe}`}>{badge.libelle}</span>
          {!fermee && (
            <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setFenetre(suspendue ? "relance" : "sms")}>
              {suspendue ? "Relancer par SMS" : "Contacter par SMS"}
            </button>
          )}
          {suspendue && <button className="bouton bouton--admin" type="button" onClick={() => setFenetre("reactiver")}>Réactiver la boutique</button>}
          {!suspendue && !fermee && <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setFenetre("suspendre")}>Suspendre</button>}
        </div>
      </div>

      {bandeau && (
        <p className={`information-admin information-admin--${BANDEAUX[bandeau[0]]}`} role="status">
          <Icone nom={bandeau[0] === "reactivee" ? "admin/succes-18" : "admin/alerte-18"} width="18" height="18" />
          <span>{bandeau[1]}</span>
        </p>
      )}

      {suspendue || fermee ? (
        <div className="colonnes-admin colonnes-admin--boutique">
          <div className="colonnes-admin__principal">
            <TableauAdmin
              titre="Commandes concernées"
              sousTitre="Payées · en attente d'expédition"
              colonnes={COLONNES_CONCERNEES}
              lignes={fermee ? [] : fiche.commandesConcernees}
              vide="Aucune commande en attente : les commandes ont été remboursées."
              cle="numero"
              compact
              cellules={(commande) => ({
                numero: commande.numero,
                cliente: commande.cliente,
                montant: formaterPrixCourt(commande.montant),
                payee: <span className="donnees-admin__discret">{commande.payee}</span>,
                statut: <span className="badge badge--nouvelle">Non expédiée</span>,
              })}
            />
            <section className="carte-admin carte-admin--infos" aria-labelledby="boutique-historique">
              <div className="carte-admin__entete"><h2 id="boutique-historique">Historique</h2></div>
              <ul className="historique-admin">
                {historique.map(({ icone, ton, titre, detail }) => (
                  <li key={titre + detail}>
                    <span className={`historique-admin__pastille historique-admin__pastille--${ton}`}>
                      <Icone nom={icone === "sms" ? "admin/telephone-sms-16" : icone === "horloge" ? "admin/horloge-16" : `admin/${icone}-18`} width="18" height="18" />
                    </span>
                    <p><strong>{titre}</strong><span>{detail}</span></p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="colonnes-admin__cote">
            {responsable}
            {!fermee && (
              <section className="carte-admin carte-admin--infos" aria-labelledby="boutique-sensible">
                <div className="carte-admin__entete"><h2 id="boutique-sensible">Zone sensible</h2></div>
                <p className="boutique-admin__sensible">Fermer la boutique supprime la vitrine et rembourse les commandes en cours. Cette action est irréversible.</p>
                <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setFenetre("fermer")}>Fermer définitivement</button>
              </section>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="indicateurs-admin">
            <KpiAdmin icone="kpi-statistiques" badge={fiche.kpis.evoVentes} classeBadge={fiche.kpis.evoVentes.startsWith("-") ? "badge--nouvelle" : "badge--livree"} valeur={formaterPrixCourt(fiche.kpis.ventes)} libelle="Ventes du mois" />
            <KpiAdmin icone="kpi-colis" badge={fiche.kpis.evoCommandes} classeBadge="badge--livree" valeur={fiche.kpis.commandes} libelle="Commandes" />
            <KpiAdmin icone="menu-etiquette" valeur={fiche.kpis.produits} libelle="Produits en ligne" />
            <KpiAdmin icone="kpi-succes" valeur={fiche.kpis.note} libelle="Note moyenne" />
          </div>
          <div className="colonnes-admin colonnes-admin--boutique">
            <div className="colonnes-admin__principal">
              <TableauAdmin
                titre="Commandes récentes"
                colonnes={COLONNES_RECENTES}
                lignes={fiche.commandes}
                cle="numero"
                compact
                lien={(commande) => (id === "beauty-shop" && commande.numero === "SL-24817"
                  ? { to: `/admin/commandes/${commande.numero}`, libelle: `Voir la commande ${commande.numero}` } : undefined)}
                cellules={(commande) => ({
                  numero: commande.numero,
                  cliente: commande.cliente,
                  montant: formaterPrixCourt(commande.montant),
                  date: <span className="donnees-admin__discret">{commande.date}</span>,
                  statut: <span className={`badge ${STATUTS[commande.statut].classe}`}>{STATUTS[commande.statut].libelle}</span>,
                })}
              />
              <section className="carte-admin carte-admin--infos" aria-labelledby="boutique-vendus">
                <div className="carte-admin__entete"><h2 id="boutique-vendus">Produits les plus vendus</h2></div>
                <ul className="vendus-admin">
                  {fiche.plusVendus.map((produit) => (
                    <li key={produit.nom}>
                      <img src={`/assets/images/${produit.photo}.jpg`} alt="" width="48" height="48" loading="lazy" />
                      <p><strong>{produit.nom}</strong><span>{formaterPrixCourt(produit.prix)}</span></p>
                      <span className="vendus-admin__ventes">{produit.ventes} ventes</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <div className="colonnes-admin__cote">
              {responsable}
              <p className="information-admin information-admin--sable">
                <Icone nom="admin/bouclier-18" width="18" height="18" />
                <span>Les acheteuses ne voient jamais le numéro de la vendeuse : tout passe par Sunu Luuma.</span>
              </p>
            </div>
          </div>
        </>
      )}

      {(fenetre === "sms" || fenetre === "relance") && (
        <FenetreSms fiche={fiche} relance={fenetre === "relance"} onFermer={() => setFenetre(null)} onEnvoyer={() => envoyerSms(fenetre === "relance")} />
      )}
      {fenetre === "suspendre" && <FenetreSuspendre fiche={fiche} onFermer={() => setFenetre(null)} onSuspendre={suspendre} />}
      {fenetre === "reactiver" && (
        <FenetreConfirmation
          titre={`Réactiver ${fiche.nom} ?`}
          texte={`La vitrine et les ${nbProduits} produits redeviennent visibles immédiatement. ${prenom} est prévenue par SMS.`}
          libelle="Réactiver" onConfirmer={reactiver} onFermer={() => setFenetre(null)}
        />
      )}
      {fenetre === "fermer" && (
        <FenetreConfirmation
          titre="Fermer définitivement la boutique ?"
          texte={`Cette action est irréversible : la vitrine est supprimée, les ${fiche.commandesConcernees.length} commandes en cours sont remboursées aux clientes et la vendeuse est prévenue par SMS.`}
          avertissement="Pensez à exporter l'historique des ventes avant de fermer."
          libelle="Fermer la boutique" danger onConfirmer={fermer} onFermer={() => setFenetre(null)}
        />
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
