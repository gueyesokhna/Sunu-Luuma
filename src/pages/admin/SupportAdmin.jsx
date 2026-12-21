import { useRef, useState } from "react";
import { Link } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import {
  BarreOutilsAdmin, contient, IdentiteAdmin, passeFiltres, TableauAdmin, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import { FILTRES_SUPPORT, initiales, STATUTS_TICKET, TICKETS_OUVERTS, TICKETS_RESOLUS } from "../../data/admin.js";

const COLONNES_RESOLUS = [
  { id: "ticket", libelle: "Ticket", largeur: 72, principal: true },
  { id: "demandeur", libelle: "Demandeur", largeur: 200 },
  { id: "sujet", libelle: "Sujet" },
  { id: "date", libelle: "Résolu le", largeur: 90 },
  { id: "statut", libelle: "Statut", largeur: 84 },
];

/** Ticket de la liste de gauche : un bouton qui ouvre la conversation. */
function LigneTicket({ ticket, statut, choisi, onChoisir }) {
  const etat = STATUTS_TICKET[statut];
  return (
    <button className="ticket-admin" type="button" aria-pressed={choisi} onClick={onChoisir} aria-label={`Ouvrir le ticket ${ticket.id} de ${ticket.nom}`}>
      <span className="ticket-admin__haut">
        <span className={`ticket-admin__avatar${statut === "nouveau" ? " ticket-admin__avatar--nouveau" : ""}`} aria-hidden="true">{initiales(ticket.nom)}</span>
        <span className="ticket-admin__qui">
          <strong>{ticket.nom}</strong>
          <span>{ticket.role}</span>
        </span>
        <span className={`badge ${etat.classe}`}>{etat.libelle}</span>
      </span>
      <span className="ticket-admin__sujet">{ticket.sujet}</span>
      <span className="ticket-admin__quand">{ticket.quand}</span>
    </button>
  );
}

/** Conversation : message reçu, réponse envoyée par SMS, passage en « Résolu ». */
function Conversation({ ticket, decision, onRepondre, onResoudre, zone }) {
  const [texte, setTexte] = useState("");
  const statut = decision?.etat ?? (ticket.statut);
  const etat = STATUTS_TICKET[statut === "repondu" ? "en-cours" : statut];
  const reponse = decision?.reponse;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    if (!texte.trim()) return;
    onRepondre(texte.trim());
    setTexte("");
  };

  return (
    <section className="carte-admin conversation-admin" aria-labelledby="conversation-titre" ref={zone} tabIndex="-1">
      <div className="carte-admin__entete">
        <h2 id="conversation-titre">Ticket {ticket.id} · {ticket.nom}</h2>
        <span className={`badge ${etat.classe}`}>{etat.libelle}</span>
      </div>
      <p className="conversation-admin__contexte">
        <span><Icone nom={`admin/${ticket.pied.chemin.includes("boutiques") ? "kpi-boutique" : "colis-16"}`} width="16" height="16" />{ticket.contexte}</span>
        <span><Icone nom="admin/telephone-sms-16" width="16" height="16" />Réponse par SMS au {ticket.telephone}</span>
      </p>
      <div className="conversation-admin__messages">
        <p className="conversation-admin__bulle">
          <span>{ticket.message}</span>
          <small>{ticket.nom} · {ticket.heure}</small>
        </p>
        {reponse && (
          <p className="conversation-admin__bulle conversation-admin__bulle--envoyee">
            <span>{reponse}</span>
            <small>Envoyé par SMS · maintenant · Awa Sarr</small>
          </p>
        )}
      </div>
      {statut !== "resolu" && (
        <form className="conversation-admin__reponse" onSubmit={envoyer}>
          <label className="champ-admin">
            <span>Votre réponse (envoyée par SMS)</span>
            <textarea
              rows="2"
              maxLength="320"
              placeholder="Écrire une réponse…"
              value={texte}
              onChange={(evenement) => setTexte(evenement.target.value)}
            />
          </label>
          <button className="bouton bouton--admin" type="submit" disabled={!texte.trim()}>Envoyer par SMS</button>
        </form>
      )}
      <div className="conversation-admin__pied">
        <Link className="bouton bouton--texte bouton--admin" to={ticket.pied.chemin}>{ticket.pied.libelle}</Link>
        {statut !== "resolu" && (
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={onResoudre}>Marquer comme résolu</button>
        )}
      </div>
    </section>
  );
}

export default function SupportAdmin() {
  const { moderation, decider } = useAdmin();
  const [onglet, setOnglet] = useState("ouverts");
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState({});
  const [choisi, setChoisi] = useState(TICKETS_OUVERTS[0].id);
  const [toast, afficherToast, fermerToast] = useToast();
  const zoneConversation = useRef(null);

  const decisions = moderation.support;
  const etatDe = (ticket) => decisions[ticket.id]?.etat === "repondu" ? "en-cours" : decisions[ticket.id]?.etat ?? ticket.statut;
  const restants = TICKETS_OUVERTS.filter((ticket) => decisions[ticket.id]?.etat !== "resolu");
  const resolusAujourdhui = TICKETS_OUVERTS.filter((ticket) => decisions[ticket.id]?.etat === "resolu");

  const lireFiltre = (groupe, ticket, choix) => (groupe === "demandeur" ? ticket.demandeur === choix : ticket.priorite === choix);
  const garder = (ticket) => contient([ticket.id, ticket.nom, ticket.sujet], recherche) && passeFiltres(filtres, ticket, lireFiltre);
  const visibles = restants.filter(garder);
  const ticket = visibles.find(({ id }) => id === choisi) ?? visibles[0];

  const resolus = [
    ...resolusAujourdhui.map((ligne) => ({ id: ligne.id, nom: ligne.nom, sujet: ligne.sujet, date: "Aujourd'hui" })),
    ...TICKETS_RESOLUS,
  ].filter((ligne) => contient([ligne.id, ligne.nom, ligne.sujet], recherche));

  const choisir = (id) => {
    setChoisi(id);
    // Sur une seule colonne, la conversation est sous la liste : on l'amène à l'écran.
    if (window.matchMedia("(max-width: 1099.98px)").matches) {
      requestAnimationFrame(() => zoneConversation.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const repondre = (texte) => {
    decider("support", { [ticket.id]: { etat: "repondu", reponse: texte } });
    afficherToast({ titre: "Réponse envoyée par SMS", texte: `${ticket.nom} a reçu votre message au ${ticket.telephone}.` });
  };

  const resoudre = () => {
    decider("support", { [ticket.id]: { ...decisions[ticket.id], etat: "resolu" } });
    afficherToast({ titre: `Ticket ${ticket.id} résolu`, texte: "Il passe dans l'onglet « Résolus »." });
  };

  const vide = recherche.trim() ? `Aucun ticket ne correspond à « ${recherche.trim()} ».` : "Aucun ticket ne correspond à ces filtres.";

  return (
    <div className="page-admin">
      <TitreAdmin titre="Support" texte="Demandes reçues via « Besoin d'aide ? » côté clientes et vendeuses. Réponses envoyées par SMS." />

      <BarreOutilsAdmin
        libelleOnglets="Statut des tickets"
        onglets={[
          { id: "ouverts", libelle: `Ouverts (${restants.length})` },
          { id: "resolus", libelle: "Résolus" },
        ]}
        actif={onglet}
        onOnglet={setOnglet}
        recherche={recherche}
        onRecherche={setRecherche}
        placeholder="Rechercher un ticket"
        rechercheEtroite
        groupes={onglet === "ouverts" ? FILTRES_SUPPORT : undefined}
        filtres={filtres}
        onFiltres={(choix) => { setFiltres(choix); afficherToast({ titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." }); }}
      />

      {onglet === "ouverts" ? (
        <div className="support-admin">
          <div className="carte-admin support-admin__liste" role="group" aria-label="Tickets ouverts">
            {visibles.map((ligne) => (
              <LigneTicket key={ligne.id} ticket={ligne} statut={etatDe(ligne)} choisi={ligne.id === ticket?.id} onChoisir={() => choisir(ligne.id)} />
            ))}
            {!visibles.length && <p className="page-admin__vide">{restants.length ? vide : "Aucun ticket ouvert : tout est traité."}</p>}
          </div>
          {ticket
            ? <Conversation key={ticket.id} ticket={ticket} decision={decisions[ticket.id]} onRepondre={repondre} onResoudre={resoudre} zone={zoneConversation} />
            : <p className="carte-admin page-admin__vide">Choisissez un ticket pour voir la conversation.</p>}
        </div>
      ) : (
        <TableauAdmin
          titre="Tickets résolus"
          sousTitre="Réponses envoyées par SMS"
          colonnes={COLONNES_RESOLUS}
          lignes={resolus}
          cle="id"
          vide={vide}
          cellules={(ligne) => ({
            ticket: ligne.id,
            demandeur: <IdentiteAdmin initiales={initiales(ligne.nom)} taille={32} nom={ligne.nom} />,
            sujet: ligne.sujet,
            date: <span className="donnees-admin__discret">{ligne.date}</span>,
            statut: <span className="badge badge--livree">Résolu</span>,
          })}
        />
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
