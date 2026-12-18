import { Link } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import Icone from "./Icone.jsx";

export default function LienPanier() {
  const { nombreArticles } = useAchats();

  return (
    <Link
      className="bouton-icone lien-panier"
      to="/panier"
      aria-label={`Panier, ${nombreArticles} article${nombreArticles > 1 ? "s" : ""}`}
    >
      <Icone nom="panier" />
      {nombreArticles > 0 && <span className="pastille">{nombreArticles > 99 ? "99+" : nombreArticles}</span>}
    </Link>
  );
}
