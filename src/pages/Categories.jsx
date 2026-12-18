import { Link } from "react-router";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { RAYONS } from "../data/catalogue.js";

export default function Categories() {
  return (
    <>
      <EnteteRetour titre="Tous les rayons" />
      <div className="categories">
        <p className="categories__intro">Que recherchez-vous aujourd'hui ?</p>
        <ul className="categories__liste">
          {RAYONS.map(({ id, titre, description, photo }) => (
            <li key={id}>
              <Link className="categorie" to={`/categories/${id}`}>
                <img src={photo} alt="" width="76" height="76" />
                <div className="categorie__texte">
                  <h2>{titre}</h2>
                  <p>{description}</p>
                </div>
                <Icone nom="chevron-droit" />
              </Link>
            </li>
          ))}
        </ul>
        <Link className="categories__aide" to="/aide">
          <Encadre
            lignes={[{
              icone: "aide",
              titre: "Vous ne trouvez pas ce qu'il vous faut ?",
              texte: "Écrivez au support Sunu Luuma.",
            }]}
          />
        </Link>
      </div>
    </>
  );
}
