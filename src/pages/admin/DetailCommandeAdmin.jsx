import { useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { FenetreAdmin, InformationAdmin, InfosAdmin, ToastAdmin, useToast } from "../../components/OutilsAdmin.jsx";
import { detailCommande, initiales, masquerTelephone, STATUTS_COMMANDE, TAUX_COMMISSION, VERSEMENT_BOUTIQUES } from "../../data/admin.js";
import { formaterPrixCourt } from "../../formaterPrix.js";

/** « 10:32 » + 33 min → « 11:05 » */
const ajouter = (heure, minutes) => {
  const [h, m] = heure.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

const libellePaiement = (paiement) => (paiement === "Carte" ? "carte bancaire" : paiement);

/** Étapes du suivi selon le statut. `etat` : fait, cours, avenir ou annule. */
function etapes(commande, statut) {
  const quand = (minutes) => `${commande.jour} déc. · ${ajouter(commande.heure, minutes)}`;
  const debut = [
    { titre: "Commande passée", detail: quand(0), etat: "fait" },
    { titre: `Paiement confirmé (${commande.paiement})`, detail: quand(1), etat: "fait" },
  ];
  if (statut === "annulee") {
    return [...debut, { titre: "Commande annulée", detail: `${formaterPrixCourt(commande.total)} remboursés par ${libellePaiement(commande.paiement)}`, etat: "annule" }];
  }
  const avant = (rang) => ["nouvelle", "en-cours", "livree"].indexOf(statut) >= rang;
  return [
    ...debut,
    avant(1)
      ? { titre: "Préparation par les boutiques", detail: quand(33), etat: "fait" }
      : { titre: "Préparation par les boutiques", detail: "En cours", etat: "cours" },
    { titre: "Remise au livreur", ...(avant(2) ? { detail: quand(88), etat: "fait" } : avant(1) ? { detail: "En cours · livreur en route", etat: "cours" } : { detail: "À venir", etat: "avenir" }) },
    { titre: "Livrée", ...(avant(2) ? { detail: `${quand(310)} · code de remise validé`, etat: "fait" } : { detail: "À venir", etat: "avenir" }) },
  ];
}

const REPERES = { fait: "admin/valider-14", cours: "admin/horloge-14", annule: "admin/annule-14" };

/** Le SMS part du numéro de Sunu Luuma : la vendeuse ne voit jamais le numéro de la cliente. */
function FenetreSms({ commande, statut, onEnvoyer, onFermer }) {
  const prenom = commande.cliente.split(" ")[0];
  const suite = {
    nouvelle: "est en préparation. Vous recevrez un SMS dès sa remise au livreur.",
    "en-cours": "est en route. Gardez votre code de remise pour le livreur.",
    livree: "est livrée. Merci pour votre confiance !",
    annulee: "est annulée. Le remboursement est en cours.",
  }[statut];
  const [message, setMessage] = useState(`Bonjour ${prenom}, votre commande ${commande.numero} ${suite} L'équipe Sunu Luuma`);
  return (
    <FenetreAdmin
      titre={`Envoyer un SMS à ${commande.cliente}`}
      texte={`Commande ${commande.numero} · le message part au ${masquerTelephone(commande.telephone)}. La vendeuse ne voit pas ce numéro.`}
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
        <textarea rows="3" maxLength="320" value={message} onChange={(evenement) => setMessage(evenement.target.value)} />
      </label>
    </FenetreAdmin>
  );
}

export default function DetailCommandeAdmin() {
  const { numero } = useParams();
  const { moderation, decider } = useAdmin();
  const [toast, afficherToast, fermerToast] = useToast();
  const [sms, setSms] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const commande = detailCommande(numero);

  if (!commande) return <Navigate to="/admin/commandes" replace />;

  const statut = moderation.commandes[numero] ?? commande.statut;
  const badge = STATUTS_COMMANDE[statut];
  const sousTotal = commande.articles.reduce((somme, { prix, quantite }) => somme + prix * quantite, 0);
  const nombre = commande.articles.reduce((somme, { quantite }) => somme + quantite, 0);
  const commission = Math.round(sousTotal * TAUX_COMMISSION);
  const parBoutique = Object.entries(commande.articles.reduce((boutiques, { boutique, prix, quantite }) => ({
    ...boutiques, [boutique]: (boutiques[boutique] ?? 0) + prix * quantite,
  }), {})).map(([boutique, montant]) => [boutique, Math.round(montant * (1 - TAUX_COMMISSION))]);
  const rembourse = `${formaterPrixCourt(commande.total)} remboursés par ${libellePaiement(commande.paiement)}`;

  const remettre = () => {
    decider("commandes", { [numero]: "en-cours" });
    afficherToast({ titre: "Commande remise au livreur", texte: `${commande.cliente} a reçu un SMS de suivi.` });
  };

  const annuler = () => {
    decider("commandes", { [numero]: "annulee" });
    setConfirmation(false);
    afficherToast({ titre: "Commande annulée", texte: `${rembourse}. Cliente et vendeuses prévenues par SMS.` });
  };

  const information = {
    annulee: { icone: "alerte-18", texte: `Commande annulée : ${rembourse}. Aucun versement aux vendeuses.` },
    livree: { icone: "portefeuille-18", texte: "Livraison confirmée avec le code de remise : versements en cours.", succes: true },
  }[statut] ?? { icone: "portefeuille-18", texte: "Les versements partent automatiquement après la confirmation de livraison.", succes: true };

  return (
    <div className="page-admin">
      <div className="titre-admin">
        <div>
          <h1>Commande {numero}</h1>
          <p>Passée le {commande.jour} décembre 2026 à {commande.heure} · Payée par {libellePaiement(commande.paiement)}</p>
        </div>
        <div className="titre-admin__actions dossier-admin__actions commande-admin__actions">
          <Link className="bouton bouton--texte bouton--admin" to="/admin/commandes">Retour aux commandes</Link>
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setSms(true)}>Contacter la cliente par SMS</button>
          <span className={`badge ${badge.classe}`}>{badge.libelle}</span>
        </div>
      </div>

      <div className="colonnes-admin">
        <div className="colonnes-admin__principal">
          <section className="carte-admin carte-admin--infos" aria-labelledby="commande-articles">
            <div className="carte-admin__entete"><h2 id="commande-articles">Articles ({nombre})</h2></div>
            <ul className="articles-admin">
              {commande.articles.map((article) => (
                <li key={article.nom}>
                  <img src={`/assets/images/${article.photo}.jpg`} alt="" width="56" height="56" />
                  <p>
                    <strong>{article.nom}</strong>
                    <span>Boutique : {article.boutique}</span>
                  </p>
                  <span className="articles-admin__quantite"><span className="masque">Quantité : </span>× {article.quantite}</span>
                  <strong className="articles-admin__prix">{formaterPrixCourt(article.prix * article.quantite)}</strong>
                </li>
              ))}
            </ul>
            <InfosAdmin lignes={[
              ["Sous-total", formaterPrixCourt(sousTotal)],
              [`Livraison · ${commande.zone}`, formaterPrixCourt(commande.livraison)],
              ["Total payé", formaterPrixCourt(commande.total), "bordeaux"],
            ]} />
          </section>

          <section className="carte-admin carte-admin--infos" aria-labelledby="commande-repartition">
            <div className="carte-admin__entete">
              <h2 id="commande-repartition">Répartition de la vente</h2>
              <span className="badge badge--nouvelle">Commission {TAUX_COMMISSION * 100} %</span>
            </div>
            <InfosAdmin lignes={[
              [`Commission Sunu Luuma (${TAUX_COMMISSION * 100} % de ${formaterPrixCourt(sousTotal)})`, formaterPrixCourt(commission)],
              ...parBoutique.map(([boutique, montant]) => [`Versement ${boutique} · ${VERSEMENT_BOUTIQUES[boutique]}`, formaterPrixCourt(montant)]),
              ["Total versé aux vendeuses", formaterPrixCourt(sousTotal - commission), "fort"],
            ]} />
            <div className={information.succes ? "information-admin information-admin--succes" : "information-admin"}>
              <Icone nom={`admin/${information.icone}`} width="18" height="18" />
              <p>{information.texte}</p>
            </div>
          </section>
        </div>

        <div className="colonnes-admin__cote">
          <section className="carte-admin carte-admin--infos" aria-labelledby="commande-suivi">
            <div className="carte-admin__entete"><h2 id="commande-suivi">Suivi de la commande</h2></div>
            <ol className="suivi-admin">
              {etapes(commande, statut).map(({ titre, detail, etat }) => (
                <li key={titre} className={`suivi-admin__etape suivi-admin__etape--${etat}`}>
                  <span className="suivi-admin__repere">
                    {REPERES[etat] && <Icone nom={REPERES[etat]} width="14" height="14" />}
                  </span>
                  <p>
                    <strong>{titre}</strong>
                    <span>{detail}</span>
                    <span className="masque">{{ fait: " : terminé", cours: " : en cours", avenir: " : à venir", annule: "" }[etat]}</span>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="carte-admin carte-admin--infos" aria-label="Cliente">
            <div className="dossier-admin__responsable">
              <span className="admin__avatar admin__avatar--grand" aria-hidden="true">{initiales(commande.cliente)}</span>
              <p><strong>{commande.cliente}</strong><span>Cliente depuis {commande.clienteDepuis}</span></p>
            </div>
            <InfosAdmin lignes={[
              ["Téléphone", `+221 ${commande.telephone}`],
              ["Adresse", commande.adresse],
              ["Zone", commande.zone],
            ]} />
          </section>

          {["nouvelle", "en-cours"].includes(statut) && (
            <section className="carte-admin dossier-admin__decision" aria-labelledby="commande-actions">
              <div className="carte-admin__entete"><h2 id="commande-actions">Actions</h2></div>
              {statut === "nouvelle" ? (
                <button className="bouton bouton--grand bouton--admin-grand" type="button" onClick={remettre}>Marquer comme remise au livreur</button>
              ) : (
                <p className="dossier-admin__resultat">Le livreur est en route. La livraison sera confirmée par le code de remise de la cliente.</p>
              )}
              {confirmation ? (
                <div className="confirmation-admin" role="group" aria-labelledby="commande-confirmation">
                  <p id="commande-confirmation">
                    Annuler la commande et rembourser {formaterPrixCourt(commande.total)} à {commande.cliente} par {libellePaiement(commande.paiement)} ?
                  </p>
                  <div>
                    <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={() => setConfirmation(false)}>Garder</button>
                    <button className="bouton bouton--admin" type="button" onClick={annuler}>Confirmer</button>
                  </div>
                </div>
              ) : (
                <button className="bouton bouton--secondaire bouton--grand bouton--admin-grand" type="button" onClick={() => setConfirmation(true)}>Annuler et rembourser</button>
              )}
              <p className="dossier-admin__note commande-admin__note">La cliente et les vendeuses passent par Sunu Luuma : aucun contact direct.</p>
            </section>
          )}
        </div>
      </div>

      {sms && (
        <FenetreSms
          commande={commande}
          statut={statut}
          onFermer={() => setSms(false)}
          onEnvoyer={() => afficherToast({ titre: `SMS envoyé à ${commande.cliente}`, texte: "Message envoyé depuis le numéro de Sunu Luuma." })}
        />
      )}
      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
