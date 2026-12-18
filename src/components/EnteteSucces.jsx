import Icone from "./Icone.jsx";

/** Bandeau vert de réussite : commande confirmée, avis envoyé. */
export default function EnteteSucces({ titre, texte, balise: Titre = "h1" }) {
  return (
    <div className="succes">
      <div className="succes__picto"><Icone nom="succes" /></div>
      <Titre>{titre}</Titre>
      <p>{texte}</p>
    </div>
  );
}
