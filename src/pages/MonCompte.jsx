import { Link } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import Bientot from "./Bientot.jsx";

/** Version provisoire, en attendant l'écran « Mon compte » de la maquette. */
export default function MonCompte() {
  const { compte, prenom, deconnecter } = useCompte();

  return (
    <Bientot titre={`Bonjour ${prenom}`} texte={`Vous êtes connecté(e) avec le ${compte.telephone}.`}>
      <Link className="bouton" to="/commandes">Mes commandes</Link>
      <button className="bouton bouton--secondaire" type="button" onClick={deconnecter}>Se déconnecter</button>
    </Bientot>
  );
}
