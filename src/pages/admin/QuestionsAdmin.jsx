import { useState } from "react";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { BarreOutilsAdmin, FenetreAdmin, InfosAdmin, passeFiltres, TableauAdmin, TitreAdmin, ToastAdmin, useToast } from "../../components/OutilsAdmin.jsx";
import { etoiles, FILTRES_QUESTIONS, QUESTIONS_A_RELIRE, QUESTIONS_PUBLIEES, QUESTIONS_REFUSEES, STATISTIQUES_QUESTIONS } from "../../data/admin.js";

const TYPES = {
  question: { badge: "Question", publie: "Question publiée", refuse: "Question refusée" },
  reponse: { badge: "Réponse vendeuse", publie: "Réponse publiée", refuse: "Réponse refusée" },
  avis: { badge: "Avis", publie: "Avis publié", refuse: "Avis refusé" },
};

const REGLES = [
  "Pas de numéro de téléphone, WhatsApp ou lien externe",
  "Pas de propos injurieux ou discriminants",
  "Questions liées au produit uniquement",
  "Les réponses des vendeuses sont relues aussi",
];

const lireFiltre = (groupe, contenu, choix) => {
  if (groupe === "type") return choix === "Avis" ? contenu.type === "avis" : contenu.type !== "avis";
  if (contenu.type !== "avis") return false;
  return { "5 étoiles": contenu.note === 5, "4 étoiles": contenu.note === 4, "3 et moins": contenu.note <= 3 }[choix];
};

const COLONNES_PUBLIES = [
  { id: "produit", libelle: "Produit", largeur: 230, principal: true },
  { id: "contenu", libelle: "Contenu" },
  { id: "type", libelle: "Type", largeur: 84 },
  { id: "date", libelle: "Publié le", largeur: 84 },
];

const COLONNES_REFUSES = [
  { id: "produit", libelle: "Produit", largeur: 230, principal: true },
  { id: "contenu", libelle: "Contenu" },
  { id: "motif", libelle: "Motif", largeur: 170 },
  { id: "date", libelle: "Refusé le", largeur: 84 },
];

/** Texte sur deux lignes : élément principal et précision. */
const Deux = ({ haut, bas, citation = false }) => (
  <span className="identite-admin__texte">
    {citation ? <span className="donnees-admin__citation">« {haut} »</span> : <strong>{haut}</strong>}
    <span>{bas}</span>
  </span>
);

/** Ce que la ligne d'un tableau montre d'un contenu relu aujourd'hui. */
const enLigne = (contenu) => ({
  ...contenu,
  contenu: contenu.message,
  detail: contenu.type === "reponse"
    ? `Réponse : ${contenu.reponse}`
    : contenu.type === "avis" ? `${contenu.auteur} · ${etoiles(contenu.note)}` : contenu.auteur,
  date: "Aujourd'hui",
});

/** Décision enregistrée : « publie », ou { etat: "refuse", motif }. */
const etatDe = (decision) => decision?.etat ?? decision;

/** Le motif part par SMS à l'autrice (ou à la boutique pour une réponse) ; l'alerte du contrôle est proposée d'office. */
function FenetreRefus({ contenu, onRefuser, onFermer }) {
  const [motif, setMotif] = useState(contenu.alerte ? "Demande de contact direct (numéro WhatsApp)" : "");
  const destinataire = contenu.type === "reponse" ? `La boutique ${contenu.auteur}` : contenu.auteur;
  return (
    <FenetreAdmin
      titre={`Refuser : ${TYPES[contenu.type].badge.toLowerCase()} de ${contenu.auteur}`}
      texte={`${destinataire} reçoit ce motif par SMS. Le contenu ne sera pas publié sous « ${contenu.produit} ».`}
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!motif.trim()} onClick={() => { onRefuser(motif.trim()); fermer(); }}>Refuser et prévenir</button>
        </>
      )}
    >
      <p className="relecture-admin__message">« {contenu.message} »</p>
      <label className="champ-admin">
        <span>Raison du refus</span>
        <textarea
          rows="3"
          maxLength="200"
          placeholder="Par exemple : propos sans rapport avec le produit."
          value={motif}
          onChange={(evenement) => setMotif(evenement.target.value)}
        />
      </label>
    </FenetreAdmin>
  );
}

/** Question, réponse de vendeuse ou avis à relire avant publication. */
function CarteRelecture({ contenu, decision, onPublier, onRefuser }) {
  const type = TYPES[contenu.type];
  const nom = `${type.badge.toLowerCase()} de ${contenu.auteur}`;
  return (
    <li className={`carte-admin relecture-admin${contenu.alerte && !decision ? " relecture-admin--alerte" : ""}`}>
      <div className="relecture-admin__entete">
        <img src={`/assets/images/${contenu.photo}.jpg`} alt="" width="44" height="44" loading="lazy" />
        <p>
          <strong>{contenu.produit} · {contenu.boutique}</strong>
          <span>{contenu.auteur} · {contenu.quand}</span>
        </p>
        <span className="relecture-admin__badges">
          <span className="badge badge--brouillon">{contenu.type === "avis" ? `Avis · ${contenu.note}/5` : type.badge}</span>
          {contenu.alerte
            ? <span className="badge badge--nouvelle">{contenu.alerte}</span>
            : <span className="badge badge--livree">Conforme</span>}
        </span>
      </div>
      <p className="relecture-admin__message">« {contenu.message} »</p>
      {contenu.reponse && (
        <div className="relecture-admin__reponse">
          <span>Réponse de la vendeuse</span>
          <p>{contenu.reponse}</p>
        </div>
      )}
      {decision ? (
        <p className="relecture-admin__actions" role="status">
          {etatDe(decision) === "publie"
            ? <span className="badge badge--livree">Publié sous le produit</span>
            : <span className="badge badge--nouvelle">Refusé · auteur prévenu par SMS</span>}
          {decision.motif && <span className="relecture-admin__motif">Motif : {decision.motif}</span>}
        </p>
      ) : contenu.alerte ? (
        <div className="relecture-admin__actions">
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={onPublier} aria-label={`Publier quand même la ${nom}`}>Publier quand même</button>
          <button className="bouton bouton--admin" type="button" onClick={onRefuser} aria-label={`Refuser la ${nom} et prévenir`}>Refuser et prévenir</button>
        </div>
      ) : (
        <div className="relecture-admin__actions">
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={onRefuser} aria-label={`Refuser : ${nom}`}>Refuser</button>
          <button className="bouton bouton--admin" type="button" onClick={onPublier} aria-label={`Publier : ${nom}`}>Publier</button>
        </div>
      )}
    </li>
  );
}

export default function QuestionsAdmin() {
  const { moderation, decider } = useAdmin();
  const [onglet, setOnglet] = useState("a-relire");
  const [filtres, setFiltres] = useState({});
  const [refus, setRefus] = useState(null);
  const [toast, afficherToast, fermerToast] = useToast();

  const decisions = moderation.questions;
  const restants = QUESTIONS_A_RELIRE.filter(({ id }) => !decisions[id]);
  const publiesDuJour = QUESTIONS_A_RELIRE.filter(({ id }) => etatDe(decisions[id]) === "publie");
  const refusesDuJour = QUESTIONS_A_RELIRE.filter(({ id }) => etatDe(decisions[id]) === "refuse");
  const garder = (contenu) => passeFiltres(filtres, contenu, lireFiltre);
  const vide = "Aucun contenu ne correspond à ces filtres.";

  const decider1 = (contenu, decision, motif) => {
    decider("questions", { [contenu.id]: motif ? { etat: decision, motif } : decision });
    const type = TYPES[contenu.type];
    if (decision === "publie") {
      afficherToast({ titre: type.publie, texte: `Visible sous « ${contenu.produit} » (${contenu.boutique}).` });
    } else if (contenu.alerte) {
      afficherToast({ titre: type.refuse, texte: `Pas de contact direct entre clientes et vendeuses. ${contenu.auteur} a été prévenue.` });
    } else {
      afficherToast({ titre: type.refuse, texte: `Le motif a été envoyé par SMS à ${contenu.auteur}.` });
    }
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Questions et avis" texte="Relisez les questions, les réponses des vendeuses et les avis avant publication." />

      <BarreOutilsAdmin
        libelleOnglets="Statut des contenus"
        onglets={[
          { id: "a-relire", libelle: `À relire (${restants.length})` },
          { id: "publies", libelle: "Publiés" },
          { id: "refuses", libelle: "Refusés" },
        ]}
        actif={onglet}
        onOnglet={setOnglet}
        groupes={FILTRES_QUESTIONS}
        filtres={filtres}
        onFiltres={(choix) => { setFiltres(choix); afficherToast({ titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." }); }}
      />

      {onglet === "a-relire" && (
        <div className="colonnes-admin colonnes-admin--etroite">
          <div className="colonnes-admin__principal">
            {QUESTIONS_A_RELIRE.filter(garder).length ? (
              <ul className="relectures-admin" aria-label="Contenus à relire">
                {QUESTIONS_A_RELIRE.filter(garder).map((contenu) => (
                  <CarteRelecture
                    key={contenu.id}
                    contenu={contenu}
                    decision={decisions[contenu.id]}
                    onPublier={() => decider1(contenu, "publie")}
                    onRefuser={() => setRefus(contenu)}
                  />
                ))}
              </ul>
            ) : <p className="carte-admin page-admin__vide">{vide}</p>}
          </div>

          <div className="colonnes-admin__cote">
            <section className="carte-admin regles-admin" aria-labelledby="questions-regles">
              <div className="carte-admin__entete"><h2 id="questions-regles">Règles de publication</h2></div>
              <ul>
                {REGLES.map((regle) => (
                  <li key={regle}><Icone nom="admin/bouclier-18" width="18" height="18" />{regle}</li>
                ))}
              </ul>
            </section>
            <section className="carte-admin carte-admin--infos" aria-labelledby="questions-semaine">
              <div className="carte-admin__entete"><h2 id="questions-semaine">Cette semaine</h2></div>
              <InfosAdmin lignes={[
                ["Publiés", STATISTIQUES_QUESTIONS.publies + publiesDuJour.length],
                ["Refusés", STATISTIQUES_QUESTIONS.refuses + refusesDuJour.length],
                ["Délai moyen de relecture", STATISTIQUES_QUESTIONS.delai],
              ]} />
            </section>
          </div>
        </div>
      )}

      {onglet === "publies" && (
        <TableauAdmin
          titre="Questions et avis publiés"
          sousTitre="Visibles sur les fiches produits"
          colonnes={COLONNES_PUBLIES}
          lignes={[...publiesDuJour.map(enLigne), ...QUESTIONS_PUBLIEES].filter(garder)}
          cle="id"
          vide={vide}
          cellules={(ligne) => ({
            produit: <Deux haut={ligne.produit} bas={ligne.boutique} />,
            contenu: <Deux haut={ligne.contenu} bas={ligne.detail} citation />,
            type: ligne.type === "avis"
              ? <span className="badge badge--livree">Avis</span>
              : <span className="badge">Question</span>,
            date: <span className="donnees-admin__discret">{ligne.date}</span>,
          })}
        />
      )}

      {onglet === "refuses" && (
        <TableauAdmin
          titre="Contenus refusés"
          sousTitre="Non publiés · l’autrice est prévenue par SMS"
          colonnes={COLONNES_REFUSES}
          lignes={[
            ...refusesDuJour.map((contenu) => ({
              ...enLigne(contenu),
              detail: contenu.type === "avis" ? `Avis · ${etoiles(contenu.note)}` : TYPES[contenu.type].badge,
              motif: decisions[contenu.id]?.motif ?? contenu.alerte ?? "Refusé à la relecture",
            })),
            ...QUESTIONS_REFUSEES,
          ].filter(garder)}
          cle="id"
          vide={vide}
          cellules={(ligne) => ({
            produit: <Deux haut={ligne.produit} bas={ligne.boutique} />,
            contenu: <Deux haut={ligne.contenu} bas={ligne.detail} citation />,
            motif: ligne.motif,
            date: <span className="donnees-admin__discret">{ligne.date}</span>,
          })}
        />
      )}

      {refus && (
        <FenetreRefus contenu={refus} onFermer={() => setRefus(null)} onRefuser={(motif) => decider1(refus, "refuse", motif)} />
      )}
      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
