import { useAchats } from "../AchatsContext.jsx";
import { formaterPrix } from "../formaterPrix.js";

/** Détail du prix du panier : sous-total, réduction, livraison, total. */
export default function Montants({ libelleSousTotal = "Sous-total", libelleTotal, children }) {
  const { montants, codePromo, zone } = useAchats();

  return (
    <dl className="montants">
      <div>
        <dt>{libelleSousTotal}</dt>
        <dd>{formaterPrix(montants.sousTotal)}</dd>
      </div>
      {montants.reduction > 0 && (
        <div>
          <dt>Réduction · {codePromo}</dt>
          <dd className="montants__reduction">−{formaterPrix(montants.reduction)}</dd>
        </div>
      )}
      <div>
        <dt>Livraison · {zone.nom}</dt>
        <dd>{formaterPrix(montants.livraison)}</dd>
      </div>
      {children}
      <div className="montants__total">
        <dt>{libelleTotal}</dt>
        <dd>{formaterPrix(montants.total)}</dd>
      </div>
    </dl>
  );
}
