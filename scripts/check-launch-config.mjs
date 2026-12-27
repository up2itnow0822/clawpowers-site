import { resolveLegalConfig } from "../app/(products)/legal-config.mjs";

const requireLaunchConfig = process.env.VERCEL_ENV === "production" || process.env.CLAWPOWERS_LAUNCH_BUILD === "1";

if (requireLaunchConfig) {
  const required = [
    "NEXT_PUBLIC_LEGAL_ADDRESS",
    "LEGAL_EFFECTIVE_DATE",
    "LEGAL_POST_CLOSURE_RETENTION",
    "LEGAL_SUPPORT_RETENTION",
    "LEGAL_HOST_RETENTION",
  ];
  const problems = [];
  for (const key of required) {
    const value = resolveLegalConfig(key);
    if (!value) {
      problems.push(`${key} (missing)`);
    } else if (/\b(pending|placeholder|draft)\b/i.test(value)) {
      problems.push(`${key} (contains placeholder text)`);
    } else if (/\b\d{2}-\d{7}\b/.test(value)) {
      problems.push(`${key} (appears to contain a tax ID)`);
    }
  }
  if (problems.length) {
    console.error("Launch build blocked. Invalid legal configuration: " + problems.join(", "));
    process.exitCode = 1;
  }
}
