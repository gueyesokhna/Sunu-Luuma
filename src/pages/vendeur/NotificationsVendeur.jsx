import { useState } from "react";
import { Link } from "react-router";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import EtatVide from "../../components/EtatVide.jsx";
import Icone from "../../components/Icone.jsx";
import { jourMois } from "../../dates.js";
import { useNotificationsVendeur } from "../../useNotificationsVendeur.js";

const MINUTE = 60_000;

/** « il y a 12 min », « il y a 2 h », puis « 11 déc. » */
function quand(date, maintenant = Date.now()) {
  const minutes = Math.floor((maintenant - date) / MINUTE);
  if (minutes < 1) return "à l'instant";
  if (minutes < 60) return `il y a ${minutes} min`;
  if (minutes < 24 * 60 && new Date(date).getDate() === new Date(maintenant).getDate()) {
    return `il y a ${Math.floor(minutes / 60)} h`;
  }
  return jourMois(date);
}

function Groupe({ titre, notifications, action, onOuvrir }) {
  if (!notifications.length) return null;
  return (
    <section className="notifications__groupe" aria-label={titre}>
      <div className="notifications__titre">
        <h2>{titre}</h2>
        {action}
      </div>
      <ul className="cadre notifications__liste">
        {notifications.map(({ id, icone, titre: nom, texte, date, lien, lue }) => (
          <li key={id}>
            <Link className={`notification ${lue ? "" : "est-non-lue"}`} to={lien} onClick={() => onOuvrir(id)}>
              <span className="notification__pastille"><Icone nom={icone} width="20" height="20" /></span>
              <span className="notification__texte">
                <strong>{nom}</strong>
                <span>{texte}</span>
                <time dateTime={new Date(date).toISOString()}>{quand(date)}</time>
              </span>
              {!lue && <span className="notification__point"><span className="masque">Non lue</span></span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Activité de la boutique : commandes, livraisons, stock, versements, questions. */
export default function NotificationsVendeur() {
  const { notifications, nonLues, marquerLue, toutMarquerLu } = useNotificationsVendeur();
  const [filtre, setFiltre] = useState("toutes");

  const visibles = filtre === "toutes" ? notifications : notifications.filter(({ lue }) => !lue);
  const debutDuJour = new Date().setHours(0, 0, 0, 0);
  const groupes = [
    { titre: "Aujourd'hui", liste: visibles.filter(({ date }) => date >= debutDuJour) },
    { titre: "Plus tôt", liste: visibles.filter(({ date }) => date < debutDuJour) },
  ].filter(({ liste }) => liste.length);

  return (
    <>
      <EnteteRetour titre="Notifications" repli="/vendeur" panier={false} />
      <div className="notifications">
        <div className="puces" role="group" aria-label="Filtrer les notifications">
          <button className="puce" type="button" aria-pressed={filtre === "toutes"} onClick={() => setFiltre("toutes")}>
            Toutes
          </button>
          <button className="puce" type="button" aria-pressed={filtre === "non-lues"} onClick={() => setFiltre("non-lues")}>
            Non lues ({nonLues})
          </button>
        </div>

        {groupes.length ? groupes.map(({ titre, liste }, index) => (
          <Groupe
            key={titre}
            titre={titre}
            notifications={liste}
            onOuvrir={marquerLue}
            action={index === 0 && nonLues > 0 && (
              <button className="notifications__tout-lire" type="button" onClick={toutMarquerLu}>
                Tout marquer comme lu
              </button>
            )}
          />
        )) : (
          <EtatVide
            icone="cloche"
            titre="Vous êtes à jour"
            texte="Aucune notification non lue. Les nouvelles commandes et alertes de stock apparaîtront ici."
          >
            <button className="bouton bouton--secondaire" type="button" onClick={() => setFiltre("toutes")}>
              Voir toutes les notifications
            </button>
          </EtatVide>
        )}
      </div>
    </>
  );
}
