import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import ApercuBoutique from "../../components/ApercuBoutique.jsx";
import Champ from "../../components/Champ.jsx";
import ChampFichier from "../../components/ChampFichier.jsx";
import ChoixCategories from "../../components/ChoixCategories.jsx";
import ChoixPhoto, { IMAGES } from "../../components/ChoixPhoto.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Panneau from "../../components/Panneau.jsx";
import Progression from "../../components/Progression.jsx";
import { adresseLibre, CATEGORIES_PAR_ACTIVITE, creerAdresse, DESCRIPTION_MAX } from "../../data/vendeur.js";
import { reduireImage } from "../../reduireImage.js";
import { useVendeur } from "../../VendeurContext.jsx";

/** Étape 2 sur 2 : création de la vitrine, avec aperçu en direct. */
export default function CreationBoutique() {
  const naviguer = useNavigate();
  const { vendeur, modifier } = useVendeur();
  const apercu = useRef(null);
  const [erreurs, setErreurs] = useState({});
  const [boutique, setBoutique] = useState({
    nom: "",
    logo: null,
    banniere: null,
    description: "",
    categories: CATEGORIES_PAR_ACTIVITE[vendeur.activite] ?? [],
  });

  if (vendeur.boutique) return <Navigate to="/vendeur" replace />;

  const changer = (changements) => {
    setBoutique((b) => ({ ...b, ...changements }));
    setErreurs({});
  };
  const adresse = creerAdresse(boutique.nom);
  const libre = adresse && adresseLibre(adresse);
  const erreurNom = adresse && !libre
    ? `sunuluuma.sn/${adresse} est déjà pris. Essayez un autre nom.`
    : erreurs.nom;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    if (!adresse) return setErreurs({ nom: "Entrez le nom de votre boutique." });
    if (!libre) return; // déjà signalé sous le champ
    if (!boutique.categories.length) return setErreurs({ categories: "Choisissez au moins une catégorie." });
    modifier({
      boutique: { ...boutique, nom: boutique.nom.trim(), description: boutique.description.trim(), adresse },
    });
    naviguer("/vendeur", { replace: true });
  };

  return (
    <>
      <EnteteRetour titre="Ma boutique" balise="p" repli="/vendeur/creation/profil" panier={false} />
      <div className="assistant">
        <form className="assistant__formulaire" onSubmit={envoyer}>
          <Progression nom="Création de la boutique" etape={2} />
          <h1>Créez votre vitrine</h1>

          <ChoixPhoto logo photo={boutique.logo} onPhoto={(logo) => changer({ logo })} />

          <Champ
            etiquette="Nom de la boutique" name="nom" placeholder="Ex. Ma boutique" maxLength="40"
            value={boutique.nom} onChange={(e) => changer({ nom: e.target.value })}
            aide={libre ? `sunuluuma.sn/${adresse} est disponible` : undefined} erreur={erreurNom}
          />

          <ChoixCategories
            categories={boutique.categories} erreur={erreurs.categories}
            onChange={(categories) => changer({ categories })}
          />

          <Champ
            etiquette="Description" name="description" placeholder="Décrivez en quelques mots" required={false}
            maxLength={DESCRIPTION_MAX} value={boutique.description}
            onChange={(e) => changer({ description: e.target.value })}
            aide={`${boutique.description.length} / ${DESCRIPTION_MAX} caractères`}
          />

          <ChampFichier
            titre="Ajouter une bannière"
            texte="Format paysage conseillé · 1200 × 400 px"
            types={IMAGES}
            choisi={boutique.banniere ? "Bannière ajoutée" : ""}
            onFichier={async (fichier) => changer({ banniere: await reduireImage(fichier, 1200, 400) })}
          />

          <div className="barre-fixe barre-fixe--duo">
            <button
              className="bouton bouton--secondaire bouton--grand assistant__apercevoir"
              type="button"
              onClick={() => apercu.current.showModal()}
            >
              Aperçu
            </button>
            <button className="bouton bouton--grand" type="submit">Créer ma boutique</button>
          </div>
        </form>
        <aside className="assistant__aide assistant__aide--apercu">
          <h2>Aperçu en direct</h2>
          <ApercuBoutique boutique={boutique} />
        </aside>
      </div>
      <Panneau ref={apercu} titre="Aperçu de la vitrine"><ApercuBoutique boutique={boutique} /></Panneau>
    </>
  );
}
