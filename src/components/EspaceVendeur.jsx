import { startTransition, useEffect, useRef } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { useActivite } from "../ActiviteContext.jsx";
import { useVendeur } from "../VendeurContext.jsx";
import Icone from "./Icone.jsx";
import LogoBoutique from "./LogoBoutique.jsx";
import PiedDePage from "./PiedDePage.jsx";

const LIENS = [
  { nom: "Tableau de bord", icone: "accueil", lien: "/vendeur" },
  { nom: "Ma boutique", icone: "boutiques", lien: "/vendeur/boutique" },
  { nom: "Mes produits", icone: "image", lien: "/vendeur/produits" },
  { nom: "Mes commandes", icone: "colis", lien: "/vendeur/commandes" },
  { nom: "Mes ventes", icone: "statistiques", lien: "/vendeur/ventes" },
  { nom: "Mon profil", icone: "compte-22", lien: "/vendeur/profil" },
  { nom: "Paramètres", icone: "reglages", lien: "/vendeur/parametres" },
];

/** Icône qui prend la couleur du texte : noire, ou bordeaux pour la page ouverte. */
function IconeMenu({ nom }) {
  return <i className="menu-vendeur__icone" style={{ "--icone": `url("/assets/icons/${nom}.svg")` }} aria-hidden="true" />;
}

function MenuVendeur() {
  const { vendeur, deconnecter } = useVendeur();
  const { nouvelles: { length: nombre } } = useActivite();
  const naviguer = useNavigate();

  return (
    <>
      <div className="menu-vendeur__boutique">
        <LogoBoutique boutique={vendeur.boutique} />
        <div>
          <p>{vendeur.boutique.nom}</p>
          <p>{vendeur.nom}</p>
        </div>
      </div>
      <nav className="menu-vendeur__liens" aria-label="Espace vendeur">
        {LIENS.map(({ nom, icone, lien }) => (
          <NavLink key={lien} to={lien} end={lien === "/vendeur"}>
            <IconeMenu nom={icone} />
            {nom}
            {icone === "colis" && nombre > 0 && <span aria-label={`${nombre} à confirmer`}>{nombre}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="menu-vendeur__liens menu-vendeur__bas">
        <Link to="/aide"><IconeMenu nom="aide" />Centre d'aide</Link>
        <button
          type="button"
          // Les deux ensemble : sinon l'espace, déjà fermé, renverrait à la page de connexion.
          onClick={() => startTransition(() => {
            naviguer("/");
            deconnecter();
          })}
        >
          <IconeMenu nom="deconnexion" />Se déconnecter
        </button>
      </div>
    </>
  );
}

/** Cadre des pages du vendeur : menu fixe à gauche sur ordinateur, tiroir sur mobile et tablette. */
export default function EspaceVendeur() {
  const { vendeur } = useVendeur();
  const { nouvelles: { length: nombre } } = useActivite();
  const { pathname } = useLocation();
  const menu = useRef(null);

  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  if (!vendeur.boutique) return <Navigate to="/vendeur/creation/profil" replace />;

  const titre = LIENS.find(({ lien }) => pathname === lien || (lien !== "/vendeur" && pathname.startsWith(`${lien}/`)))?.nom ?? "Espace vendeur";

  return (
    <div className="espace">
      <aside className="espace__menu menu-vendeur">
        <Link className="espace__logo" to="/" aria-label="Sunu Luuma, voir le site"><Icone nom="logo" /></Link>
        <MenuVendeur />
      </aside>

      <div className="espace__page">
        <header className="espace__entete">
          <p className="espace__bandeau">
            <Icone nom="boutique" /><strong>Espace vendeur</strong> · {vendeur.boutique.nom}
          </p>
          <div className="espace__barre">
            <button
              className="bouton-icone espace__ouvrir"
              type="button"
              aria-label="Ouvrir le menu"
              aria-haspopup="dialog"
              onClick={() => menu.current.showModal()}
            >
              <Icone nom="menu" />
            </button>
            <p className="espace__titre">{titre}</p>
            <Link
              className={`bouton-icone ${nombre ? "espace__cloche" : ""}`}
              to="/vendeur/commandes"
              aria-label={`Nouvelles commandes : ${nombre}`}
            >
              <Icone nom="cloche" />
            </Link>
          </div>
        </header>
        <main><Outlet /></main>
        <PiedDePage vendeur />
      </div>

      <dialog
        className="tiroir menu-vendeur"
        ref={menu}
        aria-label="Menu vendeur"
        onClick={({ target, currentTarget, clientX }) => {
          const surVoile = target === currentTarget && clientX > currentTarget.getBoundingClientRect().right;
          if (surVoile || target.closest("a")) currentTarget.close();
        }}
      >
        <div className="menu-vendeur__entete">
          <p>Espace vendeur</p>
          <button className="bouton-icone" type="button" aria-label="Fermer le menu" onClick={() => menu.current.close()}>
            <Icone nom="fermer" />
          </button>
        </div>
        <MenuVendeur />
      </dialog>
    </div>
  );
}
