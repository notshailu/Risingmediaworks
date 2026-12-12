/**
 * Dynamic API Base URL resolution:
 * - If VITE_API_BASE_URL or VITE_API_URL is provided in environment, use it.
 * - In local development on localhost / 127.0.0.1, default to 'http://localhost:5000'.
 * - In production (e.g. risingmediaworks.com), default to '' (empty string) so all requests go to '/api/...'
 *   as a same-origin request proxied through Nginx. This permanently prevents Chrome's Private Network Access
 *   ("Access other apps and services on this device") permission prompt.
 */
export const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_BASE_URL)
    return import.meta.env.VITE_API_BASE_URL;
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;

  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]"
    ) {
      return "http://localhost:5000";
    }
  }

  // Production same-origin relative path
  return "";
};

export const API_BASE_URL = getApiBaseUrl();
export default API_BASE_URL;
