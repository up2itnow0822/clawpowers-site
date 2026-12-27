/** @type {{
 *   NEXT_PUBLIC_LEGAL_ADDRESS: string;
 *   LEGAL_EFFECTIVE_DATE: string;
 *   LEGAL_POST_CLOSURE_RETENTION: string;
 *   LEGAL_SUPPORT_RETENTION: string;
 *   LEGAL_HOST_RETENTION: string;
 * }} */
export const DEFAULT_LEGAL_CONFIG = {
  NEXT_PUBLIC_LEGAL_ADDRESS: "5900 Balcones Drive Ste 100, Austin, TX 78731, US",
  LEGAL_EFFECTIVE_DATE: "December 26, 2026",
  LEGAL_POST_CLOSURE_RETENTION: "up to 90 days after account closure",
  LEGAL_SUPPORT_RETENTION: "up to 24 months",
  LEGAL_HOST_RETENTION: "up to 30 days (per Vercel log retention)",
};

/**
 * Resolve public non-secret legal copy from environment overrides or approved defaults.
 * @param {keyof typeof DEFAULT_LEGAL_CONFIG} key
 * @param {Record<string, string | undefined>} [env]
 * @returns {string}
 */
export function resolveLegalConfig(key, env = process.env) {
  const override = env[key]?.trim();
  if (override) return override;
  return (DEFAULT_LEGAL_CONFIG[key] ?? "").trim();
}
