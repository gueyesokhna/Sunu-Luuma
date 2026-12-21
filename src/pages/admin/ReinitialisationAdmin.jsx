import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import CadreAdmin from "../../components/CadreAdmin.jsx";
import Champ from "../../components/Champ.jsx";
import Icone from "../../components/Icone.jsx";
import SaisieCode, { RenvoiCode } from "../../components/SaisieCode.jsx";
import { ADMIN_DEMO, masquerTelephone } from "../../data/admin.js";
import { normaliserTelephone } from "../../data/comptes.js";

const LONGUEUR = 4;
const CHEMIN = "/admin/mot-de-passe-oublie";

/** Étape 1 : le numéro du compte administrateur. Démonstration : seul le compte ADMIN_DEMO existe. */
export function MotDePasseOublieAdmin() {
  const { admin } = useAdmin();
  const naviguer = useNavigate();
  const { state } = useLocation();
  const [erreur, setErreur] = useState("");

  if (admin) return <Navigate to="/admin" replace />;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    const telephone = normaliserTelephone(new FormData(evenement.currentTarget).get("telephone"));
    if (!telephone) return setErreur("Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.");
    if (telephone !== ADMIN_DEMO.telephone) return setErreur("Aucun compte administrateur n'est lié à ce numéro.");
    naviguer(`${CHEMIN}/code`, { state: { telephone } });
  };

  return (
    <CadreAdmin>
      <form className="acces-admin__etape" onSubmit={envoyer} noValidate>
        <Link className="acces-admin__retour" to="/admin/connexion">
          <Icone nom="admin/retour-18" width="18" height="18" />Retour à la connexion
        </Link>
        <div className="acces-admin__titre">
          <h1>Mot de passe oublié</h1>
          <p>Saisissez le numéro de téléphone de votre compte administrateur. Nous vous envoyons un code de vérification par SMS.</p>
        </div>
        <Champ
          etiquette="Numéro de téléphone" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 77 123 45 67" defaultValue={state?.telephone} erreur={erreur}
        />
        <button className="bouton bouton--grand" type="submit">Envoyer le code par SMS</button>
        <p className="verification__demo">Démonstration : numéro {ADMIN_DEMO.telephone}</p>
      </form>
    </CadreAdmin>
  );
}

/** Étape 2 : le code reçu par SMS. Démonstration : tout code à 4 chiffres est accepté. */
export function CodeReinitialisationAdmin() {
  const naviguer = useNavigate();
  const { state } = useLocation();
  const [code, setCode] = useState("");

  if (!state?.telephone) return <Navigate to={CHEMIN} replace />;

  const verifier = (evenement) => {
    evenement.preventDefault();
    naviguer(`${CHEMIN}/nouveau`, { replace: true, state: { ...state, verifie: true } });
  };

  return (
    <CadreAdmin>
      <form className="acces-admin__etape" onSubmit={verifier}>
        <Link className="acces-admin__retour" to={CHEMIN} state={state}>
          <Icone nom="admin/retour-18" width="18" height="18" />Modifier le numéro
        </Link>
        <div className="acces-admin__titre">
          <h1>Code de réinitialisation</h1>
          <p>
            Cliquez sur les cases pour saisir le code à 4 chiffres reçu par SMS au{" "}
            <span className="sans-coupure">{masquerTelephone(state.telephone)}</span>.
          </p>
        </div>
        <SaisieCode longueur={LONGUEUR} code={code} onCode={setCode} className="code--admin" />
        <RenvoiCode icone="admin/horloge-16" />
        <button className="bouton bouton--grand" type="submit" disabled={code.length < LONGUEUR}>Vérifier le code</button>
        <p className="verification__demo">Démonstration : aucun SMS n'est envoyé, saisissez 4 chiffres au choix.</p>
      </form>
    </CadreAdmin>
  );
}

/** Étape 3 : le nouveau mot de passe, avec ses règles qui se cochent à la saisie. */
export function NouveauMotDePasseAdmin() {
  const { motDePasse, changerMotDePasse } = useAdmin();
  const naviguer = useNavigate();
  const { state } = useLocation();
  const [nouveau, setNouveau] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreur, setErreur] = useState("");

  if (!state?.verifie) return <Navigate to={CHEMIN} replace />;

  const regles = [
    ["8 caractères minimum", nouveau.length >= 8],
    ["Au moins un chiffre", /\d/.test(nouveau)],
    ["Différent de l'ancien mot de passe", nouveau !== "" && nouveau !== motDePasse],
  ];

  const enregistrer = (evenement) => {
    evenement.preventDefault();
    if (regles.some(([, ok]) => !ok)) return setErreur("Le mot de passe ne respecte pas toutes les règles ci-dessous.");
    if (nouveau !== confirmation) return setErreur("Les deux mots de passe ne sont pas identiques.");
    changerMotDePasse(nouveau);
    naviguer(`${CHEMIN}/termine`, { replace: true, state: { telephone: state.telephone, termine: true } });
  };

  return (
    <CadreAdmin>
      <form className="acces-admin__etape" onSubmit={enregistrer} noValidate>
        <div className="acces-admin__titre">
          <h1>Nouveau mot de passe</h1>
          <p>Choisissez un mot de passe que vous n'avez jamais utilisé sur Sunu Luuma.</p>
        </div>
        <input className="masque" name="identifiant" autoComplete="username" value={state.telephone} readOnly tabIndex={-1} aria-hidden="true" />
        <Champ
          etiquette="Nouveau mot de passe" name="nouveau" type="password" autoComplete="new-password"
          placeholder="8 caractères minimum" value={nouveau} onChange={(e) => { setNouveau(e.target.value); setErreur(""); }}
        />
        <Champ
          etiquette="Confirmer le mot de passe" name="confirmation" type="password" autoComplete="new-password"
          placeholder="Saisissez-le à nouveau" value={confirmation} onChange={(e) => { setConfirmation(e.target.value); setErreur(""); }}
          erreur={erreur}
        />
        <ul className="regles-admin" aria-label="Règles du mot de passe">
          {regles.map(([texte, ok]) => (
            <li key={texte} className={ok ? "est-valide" : undefined}>
              {ok ? <Icone nom="admin/valider-14" width="16" height="16" /> : <span className="regles-admin__vide" aria-hidden="true" />}
              <span>{texte}<span className="masque"> : {ok ? "respectée" : "non respectée"}</span></span>
            </li>
          ))}
        </ul>
        <button className="bouton bouton--grand" type="submit">Enregistrer le mot de passe</button>
      </form>
    </CadreAdmin>
  );
}

/** Étape 4 : confirmation. */
export function MotDePasseModifieAdmin() {
  const { state } = useLocation();
  if (!state?.termine) return <Navigate to={CHEMIN} replace />;

  return (
    <CadreAdmin>
      <div className="acces-admin__etape">
        <span className="acces-admin__succes"><Icone nom="admin/succes-18" width="36" height="36" /></span>
        <div className="acces-admin__titre">
          <h1>Mot de passe modifié</h1>
          <p>
            Votre nouveau mot de passe est enregistré. Un SMS de confirmation a été envoyé au{" "}
            <span className="sans-coupure">{masquerTelephone(state.telephone)}</span>.
          </p>
        </div>
        <Link className="bouton bouton--grand" to="/admin/connexion">Se connecter</Link>
      </div>
    </CadreAdmin>
  );
}
