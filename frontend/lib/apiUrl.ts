// The localhost address exists only in development. A production build without
// NEXT_PUBLIC_API_URL is stopped in next.config.ts.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5000/api');
