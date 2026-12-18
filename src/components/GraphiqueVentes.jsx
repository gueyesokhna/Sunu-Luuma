import { formaterPrix } from "../formaterPrix.js";

/** Ventes par jour. Le montant s'affiche au survol, au toucher ou au clavier. */
export default function GraphiqueVentes({ ventes }) {
  const meilleur = ventes.reduce((a, b) => (b.montant > a.montant ? b : a));

  return (
    <figure className="graphique cadre">
      <ul className="graphique__barres">
        {ventes.map(({ jour, montant }) => (
          <li key={jour}>
            <button
              type="button"
              className={jour === meilleur.jour ? "est-meilleur" : undefined}
              aria-label={`${jour} : ${formaterPrix(montant)}`}
              data-montant={formaterPrix(montant)}
            >
              <span className="graphique__piste">
                <span style={{ height: `${(montant / meilleur.montant) * 100}%` }} />
              </span>
              {jour[0].toUpperCase()}
            </button>
          </li>
        ))}
      </ul>
      <figcaption>Meilleur jour : {meilleur.jour} · {formaterPrix(meilleur.montant)}</figcaption>
    </figure>
  );
}
