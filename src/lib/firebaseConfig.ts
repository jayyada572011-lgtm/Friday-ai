export interface FirebaseClientConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
  oAuthClientId?: string;
  recaptchaSiteKey?: string;
}

// Loads local gitignored firebase-applet-config.json when present (e.g. AI Studio runtime),
// without breaking GitHub clones or public builds where that file is intentionally omitted.
const localConfigModules = import.meta.glob<{ default?: Partial<FirebaseClientConfig> }>(
  '../../firebase-applet-config.json',
  { eager: true }
);
const localConfig: Partial<FirebaseClientConfig> =
  Object.values(localConfigModules)[0]?.default || {};

const env = import.meta.env;

export const firebaseConfig: FirebaseClientConfig = {
  projectId: String(env.VITE_FIREBASE_PROJECT_ID || localConfig.projectId || '').trim(),
  appId: String(env.VITE_FIREBASE_APP_ID || localConfig.appId || '').trim(),
  apiKey: String(env.VITE_FIREBASE_API_KEY || localConfig.apiKey || '').trim(),
  authDomain: String(env.VITE_FIREBASE_AUTH_DOMAIN || localConfig.authDomain || '').trim(),
  firestoreDatabaseId: String(
    env.VITE_FIREBASE_DATABASE_ID || localConfig.firestoreDatabaseId || ''
  ).trim(),
  storageBucket: String(
    env.VITE_FIREBASE_STORAGE_BUCKET || localConfig.storageBucket || ''
  ).trim(),
  messagingSenderId: String(
    env.VITE_FIREBASE_MESSAGING_SENDER_ID || localConfig.messagingSenderId || ''
  ).trim(),
  measurementId: String(
    env.VITE_FIREBASE_MEASUREMENT_ID || localConfig.measurementId || ''
  ).trim(),
  oAuthClientId: String(
    env.VITE_GOOGLE_OAUTH_CLIENT_ID || localConfig.oAuthClientId || ''
  ).trim(),
  recaptchaSiteKey: String(
    env.VITE_RECAPTCHA_SITE_KEY || localConfig.recaptchaSiteKey || ''
  ).trim(),
};
