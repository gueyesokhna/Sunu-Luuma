import Icone from "./Icone.jsx";

/** Message centré avec pictogramme : panier vide, recherche sans résultat, page introuvable. */
export default function EtatVide({ icone, titre, texte, className = "", balise: Titre = "h2", children }) {
  return (
    <div className={`etat-vide ${className}`}>
      <div className="etat-vide__picto"><Icone nom={icone} /></div>
      <Titre className="etat-vide__titre">{titre}</Titre>
      <p className="etat-vide__texte">{texte}</p>
      {children}
    </div>
  );
}
