/**
 * Represents a structured URL object, providing access to its components.
 */
export interface StructuredUrl {
  full: string;
  hostname: string;
  pathname: string;
  search: string;
  params: Record<string, string>;
}

/**
 * Structures a URL string into its component parts to make it more explicit for AI models.
 */
export function structureUrl(url: string | null): StructuredUrl | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const params: Record<string, string> = {};
    u.searchParams.forEach((value: string, key: string) => {
      params[key] = value;
    });

    return {
      full: url,
      hostname: u.hostname,
      pathname: u.pathname,
      search: u.search,
      params,
    };
  } catch {
    // If it's not a valid URL, we return null or a partial object?
    // Given the goal, returning null is safer for the UI to handle as "no URL".
    return null;
  }
}
