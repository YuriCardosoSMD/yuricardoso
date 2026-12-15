/**
 * Remove parâmetros de preferência (ex.: ?lang, ?modo) da query e do hash.
 * Enquanto ficam na URL eles vencem o que foi salvo, e os botões deixam de funcionar.
 * Retorna true se havia algum.
 */
export function stripUrlParams(names: string[]): boolean {
  const url = new URL(window.location.href);
  const matches = (key: string) => names.includes(key.toLowerCase());

  const strip = (query: string): string | null => {
    const params = new URLSearchParams(query);
    const found = [...params.keys()].filter(matches);
    if (found.length === 0) return null;
    found.forEach((key) => params.delete(key));
    return params.toString();
  };

  const search = strip(url.search);
  if (search !== null) url.search = search;

  const [hashPath, hashQuery] = url.hash.split('?');
  const hash = hashQuery === undefined ? null : strip(hashQuery);
  if (hash !== null) url.hash = hash ? `${hashPath}?${hash}` : hashPath;

  if (search === null && hash === null) return false;
  window.history.replaceState(window.history.state, '', url);
  return true;
}
