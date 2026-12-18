import { useActivite } from "../ActiviteContext.jsx";

/** Rappelle que les commandes et les montants affichés sont des exemples. */
export default function NoteExemple({ children }) {
  const { modifiee, recommencer } = useActivite();

  return (
    <p className="note-exemple">
      {children}{" "}
      {modifiee && <button type="button" onClick={recommencer}>Recommencer l'exemple</button>}
    </p>
  );
}
