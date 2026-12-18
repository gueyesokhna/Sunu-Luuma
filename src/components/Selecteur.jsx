/** Liste déroulante native, posée (invisible) sur l'habillage de la maquette. */
export default function Selecteur({ etiquette, valeur, options, onChange, className, children }) {
  return (
    <span className={`selecteur ${className}`}>
      {children}
      <select aria-label={etiquette} value={valeur} onChange={(evenement) => onChange(evenement.target.value)}>
        {options.map(({ id, nom }) => <option key={id} value={id}>{nom}</option>)}
      </select>
    </span>
  );
}
