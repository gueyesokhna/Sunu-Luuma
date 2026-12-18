import { Navigate, Outlet, useLocation } from "react-router";

/** Pages réservées aux personnes connectées : sinon, connexion puis retour à la page demandée. */
export default function Protege({ autorise, connexion }) {
  const { pathname, search } = useLocation();

  return autorise ? <Outlet /> : <Navigate to={connexion} replace state={{ de: pathname + search }} />;
}
