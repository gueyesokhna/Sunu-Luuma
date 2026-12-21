import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import Champ from "../components/Champ.jsx";
import ChampFichier from "../components/ChampFichier.jsx";
import { IMAGES } from "../components/ChoixPhoto.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import FenetreMotDePasse from "../components/FenetreMotDePasse.jsx";
import LogoBoutique from "../components/LogoBoutique.jsx";
import { LigneReglage } from "../components/Reglages.jsx";
import { depuis } from "../dates.js";
import { reduireImage } from "../reduireImage.js";

export default function MonProfil() {
  const { compte, modifier, changerMotDePasse } = useCompte();
  const naviguer = useNavigate();
  const { key } = useLocation();
  const [photo, setPhoto] = useState(compte.photo ?? null);
  const [erreur, setErreur] = useState("");
  const [fenetre, setFenetre] = useState(false);
  const [message, setMessage] = useState("");

  const enregistrer = (evenement) => {
    evenement.preventDefault();
    const nom = new FormData(evenement.currentTarget).get("nom").trim().replace(/\s+/g, " ");
    if (!nom) return setErreur("Entrez votre prénom et votre nom.");
    try {
      modifier({ nom, photo });
    } catch {
      return setErreur("Ce navigateur n'a plus de place pour la photo. Choisissez-en une plus légère.");
    }
    // Comme dans la maquette : retour à l'écran précédent.
    if (key === "default") naviguer("/compte", { replace: true });
    else naviguer(-1);
  };

  return (
    <>
      <EnteteRetour titre="Mon profil" repli="/compte" panier={false} />
      <form className="reglages mon-profil" onSubmit={enregistrer}>
        <p className={message ? "message" : "masque"} role="status">{message}</p>

        <div className="mon-profil__photo">
          <ChampFichier
            className="photo-centree" types={IMAGES}
            onFichier={async (fichier) => setPhoto(await reduireImage(fichier, 176, 176))}
          >
            <LogoBoutique boutique={{ nom: compte.nom, logo: photo }} />
            <span>Changer la photo</span>
          </ChampFichier>
          {photo && <button type="button" onClick={() => setPhoto(null)}>Retirer la photo</button>}
        </div>

        <section>
          <h2>Informations personnelles</h2>
          <Champ etiquette="Prénom et nom" name="nom" autoComplete="name" defaultValue={compte.nom} erreur={erreur} />
          <Champ
            etiquette="Téléphone" type="tel" value={compte.telephone} disabled
            aide="Il vous sert à vous connecter et ne peut pas être modifié ici."
          />
        </section>

        <section>
          <h2>Sécurité</h2>
          <ul className="cadre reglages__liste">
            <LigneReglage
              icone="reglage-cadenas" nom="Changer le mot de passe"
              onClick={() => {
                setMessage("");
                setFenetre(true);
              }}
            />
          </ul>
          {compte.motDePasseLe && (
            <p className="mon-profil__date">Dernière modification du mot de passe : {depuis(compte.motDePasseLe)}.</p>
          )}
        </section>

        <div className="barre-fixe">
          <button className="bouton bouton--grand" type="submit">Enregistrer les modifications</button>
        </div>
      </form>

      {fenetre && (
        <FenetreMotDePasse
          titre="Changer le mot de passe" espace="comptes" telephone={compte.telephone}
          onChanger={async (motsDePasse) => {
            await changerMotDePasse(motsDePasse);
            setMessage("Votre mot de passe est modifié.");
          }}
          onFermer={() => setFenetre(false)}
        />
      )}
    </>
  );
}
