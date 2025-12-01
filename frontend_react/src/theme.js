export const oceanTheme = {
  name: 'Ocean Professional',
  description: 'Blue & amber accents',
  colors: {
    primary: '#2563EB',
    secondary: '#F59E0B',
    success: '#F59E0B',
    error: '#EF4444',
    background: '#f9fafb',
    surface: '#ffffff',
    text: '#111827',
    textMuted: '#6b7280',
  },
};

/**
 * PUBLIC_INTERFACE
 * Returns the configured backend base URL for the recipes API.
 * It checks REACT_APP_API_BASE first, then REACT_APP_BACKEND_URL.
 * If both are empty or undefined, this returns an empty string and the
 * UI is expected to fall back to mock data.
 */
export function getApiBaseUrl() {
  const base =
    process.env.REACT_APP_API_BASE ||
    process.env.REACT_APP_BACKEND_URL ||
    '';
  return base.replace(/\/+$/, '');
}
