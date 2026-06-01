/** Remote API (Swagger / production). */
export const REMOTE_API_URL =
  import.meta.env.VITE_PUBLIC_API_URL ??
  "https://modulator-pointer-oaf.ngrok-free.dev/api/";

/**
 * In dev, use Vite proxy (/api → ngrok) to avoid browser CORS blocks.
 * Swagger works because it runs on the same origin as the API; localhost does not.
 */
export const API_URL = import.meta.env.DEV ? "/api/" : REMOTE_API_URL;