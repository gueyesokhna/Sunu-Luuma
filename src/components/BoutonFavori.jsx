import { useAchats } from "../AchatsContext.jsx";
import Icone from "./Icone.jsx";

export default function BoutonFavori({ produit: { id, nom } }) {
  const { favoris, basculerFavori } = useAchats();
  const favori = favoris.includes(id);

  return (
    <button
      className="favori"
      type="button"
      aria-label={`Ajouter ${nom} aux favoris`}
      aria-pressed={favori}
      onClick={() => basculerFavori(id)}
    >
      <Icone nom={favori ? "coeur-plein" : "coeur"} />
    </button>
  );
}
