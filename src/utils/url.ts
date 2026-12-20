/**
 * Prefixes an internal path with the configured base path,
 * so links keep working when the site is served from a GitHub Pages subpath.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.replace(/^\/+/, '');
  return `${base}/${normalizedPath}`;
}

/** Builds an absolute URL when the site origin is known, otherwise a base-relative path. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const relative = withBase(path);
  return site ? new URL(relative, site).toString() : relative;
}
