import { Link } from "react-router";

/** Page provisoire des écrans pas encore intégrés. */
export default function Bientot({
  titre = "Cet écran arrive bientôt",
  texte = "Nous y travaillons. En attendant, continuez vos achats depuis l'accueil.",
  children = <Link className="bouton" to="/">Retour à l'accueil</Link>,
}) {
  return (
    <div className="bientot">
      <h1>{titre}</h1>
      <p>{texte}</p>
      {children}
    </div>
  );
}
