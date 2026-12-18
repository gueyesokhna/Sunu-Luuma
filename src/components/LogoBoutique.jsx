/** Logo rond d'une boutique, ou ses initiales si elle n'en a pas. */
export default function LogoBoutique({ boutique: { nom, logo } }) {
  if (logo) return <img className="logo-boutique" src={logo} alt="" />;
  const initiales = nom.trim().split(/\s+/).slice(0, 2).map((mot) => mot.charAt(0)).join("").toUpperCase();
  return <span className="logo-boutique" aria-hidden="true">{initiales || "?"}</span>;
}
