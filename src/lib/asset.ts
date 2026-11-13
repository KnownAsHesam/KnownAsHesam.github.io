/* Asset path helper — the site serves from the repo root, so a
   plain passthrough keeps all /public references working. */
export function asset(path: string): string {
  return path;
}
