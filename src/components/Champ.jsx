import { useId } from "react";

/** Champ de formulaire : étiquette, saisie (ou liste si `options`), aide ou erreur. */
export default function Champ({ etiquette, aide, erreur, options, placeholder, ...props }) {
  const id = useId();
  const note = erreur || aide;
  const communs = {
    id,
    required: true,
    "aria-invalid": Boolean(erreur),
    "aria-describedby": note ? `${id}-note` : undefined,
    ...props,
  };

  return (
    <div className="champ">
      <label htmlFor={id}>{etiquette}</label>
      {options ? (
        <select {...communs}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <input placeholder={placeholder} {...communs} />
      )}
      {note && <p className={erreur ? "erreur" : "champ__aide"} id={`${id}-note`}>{note}</p>}
    </div>
  );
}
