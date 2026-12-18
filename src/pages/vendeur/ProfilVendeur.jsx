import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import Champ from "../../components/Champ.jsx";
import ChampFichier from "../../components/ChampFichier.jsx";
import Encadre from "../../components/Encadre.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import Progression from "../../components/Progression.jsx";
import { VILLES } from "../../data/vendeur.js";
import { reduireImage } from "../../reduireImage.js";
import { useVendeur } from "../../VendeurContext.jsx";

const RASSURANCE = [
  { icone: "bouclier", titre: "Informations privées", texte: "Vos clientes ne voient que le nom de votre boutique." },
  { icone: "portefeuille-22", titre: "Vos gains", texte: "Versés sur Wave ou Orange Money après chaque livraison." },
];

/** Étape 1 sur 2 : profil du vendeur. « Plus tard » passe directement à la boutique. */
export default function ProfilVendeur() {
  const naviguer = useNavigate();
  const { vendeur, modifier } = useVendeur();
  const { profil, telephone, boutique } = vendeur;
  const [photo, setPhoto] = useState(profil?.photo ?? null);
  const [piece, setPiece] = useState(profil?.piece ?? "");
  const [erreurPiece, setErreurPiece] = useState("");

  if (boutique) return <Navigate to="/vendeur" replace />;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    if (!piece) return setErreurPiece("Ajoutez votre pièce d'identité, ou choisissez « Plus tard ».");
    const { ville, quartier, versement } = Object.fromEntries(new FormData(evenement.currentTarget));
    // De la pièce d'identité, on ne garde que le nom du fichier : il n'y a pas encore de serveur pour la recevoir.
    modifier({ profil: { photo, ville, quartier: quartier.trim(), versement, piece } });
    naviguer("/vendeur/creation/boutique");
  };

  return (
    <>
      <EnteteRetour titre="Mon profil vendeur" balise="p" repli="/devenir-vendeur" panier={false} />
      <div className="assistant">
        <form className="assistant__formulaire" onSubmit={envoyer}>
          <Progression nom="Profil vendeur" etape={1} />
          <h1>Parlez-nous de vous</h1>
          <p className="assistant__intro">
            Ces informations nous permettent de vérifier votre activité et de vous verser vos gains.
          </p>

          <ChampFichier
            className="photo-ronde"
            types={["image/jpeg", "image/png", "image/webp"]}
            onFichier={async (fichier) => setPhoto(await reduireImage(fichier, 128, 128))}
          >
            <span className="photo-ronde__image">{photo ? <img src={photo} alt="" /> : <Icone nom="photo" />}</span>
            <span>
              <strong>{photo ? "Changer la photo" : "Ajouter une photo"}</strong>
              Visible uniquement par Sunu Luuma
            </span>
          </ChampFichier>

          <div className="assistant__paire">
            <Champ etiquette="Ville" name="ville" options={VILLES} defaultValue={profil?.ville} />
            <Champ
              etiquette="Quartier" name="quartier" placeholder="Ex. Sacré-Cœur" pattern=".*\S.*"
              defaultValue={profil?.quartier}
            />
          </div>

          <div className="champ">
            <p className="champ__etiquette">Pièce d'identité</p>
            <ChampFichier
              titre="Téléverser votre CNI"
              texte="Photo recto lisible · JPG ou PDF"
              types={["image/jpeg", "application/pdf"]}
              choisi={piece}
              erreur={erreurPiece}
              onFichier={(fichier) => {
                setPiece(fichier.name);
                setErreurPiece("");
              }}
            />
          </div>

          <Champ
            etiquette="Recevoir mes paiements sur" name="versement" defaultValue={profil?.versement}
            options={[`Wave · ${telephone}`, `Orange Money · ${telephone}`]}
          />

          <div className="barre-fixe barre-fixe--duo">
            <Link className="bouton bouton--texte bouton--grand" to="/vendeur/creation/boutique">Plus tard</Link>
            <button className="bouton bouton--grand" type="submit">Continuer</button>
          </div>
        </form>
        <aside className="assistant__aide"><Encadre lignes={RASSURANCE} /></aside>
      </div>
    </>
  );
}
