import { Link, NavLink } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import Icone from "./Icone.jsx";

const LIENS = [
  { nom: "Accueil", icone: "accueil", lien: "/" },
  { nom: "Catégories", icone: "etiquette", lien: "/categories" },
  { nom: "Boutiques", icone: "boutiques", lien: "/boutiques" },
  { nom: "Mes commandes", icone: "colis", lien: "/commandes" },
  { nom: "Mon compte", icone: "compte", lien: "/compte" },
  { nom: "Aide et support", icone: "aide", lien: "/aide" },
];

/** Tiroir de navigation mobile et tablette, ouvert avec ref.current.showModal(). */
export default function MenuTiroir({ ref }) {
  const { compte, prenom, deconnecter } = useCompte();

  // Se ferme au clic sur un lien ou sur le voile (le voile cible le dialog lui-même).
  const surClic = (evenement) => {
    const dialog = evenement.currentTarget;
    const surVoile =
      evenement.target === dialog && evenement.clientX > dialog.getBoundingClientRect().right;
    if (surVoile || evenement.target.closest("a")) dialog.close();
  };

  return (
    <dialog className="tiroir" ref={ref} aria-label="Menu" onClick={surClic}>
      <div className="tiroir__entete">
        <Icone nom="logo" alt="Sunu Luuma" />
        <button className="bouton-icone" type="button" aria-label="Fermer le menu" onClick={() => ref.current.close()}>
          <Icone nom="fermer" />
        </button>
      </div>
      <div className="tiroir__accueil">
        {compte ? (
          <>
            <h2>Bonjour {prenom}</h2>
            <p>Connecté(e) avec le {compte.telephone}.</p>
            <button className="bouton bouton--secondaire bouton--grand" type="button" onClick={deconnecter}>Se déconnecter</button>
          </>
        ) : (
          <>
            <h2>Bienvenue sur Sunu Luuma</h2>
            <p>Connectez-vous pour suivre vos commandes.</p>
            <Link className="bouton bouton--grand" to="/connexion">Se connecter</Link>
          </>
        )}
      </div>
      <nav className="tiroir__liens" aria-label="Menu">
        {LIENS.map(({ nom, icone, lien }) => (
          <NavLink key={lien} to={lien} end>
            <span><Icone nom={icone} /></span>
            {nom}
            <Icone nom="chevron-droit" />
          </NavLink>
        ))}
      </nav>
      <div className="tiroir__vendeur">
        <h2>Vous avez des produits à vendre ?</h2>
        <p>Ouvrez votre vitrine gratuitement.</p>
        <Link className="bouton bouton--secondaire" to="/devenir-vendeur">Devenir vendeur</Link>
      </div>
    </dialog>
  );
}
