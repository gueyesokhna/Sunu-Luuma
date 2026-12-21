import Icone from "./Icone.jsx";

/** Pages d'accès à l'administration : panneau de marque à gauche, formulaire à droite. */
export default function CadreAdmin({ children }) {
  return (
    <div className="acces-admin">
      <section className="acces-admin__marque" aria-label="Sunu Luuma · Espace administration">
        <Icone nom="admin/logo-grand" className="acces-admin__logo" width="120" height="56" />
        <div className="acces-admin__message">
          <p className="acces-admin__surtitre">Espace administration</p>
          <p className="acces-admin__accroche">Gérez la place de marché en toute sérénité</p>
          <p>Validez les vendeuses, modérez les produits et les questions, suivez les commandes et les versements, au même endroit.</p>
        </div>
        <img className="acces-admin__photo" src="/assets/images/admin-connexion.jpg" alt="" />
        <p className="acces-admin__mention">© 2026 Sunu Luuma · Accès réservé à l'équipe</p>
      </section>
      <main className="acces-admin__panneau">
        <div className="acces-admin__formulaire">
          <Icone nom="admin/logo-grand" className="acces-admin__logo acces-admin__logo--seul" width="103" height="48" />
          {children}
          <p className="acces-admin__securite">
            <Icone nom="admin/cadenas-16" width="16" height="16" />
            Connexion chiffrée · accès réservé à l'équipe Sunu Luuma
          </p>
        </div>
      </main>
    </div>
  );
}
