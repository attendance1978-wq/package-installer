import fetch from 'node-fetch';

const REGISTRY = 'https://registry.npmjs.org';
const SEARCH_API = 'https://registry.npmjs.org/-/v1/search';

/**
 * Search npm registry for packages
 */
export async function searchNpm(query, limit = 10) {
  const url = `${SEARCH_API}?text=${encodeURIComponent(query)}&size=${limit}`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(`Registry responded with ${res.status}`);

  const data = await res.json();
  return data.objects.map((obj) => ({
    name: obj.package.name,
    version: obj.package.version,
    description: obj.package.description,
    homepage: obj.package.links?.homepage,
    repository: obj.package.links?.repository,
    downloads: obj.downloads?.monthly,
    score: obj.score?.final,
  }));
}

/**
 * Fetch metadata for a specific package
 */
export async function fetchPackageInfo(name) {
  try {
    const res = await fetch(`${REGISTRY}/${encodeURIComponent(name)}/latest`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      name: data.name,
      version: data.version,
      description: data.description,
      homepage: data.homepage,
      repository:
        typeof data.repository === 'string'
          ? data.repository
          : data.repository?.url,
      license: data.license,
      author:
        typeof data.author === 'string' ? data.author : data.author?.name,
    };
  } catch {
    return null;
  }
}
