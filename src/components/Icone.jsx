/** Icône décorative exportée de Figma (public/assets/icons). */
export default function Icone({ nom, ...props }) {
  return <img src={`/assets/icons/${nom}.svg`} alt="" {...props} />;
}
