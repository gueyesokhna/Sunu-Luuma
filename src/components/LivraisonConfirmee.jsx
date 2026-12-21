import Icone from "./Icone.jsx";

/** Coche verte, titre, texte et récapitulatif `lignes` : { nom, valeur, valide }. */
export default function LivraisonConfirmee({ titre, texte, lignes, children }) {
  return (
    <div className="remise remise--livree">
      <div className="remise__picto"><Icone nom="succes-44" /></div>
      <h1>{titre}</h1>
      <p className="remise__texte">{texte}</p>
      <dl className="montants remise__recap">
        {lignes.map(({ nom, valeur, valide }) => (
          <div key={nom}>
            <dt>{nom}</dt>
            <dd className={valide ? "est-valide" : undefined}>{valeur}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
