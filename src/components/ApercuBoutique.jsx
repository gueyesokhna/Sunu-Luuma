import Icone from "./Icone.jsx";
import LogoBoutique from "./LogoBoutique.jsx";

/** Ce que verront les clientes : bannière, logo, nom, catégories et description. */
export default function ApercuBoutique({ boutique }) {
  const { nom, banniere, categories, description } = boutique;

  return (
    <div className="apercu cadre">
      {banniere ? <img className="apercu__banniere" src={banniere} alt="" /> : <div className="apercu__banniere" />}
      <div className="apercu__texte">
        <LogoBoutique boutique={boutique} />
        <p className="apercu__nom">{nom || "Nom de votre boutique"}</p>
        <p>{description || "Votre description apparaîtra ici."}</p>
        {categories.length > 0 && (
          <ul className="apercu__categories">{categories.map((c) => <li key={c}>{c}</li>)}</ul>
        )}
      </div>
      <p className="apercu__vide"><Icone nom="image" />Vos produits s'afficheront ici.</p>
    </div>
  );
}
