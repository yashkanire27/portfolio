/**
 * Resolves a public asset path relative to Vite's configured `BASE_URL`
 * so assets load cleanly at both root domains (Vercel/Netlify) and subpaths (GitHub Pages).
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
