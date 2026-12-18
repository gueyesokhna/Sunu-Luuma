import { Link } from "react-router";
import Icone from "./Icone.jsx";

// Comme dans la maquette, la barre ouvre l'écran de recherche.
export default function Recherche() {
  return (
    <Link className="recherche" to="/recherche">
      <span className="recherche__icone"><Icone nom="recherche" /></span>
      Rechercher un produit, une boutique
    </Link>
  );
}
