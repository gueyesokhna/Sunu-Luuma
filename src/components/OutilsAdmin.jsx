import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import Icone from "./Icone.jsx";

/** Recherche tolérante : « gediawaye » trouve « Guédiawaye ». */
export const sansAccents = (texte) => texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export const contient = (champs, recherche) => sansAccents(champs.join(" ")).includes(sansAccents(recherche.trim()));

/** Message de confirmation : disparaît seul après 5 secondes. `initial` : message reçu d'une autre page. */
export function useToast(initial = null) {
  const [toast, setToast] = useState(initial);
  useEffect(() => {
    if (!toast) return;
    const minuteur = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(minuteur);
  }, [toast]);
  const fermer = useCallback(() => setToast(null), []);
  return [toast, setToast, fermer];
}

/** `toast` : { titre, texte } ou null. La zone reste dans la page pour être annoncée par les lecteurs d'écran. */
export function ToastAdmin({ toast, onFermer }) {
  return (
    <div className="toast-admin" role="status">
      {toast && (
        <div className="toast-admin__contenu" key={toast.titre + toast.texte}>
          <span className="toast-admin__pastille"><Icone nom="admin/succes-18" width="18" height="18" /></span>
          <p><strong>{toast.titre}</strong><span>{toast.texte}</span></p>
          <button type="button" aria-label="Fermer le message" onClick={onFermer}>
            <Icone nom="admin/fermer-18" width="18" height="18" />
          </button>
        </div>
      )}
    </div>
  );
}

/** Bandeau d'information ambre en bas de page. */
export function InformationAdmin({ children, icone = "alerte-20", taille = 20 }) {
  return (
    <p className="information-admin">
      <Icone nom={`admin/${icone}`} width={taille} height={taille} />
      <span>{children}</span>
    </p>
  );
}

/** Titre de page, sous-titre et action principale. */
export function TitreAdmin({ titre, texte, children }) {
  return (
    <div className="titre-admin">
      <div>
        <h1>{titre}</h1>
        <p>{texte}</p>
      </div>
      {children && <div className="titre-admin__actions">{children}</div>}
    </div>
  );
}

/** Indicateur chiffré ; cliquable quand `onClick` est donné. */
export function KpiAdmin({ icone, badge, classeBadge = "", valeur, libelle, onClick }) {
  const contenu = (
    <>
      <span className="kpi-admin__haut">
        <span className="kpi-admin__pastille"><Icone nom={`admin/${icone}`} width="20" height="20" /></span>
        {badge && <span className={`badge ${classeBadge}`}>{badge}</span>}
      </span>
      <strong className="kpi-admin__valeur">{valeur}</strong>
      <span className="kpi-admin__libelle">{libelle}</span>
    </>
  );
  return onClick
    ? <button className="kpi-admin carte-admin" type="button" onClick={onClick}>{contenu}</button>
    : <div className="kpi-admin carte-admin">{contenu}</div>;
}

/** Ferme au clic à l'extérieur ou avec Échap. */
export function useFermeture(ref, ouvert, fermer) {
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (evenement) => { if (!ref.current?.contains(evenement.target)) fermer(); };
    const echap = (evenement) => { if (evenement.key === "Escape") fermer(); };
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("pointerdown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [ref, ouvert, fermer]);
}

/**
 * Bouton « Filtrer » et son panneau de puces.
 * `groupes` : [{ id, titre, options, unique }] ; `valeurs` : { [id]: [options choisies] }.
 * Le choix n'est appliqué qu'au clic sur « Appliquer ».
 */
function Filtres({ groupes, valeurs, onAppliquer }) {
  const zone = useRef(null);
  const id = useId();
  const [ouvert, setOuvert] = useState(false);
  const [brouillon, setBrouillon] = useState(valeurs);
  const fermer = useCallback(() => setOuvert(false), []);
  useFermeture(zone, ouvert, fermer);
  const nombre = Object.values(valeurs).flat().length;

  const basculer = (groupe, option) => setBrouillon((actuel) => {
    const choisies = actuel[groupe.id] ?? [];
    if (choisies.includes(option)) return { ...actuel, [groupe.id]: choisies.filter((choix) => choix !== option) };
    return { ...actuel, [groupe.id]: groupe.unique ? [option] : [...choisies, option] };
  });

  return (
    <div className="filtres-admin" ref={zone}>
      <button
        className="bouton bouton--secondaire bouton--admin"
        type="button"
        aria-expanded={ouvert}
        aria-controls={id}
        onClick={() => { setBrouillon(valeurs); setOuvert(!ouvert); }}
      >
        Filtrer{nombre > 0 && <span className="filtres-admin__nombre">{nombre}<span className="masque"> filtres actifs</span></span>}
      </button>
      {ouvert && (
        <div className="filtres-admin__panneau panneau-flottant" id={id} role="group" aria-labelledby={`${id}-titre`}>
          <div className="filtres-admin__entete">
            <h2 id={`${id}-titre`}>Filtrer</h2>
            <button type="button" aria-label="Fermer les filtres" onClick={fermer}>
              <Icone nom="admin/fermer-18" width="18" height="18" />
            </button>
          </div>
          {groupes.map((groupe) => (
            <fieldset key={groupe.id}>
              <legend>{groupe.titre}</legend>
              <div className="filtres-admin__puces">
                {groupe.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="puce-admin"
                    aria-pressed={(brouillon[groupe.id] ?? []).includes(option)}
                    onClick={() => basculer(groupe, option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="filtres-admin__actions">
            <button className="bouton bouton--texte bouton--admin" type="button" onClick={() => setBrouillon({})}>Réinitialiser</button>
            <button className="bouton bouton--admin" type="button" onClick={() => { onAppliquer(brouillon); fermer(); }}>Appliquer</button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Onglets en pilules, recherche et filtres, comme sur les maquettes.
 * `onglets` : [{ id, libelle }] ; sans `onRecherche`, pas de champ de recherche.
 */
export function BarreOutilsAdmin({ onglets, actif, onOnglet, recherche, onRecherche, placeholder, groupes, filtres, onFiltres, libelleOnglets, rechercheEtroite = false }) {
  return (
    <div className="barre-outils-admin">
      <div className="onglets-admin" role="group" aria-label={libelleOnglets}>
        {onglets.map(({ id, libelle }) => (
          <button key={id} type="button" aria-pressed={id === actif} onClick={() => onOnglet(id)}>{libelle}</button>
        ))}
      </div>
      {onRecherche && (
        <label className={`barre-outils-admin__recherche${rechercheEtroite ? " barre-outils-admin__recherche--etroite" : ""}`}>
          <Icone nom="admin/recherche-18" width="18" height="18" />
          <span className="masque">{placeholder}</span>
          <input type="search" placeholder={placeholder} value={recherche} onChange={(evenement) => onRecherche(evenement.target.value)} />
        </label>
      )}
      {groupes && <Filtres groupes={groupes} valeurs={filtres} onAppliquer={onFiltres} />}
    </div>
  );
}

/** Vrai si l'élément passe les filtres : `lire(id, element)` renvoie la valeur comparée pour chaque groupe. */
export const passeFiltres = (filtres, element, lire) => Object.entries(filtres)
  .every(([id, choisies]) => !choisies?.length || choisies.some((choix) => lire(id, element, choix)));

/** Fenêtre modale : se ferme avec Échap, la croix ou un clic sur le voile. */
export function FenetreAdmin({ titre, texte, onFermer, children, actions, large = false }) {
  const fenetre = useRef(null);
  const id = useId();
  useEffect(() => {
    if (!fenetre.current.open) fenetre.current.showModal();
  }, []);

  return (
    <dialog
      ref={fenetre}
      className={`fenetre-admin${large ? " fenetre-admin--large" : ""}`}
      aria-labelledby={`${id}-titre`}
      onClose={onFermer}
      onClick={(evenement) => { if (evenement.target === fenetre.current) fenetre.current.close(); }}
    >
      <div className="fenetre-admin__boite">
        <div className="fenetre-admin__entete">
          <h2 id={`${id}-titre`}>{titre}</h2>
          <button type="button" aria-label="Fermer" onClick={() => fenetre.current.close()}>
            <Icone nom="admin/fermer-20" width="20" height="20" />
          </button>
        </div>
        {texte && <p className="fenetre-admin__texte">{texte}</p>}
        {children}
        {actions && <div className="fenetre-admin__actions">{actions(() => fenetre.current.close())}</div>}
      </div>
    </dialog>
  );
}

/** Télécharge un fichier CSV (séparateur « ; » et BOM, pour une ouverture correcte dans Excel). */
export function telechargerCsv(nom, entetes, lignes) {
  const cellule = (valeur) => `"${String(valeur).replaceAll('"', '""')}"`;
  const contenu = [entetes, ...lignes].map((ligne) => ligne.map(cellule).join(";")).join("\r\n");
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(new Blob(["\ufeff", contenu], { type: "text/csv;charset=utf-8" }));
  lien.download = nom;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(lien.href), 1000);
}

/**
 * Carte avec un tableau de données. Sur petit écran, chaque ligne devient une fiche
 * où chaque valeur est précédée du nom de sa colonne.
 * `colonnes` : [{ id, libelle, largeur, droite, principal, action, masqueMobile }] ; `masqueMobile` : colonne masquée sur petit écran ; `cellules(ligne)` : { [id]: contenu }.
 * `lien(ligne)` : { to, libelle } rend toute la ligne cliquable depuis la colonne principale.
 * `choix` : { actif, onChoisir, libelle(ligne) } fait de chaque ligne un bouton qui l'affiche à côté.
 * `action` : bouton affiché à droite du titre.
 * `compact` : peu de colonnes, le tableau ne passe en fiches que sur une carte très étroite ; « mini » : encore plus tard.
 */
export function TableauAdmin({ titre, sousTitre, action, colonnes, lignes, cle, cellules, lien, choix, compact = false, vide = "Aucun résultat.", children }) {
  const id = useId();
  return (
    <section className={`carte-admin donnees-admin${compact ? ` donnees-admin--${compact === "mini" ? "mini" : "compact"}` : ""}`} aria-labelledby={id}>
      <div className="carte-admin__entete">
        <h2 id={id}>{titre}</h2>
        {sousTitre && <p>{sousTitre}</p>}
        {action}
      </div>
      <table className="donnees-admin__tableau">
        <colgroup>
          {/* Largeur de la maquette + marges de cellule (8 px de chaque côté, 20 px en bordure de tableau). */}
          {colonnes.map((colonne, index) => (
            <col
              key={colonne.id}
              style={colonne.largeur ? { width: colonne.largeur + 16 + (index === 0 || index === colonnes.length - 1 ? 12 : 0) } : undefined}
            />
          ))}
        </colgroup>
        <thead>
          <tr>
            {colonnes.map(({ id: colonne, libelle, droite }) => (
              <th key={colonne} scope="col" className={droite ? "donnees-admin__droite" : undefined}>
                {libelle || <span className="masque">Actions</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne) => {
            const contenu = cellules(ligne);
            const destination = lien?.(ligne);
            return (
              <tr
                key={ligne[cle]}
                className={[(destination || choix) && "donnees-admin__ligne-lien", choix?.actif === ligne[cle] && "donnees-admin__ligne-choisie"].filter(Boolean).join(" ") || undefined}
              >
                {colonnes.map(({ id: colonne, libelle, droite, principal, action, masqueMobile }) => {
                  const classes = [droite && "donnees-admin__droite", principal && "donnees-admin__principal", action && "donnees-admin__action", masqueMobile && "donnees-admin__masque-mobile"]
                    .filter(Boolean).join(" ") || undefined;
                  let valeur = contenu[colonne];
                  if (principal && destination) {
                    valeur = <Link className="donnees-admin__lien" to={destination.to} aria-label={destination.libelle}>{valeur}</Link>;
                  } else if (principal && choix) {
                    valeur = (
                      <button
                        className="donnees-admin__lien"
                        type="button"
                        aria-label={choix.libelle(ligne)}
                        aria-pressed={choix.actif === ligne[cle]}
                        onClick={() => choix.onChoisir(ligne[cle])}
                      >
                        {valeur}
                      </button>
                    );
                  }
                  return principal
                    ? <th key={colonne} scope="row" className={classes}>{valeur}</th>
                    : <td key={colonne} className={classes} data-libelle={principal || action || !libelle ? undefined : libelle}>{valeur}</td>;
                })}
              </tr>
            );
          })}
          {!lignes.length && (
            <tr><td className="donnees-admin__vide" colSpan={colonnes.length}>{vide}</td></tr>
          )}
        </tbody>
      </table>
      {children}
    </section>
  );
}

/** Liste de libellés et de valeurs, alignées de part et d'autre de la carte. `fort` : ligne de total. */
export function InfosAdmin({ lignes }) {
  return (
    <dl className="infos-admin">
      {lignes.map(([libelle, valeur, fort]) => (
        <div key={libelle} className={fort ? `infos-admin__total infos-admin__total--${fort}` : undefined}>
          <dt>{libelle}</dt>
          <dd>{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Logo, photo ronde (`rond`) ou vignette produit (`vignette`), avec nom et détail : première colonne des tableaux. */
export function IdentiteAdmin({ image, initiales, rond = false, vignette = false, taille = 40, nom, detail }) {
  return (
    <span className="identite-admin">
      {image
        ? <img className={rond ? "identite-admin__photo" : vignette ? "identite-admin__vignette" : "identite-admin__logo"} src={`/assets/images/${image}.jpg`} alt="" width={taille} height={taille} loading="lazy" />
        : <span className="identite-admin__initiales" style={{ width: taille, height: taille }} aria-hidden="true">{initiales}</span>}
      <span className="identite-admin__texte">
        <strong>{nom}</strong>
        {detail && <span>{detail}</span>}
      </span>
    </span>
  );
}
