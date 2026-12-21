import { useId, useState } from "react";
import Icone from "../../components/Icone.jsx";
import {
  FenetreAdmin, InformationAdmin, TableauAdmin, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import { initiales, PARAMETRES_DEFAUT, ROLES_EQUIPE } from "../../data/admin.js";
import { useStockage } from "../../useStockage.js";

const COLONNES_ZONES = [
  { id: "zone", libelle: "Zone", principal: true },
  { id: "tarif", libelle: "Tarif", largeur: 100, droite: true },
  { id: "delai", libelle: "Délai", largeur: 110 },
];

/** Interrupteur : le libellé reste lu par les lecteurs d'écran, comme pour une case à cocher. */
function Interrupteur({ libelle, actif, onChange, fort = false }) {
  const id = useId();
  return (
    <div className="parametre-admin__option">
      <span id={id} className={fort ? "parametre-admin__option--fort" : undefined}>{libelle}</span>
      <button
        className="interrupteur-admin"
        type="button"
        role="switch"
        aria-checked={actif}
        aria-labelledby={id}
        onClick={() => onChange(!actif)}
      />
    </div>
  );
}

const libelleRole = (membre) => {
  const role = ROLES_EQUIPE.find(({ id }) => id === membre.role);
  return `${membre.feminin ? role.puce : role.masculin} · ${role.droits}`;
};

/** Choix du rôle par puces. */
function ChoixRole({ valeur, onChoisir }) {
  return (
    <div className="filtres-admin__puces" role="group" aria-label="Rôle">
      {ROLES_EQUIPE.map(({ id, puce }) => (
        <button key={id} className="puce-admin" type="button" aria-pressed={valeur === id} onClick={() => onChoisir(id)}>{puce}</button>
      ))}
    </div>
  );
}

/** Champ texte de fenêtre. */
const Champ = ({ libelle, ...props }) => (
  <label className="champ-admin">
    <span>{libelle}</span>
    <input {...props} />
  </label>
);

function FenetreCommission({ taux, onEnregistrer, onFermer }) {
  const [valeur, setValeur] = useState(String(taux));
  const nombre = Number(valeur.replace(",", "."));
  const valide = valeur.trim() !== "" && nombre > 0 && nombre <= 30;
  return (
    <FenetreAdmin
      titre="Modifier la commission"
      texte="Le nouveau taux s'applique aux commandes passées après l'enregistrement."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!valide} onClick={() => { onEnregistrer(nombre); fermer(); }}>Enregistrer</button>
        </>
      )}
    >
      <Champ libelle="Taux de commission (%)" type="text" inputMode="decimal" maxLength="4" value={valeur} onChange={(evenement) => setValeur(evenement.target.value)} aria-invalid={!valide} />
      {!valide && <p className="champ-admin__erreur" role="alert">Entrez un taux entre 1 et 30 %.</p>}
      <InformationAdmin icone="telephone-sms-16" taille={16}>Les vendeuses reçoivent un SMS 7 jours avant l'entrée en vigueur.</InformationAdmin>
    </FenetreAdmin>
  );
}

function FenetreZone({ onAjouter, onFermer }) {
  const [zone, setZone] = useState({ nom: "", frais: "", delai: "" });
  const maj = (cle) => (evenement) => setZone((actuelle) => ({ ...actuelle, [cle]: evenement.target.value }));
  const complet = zone.nom.trim() && Number(zone.frais) > 0 && zone.delai.trim();
  return (
    <FenetreAdmin
      titre="Ajouter une zone de livraison"
      texte="Les acheteuses de cette zone verront les frais au moment du paiement."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!complet} onClick={() => { onAjouter(zone); fermer(); }}>Ajouter la zone</button>
        </>
      )}
    >
      <Champ libelle="Nom de la zone" placeholder="Par exemple : Rufisque" value={zone.nom} onChange={maj("nom")} maxLength="40" />
      <Champ libelle="Frais de livraison (F)" placeholder="Par exemple : 2 000" inputMode="numeric" value={zone.frais} onChange={maj("frais")} maxLength="6" />
      <Champ libelle="Délai de livraison" placeholder="Par exemple : 24 à 48 h" value={zone.delai} onChange={maj("delai")} maxLength="24" />
    </FenetreAdmin>
  );
}

function FenetreCategorie({ onAjouter, onFermer }) {
  const [nom, setNom] = useState("");
  return (
    <FenetreAdmin
      titre="Ajouter une catégorie"
      texte="Les vendeuses pourront classer leurs produits dans cette catégorie."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!nom.trim()} onClick={() => { onAjouter(nom.trim()); fermer(); }}>Ajouter</button>
        </>
      )}
    >
      <Champ libelle="Nom de la catégorie" placeholder="Par exemple : Maison & déco" value={nom} onChange={(evenement) => setNom(evenement.target.value)} maxLength="30" />
    </FenetreAdmin>
  );
}

function FenetreInvitation({ onInviter, onFermer }) {
  const [invite, setInvite] = useState({ nom: "", telephone: "", role: "moderation" });
  const chiffres = invite.telephone.replace(/\D/g, "");
  const complet = invite.nom.trim().includes(" ") && chiffres.length === 9;
  return (
    <FenetreAdmin
      titre="Inviter un membre par SMS"
      texte="La personne reçoit un lien et crée son mot de passe avec un code SMS."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          <button className="bouton bouton--texte bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" disabled={!complet} onClick={() => { onInviter(invite); fermer(); }}>Envoyer l'invitation</button>
        </>
      )}
    >
      <Champ libelle="Prénom et nom" placeholder="Fatou Diagne" value={invite.nom} onChange={(evenement) => setInvite({ ...invite, nom: evenement.target.value })} maxLength="40" autoComplete="off" />
      <Champ libelle="Téléphone" placeholder="77 123 45 67" type="tel" inputMode="tel" value={invite.telephone} onChange={(evenement) => setInvite({ ...invite, telephone: evenement.target.value })} maxLength="14" autoComplete="off" />
      <div className="champ-admin">
        <span>Rôle</span>
        <ChoixRole valeur={invite.role} onChoisir={(role) => setInvite({ ...invite, role })} />
      </div>
    </FenetreAdmin>
  );
}

function FenetreMembre({ membre, onEnregistrer, onRetirer, onFermer }) {
  const [role, setRole] = useState(membre.role);
  return (
    <FenetreAdmin
      titre={`Modifier le rôle de ${membre.nom}`}
      texte="Choisissez ce que ce membre peut faire dans l'espace administration."
      onFermer={onFermer}
      actions={(fermer) => (
        <>
          {!membre.retire && <button className="bouton bouton--texte bouton--admin bouton--danger-admin" type="button" onClick={() => { onRetirer(); fermer(); }}>Retirer l'accès</button>}
          <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={fermer}>Annuler</button>
          <button className="bouton bouton--admin" type="button" onClick={() => { onEnregistrer(role); fermer(); }}>Enregistrer</button>
        </>
      )}
    >
      <ChoixRole valeur={role} onChoisir={setRole} />
    </FenetreAdmin>
  );
}

export default function ParametresAdmin() {
  const [enregistres, setEnregistres] = useStockage("parametresAdmin", PARAMETRES_DEFAUT);
  // Les rubriques ajoutées depuis une visite précédente reprennent leur valeur par défaut.
  const parametres = { ...PARAMETRES_DEFAUT, ...enregistres };
  const modifier = (changements) => setEnregistres({ ...parametres, ...changements });
  const [paiements, setPaiements] = useState(parametres.paiements);
  const [alertes, setAlertes] = useState(parametres.alertes);
  const [fenetre, setFenetre] = useState(null);
  const [toast, afficherToast, fermerToast] = useToast();

  const enregistrer = () => {
    modifier({ paiements, alertes });
    afficherToast({ titre: "Paramètres enregistrés", texte: "Les changements s'appliquent tout de suite sur Sunu Luuma." });
  };

  const membre = fenetre?.type === "membre" ? parametres.equipe.find(({ id }) => id === fenetre.id) : null;
  const fermerFenetre = () => setFenetre(null);

  return (
    <div className="page-admin">
      <TitreAdmin titre="Paramètres" texte="Règles de la place de marché, livraison, paiements et équipe.">
        <button className="bouton bouton--admin" type="button" onClick={enregistrer}>Enregistrer</button>
      </TitreAdmin>

      <div className="parametres-admin">
        <div className="parametres-admin__colonne">
          <section className="carte-admin carte-admin--infos" aria-labelledby="parametre-commission">
            <div className="carte-admin__entete">
              <h2 id="parametre-commission">Commission</h2>
              <button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setFenetre({ type: "commission" })}>Modifier</button>
            </div>
            <dl className="infos-admin">
              <div><dt>Taux appliqué sur chaque vente</dt><dd className="parametre-admin__taux">{parametres.commission} %</dd></div>
              <div><dt>Base de calcul</dt><dd>Prix des articles, hors livraison</dd></div>
              <div><dt>Versement aux vendeuses</dt><dd>Après confirmation de livraison</dd></div>
            </dl>
          </section>

          <TableauAdmin
            titre="Zones de livraison"
            action={<button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setFenetre({ type: "zone" })}>Ajouter une zone</button>}
            colonnes={COLONNES_ZONES}
            compact="mini"
            lignes={parametres.zones}
            cle="id"
            cellules={(zone) => ({ zone: <span className="donnees-admin__normal">{zone.nom}</span>, tarif: zone.tarif, delai: zone.delai })}
          />

          <section className="carte-admin carte-admin--produits" aria-labelledby="parametre-categories">
            <div className="carte-admin__entete">
              <h2 id="parametre-categories">Catégories</h2>
              <button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setFenetre({ type: "categorie" })}>Ajouter</button>
            </div>
            <ul className="parametre-admin__categories">
              {parametres.categories.map((categorie) => <li className="badge badge--brouillon" key={categorie}>{categorie}</li>)}
            </ul>
          </section>
        </div>

        <div className="parametres-admin__colonne">
          <section className="carte-admin carte-admin--infos" aria-labelledby="parametre-paiements">
            <div className="carte-admin__entete"><h2 id="parametre-paiements">Moyens de paiement acceptés</h2></div>
            {Object.entries(paiements).map(([libelle, actif]) => (
              <Interrupteur key={libelle} libelle={libelle} fort actif={actif} onChange={(valeur) => setPaiements({ ...paiements, [libelle]: valeur })} />
            ))}
            <p className="parametre-admin__note">Paiement en ligne uniquement : pas de paiement à la livraison.</p>
          </section>

          <section className="carte-admin carte-admin--infos" aria-labelledby="parametre-equipe">
            <div className="carte-admin__entete">
              <h2 id="parametre-equipe">Équipe admin</h2>
              <button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setFenetre({ type: "invitation" })}>Inviter par SMS</button>
            </div>
            <ul className="equipe-admin">
              {parametres.equipe.map((personne) => (
                <li key={personne.id}>
                  <span className={`equipe-admin__avatar equipe-admin__avatar--${personne.ton}`} aria-hidden="true">{initiales(personne.nom)}</span>
                  <p>
                    <strong>{personne.nom}</strong>
                    <span>{personne.invitee ? `${personne.feminin ? ROLES_EQUIPE.find(({ id }) => id === personne.role).puce : ROLES_EQUIPE.find(({ id }) => id === personne.role).masculin} · invitation envoyée par SMS` : libelleRole(personne)}</span>
                  </p>
                  {personne.retire && <span className="badge badge--annulee">Accès retiré</span>}
                  {personne.id === "awa-sarr" ? (
                    <span className="equipe-admin__modifier equipe-admin__modifier--inactif" title="Votre propre rôle ne se modifie pas ici">
                      <Icone nom="admin/modifier-18" width="18" height="18" />
                    </span>
                  ) : (
                    <button className="equipe-admin__modifier" type="button" aria-label={`Modifier le rôle de ${personne.nom}`} onClick={() => setFenetre({ type: "membre", id: personne.id })}>
                      <Icone nom="admin/modifier-18" width="18" height="18" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="carte-admin carte-admin--infos" aria-labelledby="parametre-alertes">
            <div className="carte-admin__entete"><h2 id="parametre-alertes">Alertes SMS pour l'équipe</h2></div>
            {Object.entries(alertes).map(([libelle, actif]) => (
              <Interrupteur key={libelle} libelle={libelle} actif={actif} onChange={(valeur) => setAlertes({ ...alertes, [libelle]: valeur })} />
            ))}
          </section>
        </div>
      </div>

      {fenetre?.type === "commission" && (
        <FenetreCommission
          taux={parametres.commission}
          onFermer={fermerFenetre}
          onEnregistrer={(taux) => {
            modifier({ commission: taux });
            afficherToast({ titre: "Commission mise à jour", texte: `Nouveau taux : ${taux} % · les vendeuses sont prévenues par SMS.` });
          }}
        />
      )}
      {fenetre?.type === "zone" && (
        <FenetreZone
          onFermer={fermerFenetre}
          onAjouter={({ nom, frais, delai }) => {
            const tarif = `${Number(frais).toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g, " ")} F`;
            modifier({ zones: [...parametres.zones, { id: `${nom.trim().toLowerCase()}-${parametres.zones.length}`, nom: nom.trim(), tarif, delai: delai.trim() }] });
            afficherToast({ titre: "Zone ajoutée", texte: `${nom.trim()} · livraison ${tarif}` });
          }}
        />
      )}
      {fenetre?.type === "categorie" && (
        <FenetreCategorie
          onFermer={fermerFenetre}
          onAjouter={(nom) => {
            modifier({ categories: [...parametres.categories, nom] });
            afficherToast({ titre: "Catégorie ajoutée", texte: `« ${nom} » est disponible pour les vendeuses.` });
          }}
        />
      )}
      {fenetre?.type === "invitation" && (
        <FenetreInvitation
          onFermer={fermerFenetre}
          onInviter={({ nom, role }) => {
            modifier({
              equipe: [...parametres.equipe, { id: `${nom.trim().toLowerCase().replace(/\s+/g, "-")}-${parametres.equipe.length}`, nom: nom.trim(), role, feminin: true, ton: "vert", retire: false, invitee: true }],
            });
            afficherToast({ titre: "Invitation envoyée", texte: `${nom.trim()} a reçu un lien par SMS · valable 48 h.` });
          }}
        />
      )}
      {membre && (
        <FenetreMembre
          membre={membre}
          onFermer={fermerFenetre}
          onEnregistrer={(role) => {
            modifier({ equipe: parametres.equipe.map((personne) => (personne.id === membre.id ? { ...personne, role, retire: false, invitee: false } : personne)) });
            afficherToast({ titre: "Rôle mis à jour", texte: "Le membre est prévenu par SMS." });
          }}
          onRetirer={() => {
            modifier({ equipe: parametres.equipe.map((personne) => (personne.id === membre.id ? { ...personne, retire: true } : personne)) });
            afficherToast({ titre: "Accès retiré", texte: `${membre.nom} est prévenu par SMS.` });
          }}
        />
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
