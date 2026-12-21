import { useEffect, useId, useRef, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { useAdmin } from "../AdminContext.jsx";
import { initiales, MENU_ADMIN, NOTIFICATIONS_ADMIN, SUGGESTIONS } from "../data/admin.js";
import Icone from "./Icone.jsx";
import { sansAccents, useFermeture } from "./OutilsAdmin.jsx";

const dateDuJour = () => {
  const date = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  return date[0].toUpperCase() + date.slice(1);
};

/** Recherche globale : suggestions de commandes, dossiers et boutiques, au clavier comme à la souris. */
function RechercheAdmin() {
  const naviguer = useNavigate();
  const id = useId();
  const zone = useRef(null);
  const [texte, setTexte] = useState("");
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(-1);
  const fermer = () => { setOuvert(false); setActif(-1); };
  useFermeture(zone, ouvert, fermer);

  const recherche = sansAccents(texte.trim());
  const resultats = SUGGESTIONS.filter(({ titre, detail }) => sansAccents(`${titre} ${detail}`).includes(recherche));

  const ouvrir = (suggestion) => {
    fermer();
    setTexte("");
    naviguer(suggestion.chemin);
  };

  const clavier = (evenement) => {
    if (evenement.key === "ArrowDown" || evenement.key === "ArrowUp") {
      evenement.preventDefault();
      setOuvert(true);
      if (!resultats.length) return;
      const pas = evenement.key === "ArrowDown" ? 1 : -1;
      setActif((resultats.length + actif + pas) % resultats.length);
    } else if (evenement.key === "Enter") {
      evenement.preventDefault();
      const choix = resultats[actif] ?? (recherche && resultats[0]);
      if (choix) ouvrir(choix);
    } else if (evenement.key === "Escape") {
      fermer();
    }
  };

  return (
    <div className="recherche-admin" ref={zone}>
      <label className="recherche-admin__champ">
        <Icone nom="admin/recherche-18" width="18" height="18" />
        <span className="masque">Rechercher</span>
        <input
          type="search"
          role="combobox"
          aria-expanded={ouvert}
          aria-controls={`${id}-liste`}
          aria-activedescendant={actif >= 0 ? `${id}-${actif}` : undefined}
          aria-autocomplete="list"
          placeholder="Rechercher une commande, une vendeuse, un produit…"
          value={texte}
          onFocus={() => setOuvert(true)}
          onClick={() => setOuvert(true)}
          onChange={(evenement) => { setTexte(evenement.target.value); setOuvert(true); setActif(-1); }}
          onKeyDown={clavier}
        />
      </label>
      {ouvert && (
        <div className="recherche-admin__suggestions panneau-flottant">
          <p className="recherche-admin__titre" id={`${id}-titre`}>{recherche ? "Résultats" : "Suggestions"}</p>
          <ul id={`${id}-liste`} role="listbox" aria-labelledby={`${id}-titre`}>
            {resultats.map((suggestion, index) => (
              <li
                key={suggestion.chemin}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === actif}
                className="ligne-flottante"
                onPointerDown={(evenement) => evenement.preventDefault()}
                onClick={() => ouvrir(suggestion)}
                onPointerEnter={() => setActif(index)}
              >
                <span className="ligne-flottante__pastille"><Icone nom={`admin/${suggestion.icone}`} width="18" height="18" /></span>
                <span className="ligne-flottante__texte">
                  <strong>{suggestion.titre}</strong>
                  <span>{suggestion.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          {!resultats.length && <p className="recherche-admin__vide">Aucun résultat pour « {texte.trim()} ».</p>}
        </div>
      )}
    </div>
  );
}

/** Cloche et panneau des dernières notifications. */
function NotificationsAdmin() {
  const zone = useRef(null);
  const id = useId();
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);
  useFermeture(zone, ouvert, fermer);
  const { nonLues: nombre } = useAdmin();

  return (
    <div className="notifications-admin" ref={zone}>
      <button
        type="button"
        className="notifications-admin__cloche"
        aria-expanded={ouvert}
        aria-controls={id}
        aria-label={nombre > 0 ? `Notifications : ${nombre} nouvelles` : "Notifications"}
        onClick={() => setOuvert(!ouvert)}
      >
        <Icone nom="admin/notification" width="22" height="22" />
        {nombre > 0 && <span className="notifications-admin__pastille" aria-hidden="true">{nombre}</span>}
      </button>
      {ouvert && (
        <div className="notifications-admin__panneau panneau-flottant" id={id}>
          <div className="notifications-admin__entete">
            <h2>Notifications</h2>
            <p>{nombre > 0 ? `${nombre} nouvelles` : "Tout est lu"}</p>
          </div>
          <ul>
            {NOTIFICATIONS_ADMIN.map((notification) => (
              <li key={notification.id}>
                <Link className="ligne-flottante" to={notification.chemin} onClick={fermer}>
                  <span className="ligne-flottante__pastille ligne-flottante__pastille--rose">
                    <Icone nom={`admin/${notification.icone}`} width="18" height="18" />
                  </span>
                  <span className="ligne-flottante__texte">
                    <strong>{notification.titre}</strong>
                    <span>{notification.quand}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="notifications-admin__tout" to="/admin/notifications" onClick={fermer}>Voir toutes les notifications</Link>
        </div>
      )}
    </div>
  );
}

/** Espace administration : menu latéral, barre du haut et page courante. */
export default function EspaceAdmin() {
  const { admin, deconnecter, aTraiter } = useAdmin();
  const { pathname, search } = useLocation();
  const naviguer = useNavigate();
  const [menuOuvert, setMenuOuvert] = useState(false);

  // Nouvelle page : le menu mobile se referme.
  const [page, setPage] = useState(pathname);
  if (page !== pathname) {
    setPage(pathname);
    setMenuOuvert(false);
  }

  useEffect(() => {
    if (!menuOuvert) return;
    const echap = (evenement) => { if (evenement.key === "Escape") setMenuOuvert(false); };
    document.addEventListener("keydown", echap);
    return () => document.removeEventListener("keydown", echap);
  }, [menuOuvert]);

  if (!admin) return <Navigate to="/admin/connexion" replace state={{ de: pathname + search }} />;

  const quitter = () => {
    deconnecter();
    naviguer("/admin/connexion", { replace: true });
  };

  return (
    <div className={`admin${menuOuvert ? " admin--menu-ouvert" : ""}`}>
      <aside className="admin__menu" id="menu-admin" aria-label="Menu de l'administration">
        <div className="admin__marque">
          <Link to="/admin" aria-label="Tableau de bord Sunu Luuma"><Icone nom="admin/logo" width="86" height="40" /></Link>
          <p>Administration</p>
          <button className="admin__fermer" type="button" aria-label="Fermer le menu" onClick={() => setMenuOuvert(false)}>
            <Icone nom="admin/fermer-18" width="18" height="18" />
          </button>
        </div>
        <nav>
          <ul>
            {MENU_ADMIN.map(({ chemin, libelle, icone, iconeActive = icone, rubrique, fin }) => {
              const attente = aTraiter[rubrique];
              return (
                <li key={chemin}>
                  <NavLink className="admin__lien" to={chemin} end={fin}>
                    {({ isActive }) => (
                      <>
                        <Icone nom={`admin/${isActive ? iconeActive : icone}`} width="20" height="20" />
                        <span>{libelle}</span>
                        {attente > 0 && <span className="badge">{attente}<span className="masque"> à traiter</span></span>}
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="admin__profil">
          <span className="admin__avatar" aria-hidden="true">{initiales(admin.nom)}</span>
          <p><strong>{admin.nom}</strong><span>{admin.role}</span></p>
          <button type="button" aria-label="Se déconnecter" title="Se déconnecter" onClick={quitter}>
            <Icone nom="admin/deconnexion" width="20" height="20" />
          </button>
        </div>
      </aside>
      <div className="admin__voile" aria-hidden="true" onClick={() => setMenuOuvert(false)} />

      <header className="admin__barre">
        <button
          className="admin__burger"
          type="button"
          aria-label="Ouvrir le menu"
          aria-controls="menu-admin"
          aria-expanded={menuOuvert}
          onClick={() => setMenuOuvert(true)}
        >
          <Icone nom="menu" width="24" height="24" />
        </button>
        <RechercheAdmin />
        <div className="admin__outils">
          <NotificationsAdmin />
          <p className="admin__date">{dateDuJour()}</p>
        </div>
      </header>

      <main className="admin__contenu"><Outlet /></main>
    </div>
  );
}
