import { formaterPrix } from "../formaterPrix.js";
import Icone from "./Icone.jsx";

/** Articles d'une commande : [{ id, nom, image, prix, quantite }]. */
export default function ListeArticles({ articles, onRetirer }) {
  return (
    <ul className="lignes cadre">
      {articles.map(({ id, nom, image, prix, quantite }) => (
        <li key={id}>
          <img src={image} alt="" width="48" height="48" />
          <div className="lignes__texte">
            <p>{nom}</p>
            <p className="lignes__quantite">×&nbsp;{quantite}</p>
          </div>
          <p className="lignes__prix">{formaterPrix(prix)}</p>
          {onRetirer && (
            <button type="button" aria-label={`Retirer ${nom} de la commande`} onClick={() => onRetirer(id)}>
              <Icone nom="poubelle" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
