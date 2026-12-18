import Icone from "./Icone.jsx";

/** Encadré sable : une ou plusieurs lignes { icone, titre, texte }. */
export default function Encadre({ lignes }) {
  return (
    <ul className="encadre">
      {lignes.map(({ icone, titre, texte }) => (
        <li key={titre}>
          <Icone nom={icone} />
          <div>
            <p className="encadre__titre">{titre}</p>
            <p className="encadre__texte">{texte}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
