// Prefix public asset paths with the configured Vite base
// so they keep working both on localhost and on GitHub Pages.
const base = import.meta.env.BASE_URL;

export const asset = (path) => `${base}${String(path).replace(/^\/+/, "")}`;
