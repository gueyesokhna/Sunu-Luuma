/** Avancement de la création de boutique : « Étape 1 sur 2 ». */
export default function Progression({ nom, etape, total = 2 }) {
  return (
    <div className="progression">
      <p><strong>{nom}</strong><span>Étape {etape} sur {total}</span></p>
      <div aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index < etape ? "est-faite" : undefined} />
        ))}
      </div>
    </div>
  );
}
