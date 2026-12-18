import { useRef } from "react";
import { Link, NavLink } from "react-router";
import Icone from "./Icone.jsx";
import LienPanier from "./LienPanier.jsx";
import MenuTiroir from "./MenuTiroir.jsx";
import Recherche from "./Recherche.jsx";

export default function Entete() {
  const menu = useRef(null);

  return (
    <header className="entete">
      <div className="entete__contenu">
        <div className="entete__gauche">
          <button
            className="bouton-icone entete__menu"
            type="button"
            aria-label="Ouvrir le menu"
            aria-haspopup="dialog"
            onClick={() => menu.current.showModal()}
          >
            <Icone nom="menu" />
          </button>
          <Link to="/"><Icone nom="logo" alt="Sunu Luuma, accueil" /></Link>
        </div>

        <nav className="entete__nav" aria-label="Navigation principale">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/categories">Catégories</NavLink>
          <NavLink to="/boutiques">Boutiques</NavLink>
        </nav>

        <div className="entete__recherche"><Recherche /></div>

        <div className="entete__droite">
          <Link className="bouton bouton--secondaire entete__vendre" to="/devenir-vendeur">Devenir vendeur</Link>
          <Link className="bouton-icone entete__compte" to="/compte" aria-label="Mon compte">
            <Icone nom="compte" />
          </Link>
          <LienPanier />
        </div>
      </div>
      <MenuTiroir ref={menu} />
    </header>
  );
}
