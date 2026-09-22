/**
 * Sur une *project page* (username.github.io/<repo>/) le site n'est pas servi à
 * la racine du domaine : Next doit préfixer ses liens et ses ressources.
 * Le workflow GitHub Actions renseigne PAGES_BASE_PATH automatiquement — vide
 * pour un domaine propre ou une *user page*, « /<repo> » sinon.
 */
const raw = process.env.PAGES_BASE_PATH ?? '';
const basePath = raw === '/' ? '' : raw.replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statique : GitHub Pages ne sert que des fichiers.
  output: 'export',
  // L'optimiseur d'images de Next exige un serveur.
  images: { unoptimized: true },
  // URLs en dossier (/contact/) — c'est ce que sert GitHub Pages.
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  // Exposé au client : next/image n'applique pas le basePath aux images
  // `unoptimized`, le composant Img le fait à sa place.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
