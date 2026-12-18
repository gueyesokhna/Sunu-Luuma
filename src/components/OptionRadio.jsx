/** Carte à choix unique : zone de livraison ou moyen de paiement. */
export default function OptionRadio({ groupe, choisie, onChoisir, visuel, titre, texte, fin }) {
  return (
    <label className="option">
      <span className="option__logo">{visuel}</span>
      <span className="option__texte">
        <span className="option__titre">{titre}</span>
        <span>{texte}</span>
      </span>
      {fin && <span className="option__fin">{fin}</span>}
      <input type="radio" name={groupe} checked={choisie} onChange={onChoisir} />
    </label>
  );
}
