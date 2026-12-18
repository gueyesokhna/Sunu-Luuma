import { Link } from "react-router";

/** Choix Acheteur / Vendeur. `actif` : type affiché ; `autre` : page de l'autre type. */
export default function TypeDeCompte({ actif = "Acheteur", autre }) {
  return (
    <div className="type-compte">
      {["Acheteur", "Vendeur"].map((type) =>
        type === actif
          ? <span key={type} aria-current="true">{type}</span>
          : <Link key={type} to={autre}>{type}</Link>)}
    </div>
  );
}
