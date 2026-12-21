import qrcode from "qrcode-generator";

const MARGE = 2; // en carrés, autour du code

/** Code QR dessiné en SVG, net à toutes les tailles. */
export default function CodeQr({ texte, titre }) {
  const qr = qrcode(0, "M"); // 0 : la plus petite grille possible
  qr.addData(texte);
  qr.make();
  const nombre = qr.getModuleCount();
  const cote = nombre + 2 * MARGE;

  let trace = "";
  for (let y = 0; y < nombre; y++) {
    for (let x = 0; x < nombre; x++) {
      if (qr.isDark(y, x)) trace += `M${x + MARGE} ${y + MARGE}h1v1h-1z`;
    }
  }

  return (
    <svg className="code-qr" viewBox={`0 0 ${cote} ${cote}`} role="img" aria-label={titre} shapeRendering="crispEdges">
      <path fill="currentColor" d={trace} />
    </svg>
  );
}
