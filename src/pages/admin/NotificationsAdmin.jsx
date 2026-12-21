import { useState } from "react";
import { Link } from "react-router";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import { BarreOutilsAdmin, TitreAdmin, ToastAdmin, useToast } from "../../components/OutilsAdmin.jsx";
import { NOTIFICATIONS_PAGE } from "../../data/admin.js";

/** Une ligne de notification : un clic l'ouvre et la marque comme lue. */
function Notification({ notification, lue, onLire }) {
  return (
    <li>
      <Link className="notification-admin" to={notification.chemin} onClick={onLire}>
        <span className={`notification-admin__pastille notification-admin__pastille--${notification.ton}`}>
          <Icone nom={`admin/${notification.icone}`} width="20" height="20" />
        </span>
        <span className="notification-admin__texte">
          <strong>{notification.titre}</strong>
          <span>{notification.detail}</span>
        </span>
        <span className="notification-admin__quand">{notification.quand}</span>
        <span className={`notification-admin__point${lue ? "" : " notification-admin__point--non-lue"}`}>
          {!lue && <span className="masque">Non lue</span>}
        </span>
      </Link>
    </li>
  );
}

/** Regroupe les notifications par période, dans l'ordre d'arrivée. */
const regrouper = (notifications) => notifications.reduce((groupes, notification) => {
  const groupe = groupes.find(({ titre }) => titre === notification.groupe);
  if (groupe) groupe.elements.push(notification);
  else groupes.push({ titre: notification.groupe, elements: [notification] });
  return groupes;
}, []);

export default function NotificationsAdmin() {
  const { moderation, decider, nonLues } = useAdmin();
  const [onglet, setOnglet] = useState("toutes");
  const [toast, afficherToast, fermerToast] = useToast();

  const estLue = ({ id, nonLue }) => !nonLue || Boolean(moderation.notifications[id]);
  const affichees = onglet === "toutes" ? NOTIFICATIONS_PAGE : NOTIFICATIONS_PAGE.filter((notification) => !estLue(notification));

  const toutLire = () => {
    decider("notifications", Object.fromEntries(NOTIFICATIONS_PAGE.map(({ id }) => [id, true])));
    afficherToast({ titre: "Notifications marquées comme lues", texte: "Les pastilles de nouveauté ont disparu partout." });
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Notifications" texte="Tout ce qui demande votre attention sur Sunu Luuma">
        <button className="bouton bouton--secondaire bouton--admin" type="button" disabled={nonLues === 0} onClick={toutLire}>Tout marquer comme lu</button>
      </TitreAdmin>

      <BarreOutilsAdmin
        libelleOnglets="Affichage des notifications"
        onglets={[
          { id: "toutes", libelle: `Toutes (${NOTIFICATIONS_PAGE.length})` },
          { id: "non-lues", libelle: `Non lues (${nonLues})` },
        ]}
        actif={onglet}
        onOnglet={setOnglet}
      />

      {affichees.length ? (
        <div className="notifications-page-admin">
          {(onglet === "toutes" ? regrouper(affichees) : [{ titre: "Non lues", elements: affichees }]).map((groupe, rang) => (
            <section className="carte-admin notifications-page-admin__groupe" key={groupe.titre} aria-labelledby={`groupe-notifications-${rang}`}>
              <div className="carte-admin__entete"><h2 id={`groupe-notifications-${rang}`}>{groupe.titre === "Aujourd'hui" ? "Aujourd’hui" : groupe.titre}</h2></div>
              <ul>
                {groupe.elements.map((notification) => (
                  <Notification
                    key={notification.id}
                    notification={notification}
                    lue={estLue(notification)}
                    onLire={() => decider("notifications", { [notification.id]: true })}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <section className="carte-admin notifications-page-admin__vide">
          <span><Icone nom="admin/succes-18" width="22" height="22" /></span>
          <h2>Vous êtes à jour</h2>
          <p>Toutes les notifications ont été lues.</p>
        </section>
      )}

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
