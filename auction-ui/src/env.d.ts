/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend REST API base URL (production only — dev uses Vite proxy) */
  readonly VITE_API_BASE?: string;
  /** Backend WebSocket URL (production only — dev uses Vite proxy) */
  readonly VITE_WS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
