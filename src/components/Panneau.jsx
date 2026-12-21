import Icone from "./Icone.jsx";

/**
 * Fenêtre par-dessus la page, ouverte avec ref.current.showModal().
 * Se ferme avec la croix, la touche Échap ou un clic à côté.
 */
export default function Panneau({ ref, titre, className = "", children, ...props }) {
  const fermer = () => ref.current.close();

  return (
    <dialog
      className={`panneau ${className}`}
      ref={ref}
      aria-label={titre}
      {...props}
      onClick={(evenement) => evenement.target === evenement.currentTarget && fermer()}
    >
      <div className="panneau__contenu">
        <div className="panneau__entete">
          <h2>{titre}</h2>
          <button className="bouton-icone" type="button" aria-label="Fermer" onClick={fermer}>
            <Icone nom="fermer" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
