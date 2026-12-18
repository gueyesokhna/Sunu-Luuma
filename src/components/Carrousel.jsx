import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const DELAI = 5000;

/** Une annonce à la fois sur mobile et tablette ; les trois côte à côte sur ordinateur (CSS). */
export default function Carrousel({ annonces }) {
  const piste = useRef(null);
  const [actuel, setActuel] = useState(0);
  const [enPause, setEnPause] = useState(false);

  const allerA = (index) => {
    const { clientWidth } = piste.current;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    piste.current.scrollTo({ left: index * clientWidth, behavior: reduit ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (enPause || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const minuterie = setTimeout(() => allerA((actuel + 1) % annonces.length), DELAI);
    return () => clearTimeout(minuterie);
  }, [actuel, enPause, annonces.length]);

  const surDefilement = () => {
    const { scrollLeft, clientWidth } = piste.current;
    setActuel(Math.round(scrollLeft / clientWidth));
  };

  return (
    <div
      className="carrousel"
      role="group"
      aria-label="Annonces"
      onPointerEnter={() => setEnPause(true)}
      onPointerLeave={() => setEnPause(false)}
      onFocus={() => setEnPause(true)}
      onBlur={() => setEnPause(false)}
    >
      <div className="carrousel__piste" ref={piste} onScroll={surDefilement}>
        {annonces.map(({ surtitre, titre, texte, image, action }) => (
          <article className="diapo" key={titre}>
            <div className="diapo__texte">
              <p className="diapo__surtitre">{surtitre}</p>
              <h2 className="diapo__titre">{titre}</h2>
              <p>{texte}</p>
              {action && <Link className="bouton bouton--secondaire" to={action.lien}>{action.libelle}</Link>}
            </div>
            <img className="diapo__visuel" src={image} alt="" />
          </article>
        ))}
      </div>
      <div className="carrousel__points">
        {annonces.map(({ titre }, index) => (
          <button
            key={titre}
            type="button"
            aria-label={`Annonce ${index + 1}`}
            aria-current={index === actuel}
            onClick={() => allerA(index)}
          />
        ))}
      </div>
    </div>
  );
}
