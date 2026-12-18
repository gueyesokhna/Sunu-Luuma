import { useState } from "react";
import { Link } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import EnteteSucces from "./EnteteSucces.jsx";
import Icone from "./Icone.jsx";
import Panneau from "./Panneau.jsx";

const NOTES = ["Décevant", "Moyen", "Bien", "Très bien", "Excellent"];

/** Popup « Donner mon avis », puis remerciement une fois l'avis envoyé. */
export default function AvisDialogue({ ref, commande }) {
  const { prenom, donnerAvis } = useCompte();
  const [note, setNote] = useState(0);
  const [erreur, setErreur] = useState(false);
  const { numero, articles, avis } = commande;
  const fermer = () => ref.current.close();

  if (avis) {
    return (
      <Panneau ref={ref} titre="Avis envoyé" className="avis avis--envoye">
        <EnteteSucces
          balise="h3"
          titre={`Merci ${prenom}, votre avis est envoyé\u00a0!`}
          texte="Il sera publié après relecture par Sunu Luuma, sous 24 h. Merci d’aider les autres acheteurs."
        />
        <div className="pile">
          <Link className="bouton bouton--grand" to="/commandes">Retour à mes commandes</Link>
          <Link className="bouton bouton--texte bouton--grand" to="/">Continuer mes achats</Link>
        </div>
      </Panneau>
    );
  }

  const envoyer = (evenement) => {
    evenement.preventDefault();
    if (!note) return setErreur(true);
    const commentaire = new FormData(evenement.currentTarget).get("commentaire").trim();
    donnerAvis(numero, { note, commentaire, date: new Date().toISOString() });
  };

  return (
    <Panneau ref={ref} titre="Donner mon avis" className="avis">
      <form className="avis__formulaire" onSubmit={envoyer}>
        <h3 className="avis__titre">Comment s’est passée votre commande&nbsp;?</h3>
        <p className="avis__intro">
          Votre avis aide les autres acheteurs. Il est relu par Sunu Luuma avant d’être publié.
        </p>

        <div className="cadre avis__commande">
          <p>Commande {numero}</p>
          <div className="miniatures">
            {articles.map(({ id, nom, image }) => <img key={id} src={image} alt={nom} width="52" height="52" />)}
          </div>
        </div>

        <fieldset className="avis__note" aria-describedby="libelle-note">
          <legend>Votre note</legend>
          <div className="avis__etoiles">
            {NOTES.map((nom, index) => (
              <label key={nom}>
                <input
                  className="masque"
                  type="radio"
                  name="note"
                  aria-label={`${index + 1} sur 5, ${nom}`}
                  checked={note === index + 1}
                  onChange={() => {
                    setNote(index + 1);
                    setErreur(false);
                  }}
                />
                <Icone nom={index < note ? "note-pleine" : "note-vide"} />
              </label>
            ))}
          </div>
          <p className={erreur ? "erreur" : "avis__libelle"} id="libelle-note" role="status">
            {note
              ? `${NOTES[note - 1]} · ${note}/5`
              : erreur ? "Choisissez une note avant d'envoyer votre avis." : "Touchez une étoile pour noter"}
          </p>
        </fieldset>

        <label className="avis__etiquette" htmlFor="commentaire">Votre commentaire (facultatif)</label>
        <textarea
          id="commentaire"
          name="commentaire"
          maxLength="500"
          placeholder="Racontez votre expérience avec ces produits"
        />
        <p className="avis__mention">
          Les avis sont relus avant publication. N’indiquez pas de numéro de téléphone.
        </p>

        <div className="pile">
          <button className="bouton bouton--grand" type="submit">Envoyer mon avis</button>
          <button className="bouton bouton--texte bouton--grand" type="button" onClick={fermer}>Plus tard</button>
        </div>
      </form>
    </Panneau>
  );
}
