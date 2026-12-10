const requireLaunchConfig = process.env.VERCEL_ENV === "production" || process.env.CLAWPOWERS_LAUNCH_BUILD === "1";

if (requireLaunchConfig) {
  const required = [
    "NEXT_PUBLIC_LEGAL_ADDRESS",
    "LEGAL_EFFECTIVE_DATE",
    "LEGAL_POST_CLOSURE_RETENTION",
    "LEGAL_SUPPORT_RETENTION",
    "LEGAL_HOST_RETENTION",
  ];
  const missing = required.filter(key => !process.env[key]?.trim());
  if (missing.length) {
    console.error("Launch build blocked. Missing legal configuration: " + missing.join(", "));
    process.exitCode = 1;
  }
}
