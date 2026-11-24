import { ConfigStates } from 'types/config';

export const CSS_VAR_PREFIX = '';

export const BREAKPOINTS = { xs: 0, sm: 768, md: 1024, lg: 1266, xl: 1440 };

const config: ConfigStates = {
  fontFamily: `'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`,
  fontFamilyDisplay: `'Cormorant Garamond', Georgia, 'Times New Roman', serif`,
  i18n: 'pt-br'
};

export const FIREBASE_API = {
  apiKey: import.meta.env.VITE_APP_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_APP_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_APP_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_APP_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_APP_FIREBASE_APP_ID
};

export const FIREBASE_USE_EMULATOR = import.meta.env.VITE_APP_FIREBASE_USE_EMULATOR === 'true';
export const FIREBASE_AUTH_EMULATOR_URL = 'http://127.0.0.1:9099';

export default config;
