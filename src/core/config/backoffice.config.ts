export function isBackofficeEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_BACKOFFICE === "true";
}
