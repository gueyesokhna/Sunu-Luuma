import { Link } from "react-router";
import Carrousel from "../components/Carrousel.jsx";
import CarteProduit, { GrilleProduits } from "../components/CarteProduit.jsx";
import Recherche from "../components/Recherche.jsx";
import Section from "../components/Section.jsx";
import { ANNONCES, BOUTIQUES, NOUVEAUTES, PRODUITS_A_LA_UNE, RAYONS } from "../data/catalogue.js";

export default function Accueil() {
  return (
    <>
      <h1 className="masque">Sunu Luuma, la marketplace des entrepreneurs sénégalais</h1>

      <div className="intro">
        <div className="intro__recherche"><Recherche /></div>
        <Carrousel annonces={ANNONCES} />
      </div>

      <Section titre="Rayons" lien="/categories">
        <ul className="rayons">
          {RAYONS.map(({ id, nom, image }) => (
            <li key={id}>
              <Link className="rayon" to={`/categories/${id}`}>
                <img src={image} alt="" width="72" height="72" />{nom}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section titre="Boutiques populaires" lien="/boutiques" className="section--boutiques">
        <ul className="boutiques defilement">
          {BOUTIQUES.map(({ id, nom, image }) => (
            <li key={id}>
              <Link className="boutique" to={`/boutiques/${id}`}>
                <img src={image} alt="" width="64" height="64" />{nom}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section titre="Nouveautés" lien="/produits" libelleLien="Voir tout" className="section--nouveautes">
        <ul className="produits produits--ligne defilement">
          {NOUVEAUTES.map((produit) => <li key={produit.id}><CarteProduit produit={produit} /></li>)}
        </ul>
      </Section>

      <Section titre="Produits à la une" lien="/produits" libelleLien="Voir tout" className="section--une">
        <GrilleProduits produits={PRODUITS_A_LA_UNE} />
      </Section>
    </>
  );
}
