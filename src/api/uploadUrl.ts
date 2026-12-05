const MISSING_UPLOAD_API_BASE_URL_MESSAGE =
  'File uploads are unavailable because VITE_UPLOAD_API_BASE_URL is not configured. Set it to the backend origin and restart the app.';
const INVALID_UPLOAD_API_BASE_URL_MESSAGE =
  'VITE_UPLOAD_API_BASE_URL must be an absolute HTTP(S) origin without a path, query, or fragment.';

export function getUploadApiUrl(endpoint: string): string {
  const configuredBaseUrl = import.meta.env.VITE_UPLOAD_API_BASE_URL?.trim();

  if (!configuredBaseUrl) {
    throw new Error(MISSING_UPLOAD_API_BASE_URL_MESSAGE);
  }

  let baseUrl: URL;
  try {
    baseUrl = new URL(configuredBaseUrl);
  } catch {
    throw new Error(INVALID_UPLOAD_API_BASE_URL_MESSAGE);
  }

  if (
    !['http:', 'https:'].includes(baseUrl.protocol) ||
    baseUrl.username ||
    baseUrl.password ||
    baseUrl.pathname !== '/' ||
    baseUrl.search ||
    baseUrl.hash
  ) {
    throw new Error(INVALID_UPLOAD_API_BASE_URL_MESSAGE);
  }

  return new URL(endpoint, baseUrl.origin).toString();
}
