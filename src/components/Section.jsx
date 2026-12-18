import { useId } from "react";
import { Link } from "react-router";

/** Bloc de page avec titre et lien « Tout voir ». */
export default function Section({ titre, lien, libelleLien = "Tout voir", className = "", children }) {
  const id = useId();
  return (
    <section className={`section ${className}`} aria-labelledby={id}>
      <div className="section__titre">
        <h2 id={id}>{titre}</h2>
        <Link to={lien} aria-label={`${libelleLien} : ${titre}`}>{libelleLien}</Link>
      </div>
      {children}
    </section>
  );
}
