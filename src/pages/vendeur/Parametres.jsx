import { useState } from "react";
import Champ from "../../components/Champ.jsx";
import ChoixPhoto from "../../components/ChoixPhoto.jsx";
import FenetreFormulaire from "../../components/FenetreFormulaire.jsx";
import FenetreMotDePasse from "../../components/FenetreMotDePasse.jsx";
import Icone from "../../components/Icone.jsx";
import LogoBoutique from "../../components/LogoBoutique.jsx";
import { Interrupteur, LigneReglage } from "../../components/Reglages.jsx";
import { normaliserTelephone } from "../../data/comptes.js";
import { moyenDeVersement, MOYENS_DE_VERSEMENT, VILLES } from "../../data/vendeur.js";
import { moisAnnee } from "../../dates.js";
import { useDeconnexionVendeur } from "../../useDeconnexionVendeur.js";
import { useVendeur } from "../../VendeurContext.jsx";

/* Chaque fenêtre reçoit `onFermer` et `confirmer(message)`, à appeler une fois l'enregistrement réussi. */

function Informations({ confirmer, onFermer }) {
  const { vendeur, modifier } = useVendeur();
  const { nom, telephone, profil } = vendeur;
  const [photo, setPhoto] = useState(profil?.photo ?? null);

  const valider = (champs) => {
    const nouveauNom = champs.nom.trim().replace(/\s+/g, " ");
    if (!nouveauNom) throw new Error("Entrez votre prénom et votre nom.");
    modifier({ nom: nouveauNom, profil: { ...profil, photo, ville: champs.ville, quartier: champs.quartier.trim() } });
    confirmer("Vos informations sont à jour.");
  };

  return (
    <FenetreFormulaire titre="Informations personnelles" onEnregistrer={valider} onFermer={onFermer}>
      <ChoixPhoto photo={photo} onPhoto={setPhoto} />
      <Champ etiquette="Prénom et nom" name="nom" autoComplete="name" defaultValue={nom} />
      <Champ
        etiquette="Téléphone" type="tel" value={telephone} disabled
        aide="Il vous sert à vous connecter et ne peut pas être modifié ici."
      />
      <Champ etiquette="Ville" name="ville" options={VILLES} defaultValue={profil?.ville} />
      <Champ etiquette="Quartier" name="quartier" placeholder="Ex. Sacré-Cœur" pattern=".*\S.*" defaultValue={profil?.quartier} />
    </FenetreFormulaire>
  );
}

function MotDePasse({ confirmer, onFermer }) {
  const { vendeur, changerMotDePasse } = useVendeur();

  return (
    <FenetreMotDePasse
      titre="Sécurité et mot de passe" espace="vendeurs" telephone={vendeur.telephone}
      onChanger={async (motsDePasse) => {
        await changerMotDePasse(motsDePasse);
        confirmer("Votre mot de passe est modifié.");
      }}
      onFermer={onFermer}
    />
  );
}

function Versement({ confirmer, onFermer }) {
  const { vendeur, modifier } = useVendeur();
  const { moyen, numero } = moyenDeVersement(vendeur);

  const valider = (champs) => {
    const telephone = normaliserTelephone(champs.numero);
    if (!telephone) throw new Error("Entrez un numéro à 9 chiffres, par exemple 78 123 45 67.");
    modifier({ profil: { ...vendeur.profil, versement: `${champs.moyen} · ${telephone}` } });
    confirmer("Votre moyen de versement est à jour.");
  };

  return (
    <FenetreFormulaire titre="Moyen de versement" onEnregistrer={valider} onFermer={onFermer}>
      <p className="fenetre-formulaire__note">Vos gains y sont versés après chaque livraison.</p>
      <div className="pile">
        {MOYENS_DE_VERSEMENT.map(({ nom, logo }) => (
          <label className="option" key={nom}>
            <span className="option__logo"><img src={logo} alt="" /></span>
            <span className="option__texte"><span className="option__titre">{nom}</span></span>
            <input type="radio" name="moyen" value={nom} defaultChecked={nom === moyen} />
          </label>
        ))}
      </div>
      <Champ etiquette="Numéro du compte" name="numero" type="tel" defaultValue={numero.replaceAll("\u00a0", " ")} />
    </FenetreFormulaire>
  );
}

const NOTIFICATIONS = [
  { id: "commandes", nom: "Nouvelles commandes", texte: "SMS et notification", defaut: true },
  { id: "recapitulatif", nom: "Récapitulatif hebdomadaire", texte: "Par SMS chaque lundi", defaut: true },
  { id: "conseils", nom: "Conseils pour vendre plus", defaut: false },
];

/** Profil et réglages du vendeur : un seul écran pour « Mon profil » et « Paramètres », comme dans la maquette. */
export default function Parametres() {
  const { vendeur, modifier } = useVendeur();
  const deconnecter = useDeconnexionVendeur();
  const [Fenetre, setFenetre] = useState(null);
  const [message, setMessage] = useState("");
  const { nom, profil, inscritLe, notifications = {} } = vendeur;

  const ouvrir = (fenetre) => {
    setMessage("");
    setFenetre(() => fenetre);
  };

  return (
    <div className="reglages parametres">
      <h1 className="masque">Paramètres et profil</h1>
      <p className={message ? "message" : "masque"} role="status">{message}</p>

      <div className="cadre profil-vendeur">
        <LogoBoutique boutique={{ nom, logo: profil?.photo }} />
        <div>
          <p className="profil-vendeur__nom">{nom}</p>
          <p>Compte vérifié{inscritLe && ` · depuis ${moisAnnee(inscritLe)}`}</p>
        </div>
        <button className="bouton-icone" type="button" aria-label="Modifier mon profil" aria-haspopup="dialog" onClick={() => ouvrir(Informations)}>
          <Icone nom="crayon-20" />
        </button>
      </div>

      <div className="reglages__colonne">
        <section>
          <h2>Mon profil</h2>
          <ul className="cadre reglages__liste">
            <LigneReglage icone="reglage-compte" nom="Informations personnelles" onClick={() => ouvrir(Informations)} />
            <LigneReglage icone="reglage-cadenas" nom="Sécurité et mot de passe" onClick={() => ouvrir(MotDePasse)} />
            <LigneReglage icone="reglage-portefeuille" nom="Moyen de versement" onClick={() => ouvrir(Versement)} />
          </ul>
        </section>
        <section>
          <h2>Notifications</h2>
          <ul className="cadre reglages__liste">
            {NOTIFICATIONS.map(({ id, defaut, ...textes }) => (
              <Interrupteur
                key={id} {...textes} actif={notifications[id] ?? defaut}
                onChange={(valeur) => modifier({ notifications: { ...notifications, [id]: valeur } })}
              />
            ))}
          </ul>
        </section>
      </div>

      <div className="reglages__colonne">
        <section>
          <h2>Préférences</h2>
          {/* Un seul choix existe pour l'instant : affiché, sans flèche ni action. */}
          <dl className="cadre reglages__liste">
            <div className="reglage"><dt className="reglage__nom">Langue</dt><dd className="reglage__valeur">Français</dd></div>
            <div className="reglage"><dt className="reglage__nom">Devise</dt><dd className="reglage__valeur">FCFA</dd></div>
          </dl>
        </section>
        <ul className="cadre reglages__liste">
          <LigneReglage icone="reglage-aide" nom="Centre d'aide vendeur" to="/aide" />
          <LigneReglage icone="reglage-deconnexion" nom="Se déconnecter" sortie onClick={deconnecter} />
        </ul>
      </div>

      {Fenetre && <Fenetre confirmer={setMessage} onFermer={() => setFenetre(null)} />}
    </div>
  );
}
