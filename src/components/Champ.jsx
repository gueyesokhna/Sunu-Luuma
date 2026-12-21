import { useId, useState } from "react";
import Icone from "./Icone.jsx";

/** Champ de formulaire : étiquette, saisie (ou liste si `options`), aide ou erreur. */
export default function Champ({ etiquette, aide, erreur, options, placeholder, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const note = erreur || aide;
  const communs = {
    id,
    required: true,
    "aria-invalid": Boolean(erreur),
    "aria-describedby": note ? `${id}-note` : undefined,
    ...props,
  };

  let saisie = <input placeholder={placeholder} {...communs} />;
  if (options) {
    saisie = (
      <select {...communs}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    );
  } else if (props.type === "password") {
    // L'œil affiche le mot de passe en clair pour vérifier la saisie.
    saisie = (
      <div className="champ__saisie">
        <input placeholder={placeholder} {...communs} type={visible ? "text" : "password"} />
        <button
          className="champ__oeil"
          type="button"
          aria-controls={id}
          aria-pressed={visible}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          onClick={() => setVisible(!visible)}
        >
          <Icone nom={visible ? "mot-de-passe-cacher" : "mot-de-passe-voir"} width="20" height="20" />
        </button>
      </div>
    );
  }

  return (
    <div className="champ">
      <label htmlFor={id}>{etiquette}</label>
      {saisie}
      {note && <p className={erreur ? "erreur" : "champ__aide"} id={`${id}-note`}>{note}</p>}
    </div>
  );
}
