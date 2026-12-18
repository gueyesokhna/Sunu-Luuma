export default function Badge({ livree }) {
  return <span className={`badge ${livree ? "badge--livree" : ""}`}>{livree ? "Livrée" : "En cours"}</span>;
}
