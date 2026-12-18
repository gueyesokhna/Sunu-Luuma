/** Recadre et allège une photo choisie par l'utilisateur. Renvoie une image JPEG en texte (data:). */
export async function reduireImage(fichier, largeur, hauteur) {
  let photo;
  try {
    photo = await createImageBitmap(fichier);
  } catch {
    throw new Error("Cette image ne peut pas être lue. Choisissez une photo JPG ou PNG.");
  }

  const echelle = Math.max(largeur / photo.width, hauteur / photo.height);
  const [l, h] = [photo.width * echelle, photo.height * echelle];
  const toile = Object.assign(document.createElement("canvas"), { width: largeur, height: hauteur });
  const dessin = toile.getContext("2d");
  dessin.fillStyle = "#fff"; // fond des images transparentes
  dessin.fillRect(0, 0, largeur, hauteur);
  dessin.drawImage(photo, (largeur - l) / 2, (hauteur - h) / 2, l, h);
  return toile.toDataURL("image/jpeg", 0.85);
}
