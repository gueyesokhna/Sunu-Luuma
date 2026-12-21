import { reduireImage } from "../reduireImage.js";
import ChampFichier from "./ChampFichier.jsx";
import Icone from "./Icone.jsx";

export const IMAGES = ["image/jpeg", "image/png", "image/webp"];

/** Photo ronde à choisir : photo de profil ou, avec `logo`, logo de la boutique. */
export default function ChoixPhoto({ photo, logo = false, onPhoto }) {
  const cote = logo ? 192 : 128;

  return (
    <ChampFichier
      className={`photo-ronde ${logo ? "photo-ronde--logo" : ""}`}
      types={IMAGES}
      onFichier={async (fichier) => onPhoto(await reduireImage(fichier, cote, cote))}
    >
      <span className="photo-ronde__image">{photo ? <img src={photo} alt="" /> : <Icone nom="photo" />}</span>
      {logo ? (
        <span>
          <span className="photo-ronde__titre">Logo de la boutique</span>
          <strong>{photo ? "Changer le logo" : "Ajouter un logo"}</strong>
        </span>
      ) : (
        <span>
          <strong>{photo ? "Changer la photo" : "Ajouter une photo"}</strong>
          Visible uniquement par Sunu Luuma
        </span>
      )}
    </ChampFichier>
  );
}
