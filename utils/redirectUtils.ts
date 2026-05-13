import redirectConfig from "../data/redirect.json";

/**
 * Check if a URL needs to be redirected based on the redirect configuration
 * @param pathname - The pathname to check for redirects
 * @param fullUrl - The full URL (optional, for more complex matching)
 * @returns The redirect URL if found, null otherwise
 */
export function getRedirectUrl(pathname: string, fullUrl?: string): string | null {
  // First, check for exact pathname match
  const exactMatch = redirectConfig[pathname as keyof typeof redirectConfig];
  if (exactMatch) {
    return exactMatch;
  }

  // Handle query parameters - some redirects might include query strings
  if (fullUrl) {
    const url = new URL(fullUrl);
    const pathnameWithQuery = `${pathname}${url.search}`;
    const queryMatch = redirectConfig[pathnameWithQuery as keyof typeof redirectConfig];
    if (queryMatch) {
      return queryMatch;
    }
  }

  // Handle work redirects with special ID pattern
  if (pathname.startsWith("/work/")) {
    // Check for patterns like "/work/something?id=xxx"
    const workRedirectKeys = Object.keys(redirectConfig).filter(key => 
      key.startsWith("/work/") && key.includes("?id=")
    );
    
    for (const key of workRedirectKeys) {
      if (fullUrl && fullUrl.includes(key)) {
        return redirectConfig[key as keyof typeof redirectConfig];
      }
    }
  }

  return null;
}

/**
 * Log redirect debug information
 * @param context - Context string (e.g., "CATCH_ALL", "SERVICE_DETAIL")
 * @param pathname - The pathname being checked
 * @param redirectUrl - The redirect URL if found
 */
export function logRedirectDebug(context: string, pathname: string, redirectUrl: string | null) {
  console.log(`=== ${context} REDIRECT DEBUG ===`);
  console.log("Pathname:", pathname);
  if (redirectUrl) {
    console.log("✅ REDIRECT FOUND:", pathname, "->", redirectUrl);
  } else {
    console.log("❌ NO REDIRECT FOUND FOR:", pathname);
  }
  console.log(`=== END ${context} REDIRECT DEBUG ===`);
}