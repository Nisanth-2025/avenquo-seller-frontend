const INVALID_UPLOAD_ENDPOINT_MESSAGE =
  'Upload endpoints must use the same-origin /api proxy.';

export function getUploadApiUrl(endpoint: string): string {
  if (!endpoint.startsWith('/api/')) {
    throw new Error(INVALID_UPLOAD_ENDPOINT_MESSAGE);
  }

  return endpoint;
}
