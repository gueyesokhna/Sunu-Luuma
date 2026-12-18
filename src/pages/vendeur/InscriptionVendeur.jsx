import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import CadreCompte from "../../components/CadreCompte.jsx";
import Champ from "../../components/Champ.jsx";
import { normaliserTelephone } from "../../data/comptes.js";
import { ACTIVITES } from "../../data/vendeur.js";
import { useVendeur } from "../../VendeurContext.jsx";

export default function InscriptionVendeur() {
  const naviguer = useNavigate();
  const { vendeur, inscription, preparerInscription } = useVendeur(); // `inscription` : retour depuis la vérification
  const [accepte, setAccepte] = useState(Boolean(inscription));
  const [erreurs, setErreurs] = useState({});

  if (vendeur) return <Navigate to="/vendeur" replace />;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    const saisie = Object.fromEntries(new FormData(evenement.currentTarget));
    const nom = saisie.nom.trim().replace(/\s+/g, " ");
    const telephone = normaliserTelephone(saisie.telephone);
    const problemes = {};
    if (!nom) problemes.nom = "Entrez votre prénom et votre nom.";
    if (!telephone) problemes.telephone = "Entrez un numéro à 9 chiffres, par exemple 78 123 45 67.";
    if (!/\d/.test(saisie.motDePasse)) problemes.motDePasse = "Ajoutez au moins un chiffre.";
    if (Object.keys(problemes).length) return setErreurs(problemes);

    try {
      preparerInscription({ nom, telephone, activite: saisie.activite, motDePasse: saisie.motDePasse });
      naviguer("/vendeur/verification");
    } catch (erreur) {
      setErreurs({ telephone: erreur.message });
    }
  };

  return (
    <CadreCompte titre="Compte vendeur" vendeur repli="/devenir-vendeur">
      <form className="compte__formulaire sans-pied" onSubmit={envoyer}>
        <div className="compte__titre">
          <h1>Créez votre compte vendeur</h1>
          <p>Ces informations restent privées. Vos clientes ne voient que le nom de votre boutique.</p>
        </div>
        <Champ
          etiquette="Prénom et nom" name="nom" autoComplete="name" placeholder="Votre prénom et nom"
          defaultValue={inscription?.nom} erreur={erreurs.nom}
        />
        <Champ
          etiquette="Téléphone (Wave / Orange Money)" name="telephone" type="tel" autoComplete="username"
          placeholder="Ex. 78 123 45 67" defaultValue={inscription?.telephone} erreur={erreurs.telephone}
        />
        <Champ
          etiquette="Type d'activité" name="activite" options={ACTIVITES}
          placeholder="Choisissez votre activité" defaultValue={inscription?.activite}
        />
        <Champ
          etiquette="Mot de passe" name="motDePasse" type="password" autoComplete="new-password"
          placeholder="Votre mot de passe" minLength="8" aide="Au moins 8 caractères dont un chiffre"
          erreur={erreurs.motDePasse}
        />
        <label className="case">
          <input type="checkbox" checked={accepte} onChange={(e) => setAccepte(e.target.checked)} />
          J'accepte les conditions vendeur et la charte qualité de Sunu Luuma.
        </label>
        <button className="bouton bouton--grand" type="submit" disabled={!accepte}>Continuer</button>
        <p className="compte__lien">Déjà vendeur ? <Link to="/vendeur/connexion">Se connecter</Link></p>
      </form>
    </CadreCompte>
  );
}
