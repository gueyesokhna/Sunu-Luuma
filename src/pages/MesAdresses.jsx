import { useState } from "react";
import { useCompte } from "../CompteContext.jsx";
import Champ from "../components/Champ.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import FenetreFormulaire from "../components/FenetreFormulaire.jsx";
import Icone from "../components/Icone.jsx";
import { normaliserTelephone } from "../data/comptes.js";

const propre = (texte) => texte.trim().replace(/\s+/g, " ");

/** Adresses de livraison. La première de la liste est celle par défaut, proposée à chaque commande. */
export default function MesAdresses() {
  const { compte, modifier } = useCompte();
  const { adresses } = compte;
  const [fenetre, setFenetre] = useState(null); // { action: "modifier" | "supprimer", adresse } ; sans adresse : ajout
  const [message, setMessage] = useState("");

  const changer = (liste, confirmation) => {
    modifier({ adresses: liste });
    setMessage(confirmation);
  };
  const ouvrir = (action, adresse) => {
    setMessage("");
    setFenetre({ action, adresse });
  };

  const enregistrer = (champs) => {
    const telephone = normaliserTelephone(champs.telephone);
    if (!telephone) throw new Error("Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.");
    const { adresse } = fenetre;
    const nouvelle = { id: adresse?.id ?? Date.now(), nom: propre(champs.nom), lieu: propre(champs.lieu), telephone };
    if (adresse) changer(adresses.map((autre) => (autre.id === adresse.id ? nouvelle : autre)), "Votre adresse est à jour.");
    else changer([...adresses, nouvelle], "Votre adresse est ajoutée.");
  };

  return (
    <>
      <EnteteRetour titre="Mes adresses" repli="/compte" panier={false} />
      <div className="mes-adresses">
        <p className={message ? "message" : "masque"} role="status">{message}</p>

        {adresses.length > 0 ? (
          <ul className="mes-adresses__liste">
            {adresses.map((adresse, index) => (
              <li key={adresse.id} className={`cadre carte-adresse ${index === 0 ? "carte-adresse--defaut" : ""}`}>
                <div className="carte-adresse__haut">
                  <Icone nom="localisation-20" />
                  <h2>{adresse.nom}</h2>
                  {index === 0 && <span className="badge badge--nouvelle">Par défaut</span>}
                </div>
                <p>{adresse.lieu}</p>
                <p className="carte-adresse__telephone">{adresse.telephone}</p>
                <div className="carte-adresse__actions">
                  <button type="button" aria-label={`Modifier l'adresse ${adresse.nom}`} onClick={() => ouvrir("modifier", adresse)}>
                    <Icone nom="crayon-18" />Modifier
                  </button>
                  <button type="button" aria-label={`Supprimer l'adresse ${adresse.nom}`} onClick={() => ouvrir("supprimer", adresse)}>
                    <Icone nom="poubelle-18" />Supprimer
                  </button>
                  {index > 0 && (
                    <button
                      type="button" aria-label={`Définir par défaut l'adresse ${adresse.nom}`}
                      onClick={() => changer(
                        [adresse, ...adresses.filter(({ id }) => id !== adresse.id)],
                        `« ${adresse.nom} » est votre adresse par défaut.`,
                      )}
                    >
                      Définir par défaut
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="liste__vide"><p>Vous n'avez pas encore d'adresse. Ajoutez-en une pour commander plus vite.</p></div>
        )}

        <div className="barre-fixe">
          <button className="bouton bouton--grand" type="button" aria-haspopup="dialog" onClick={() => ouvrir("modifier")}>Ajouter une adresse</button>
        </div>
      </div>

      {fenetre?.action === "modifier" && (
        <FenetreFormulaire
          titre={fenetre.adresse ? "Modifier l'adresse" : "Ajouter une adresse"}
          onEnregistrer={enregistrer} onFermer={() => setFenetre(null)}
        >
          <Champ
            etiquette="Nom de l'adresse" name="nom" placeholder="Ex. Domicile, Bureau" maxLength="30" pattern=".*\S.*"
            defaultValue={fenetre.adresse?.nom}
          />
          <Champ
            etiquette="Adresse" name="lieu" autoComplete="street-address" pattern=".*\S.*"
            placeholder="Quartier, rue ou villa, ville" defaultValue={fenetre.adresse?.lieu}
          />
          <Champ
            etiquette="Téléphone pour la livraison" name="telephone" type="tel" autoComplete="tel"
            defaultValue={fenetre.adresse?.telephone ?? compte.telephone}
          />
        </FenetreFormulaire>
      )}
      {fenetre?.action === "supprimer" && (
        <FenetreFormulaire
          titre="Supprimer l'adresse" action="Supprimer"
          onEnregistrer={() => changer(adresses.filter(({ id }) => id !== fenetre.adresse.id), "L'adresse est supprimée.")}
          onFermer={() => setFenetre(null)}
        >
          <p className="fenetre-formulaire__note">
            « {fenetre.adresse.nom} » ne sera plus proposée. Vos commandes déjà passées ne changent pas.
          </p>
        </FenetreFormulaire>
      )}
    </>
  );
}
