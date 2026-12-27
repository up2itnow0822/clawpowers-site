import { readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.cwd();
const supportedOpenClaw = "2026.5.7";
const homepage = readFileSync(join(repoRoot, "archived-source", "clawpowers", "page.tsx"), "utf8");
const docs = readFileSync(join(repoRoot, "archived-source", "clawpowers", "docs", "page.tsx"), "utf8");
const agent = readFileSync(join(repoRoot, "archived-source", "clawpowers", "agent", "page.tsx"), "utf8");
const demoProof = readFileSync(join(repoRoot, "archived-source", "assets", "demo", "clawpowers-install-init-proof.txt"), "utf8");

const failures = [];

if (!homepage.includes(`openclaw@${supportedOpenClaw}`)) {
  failures.push(`archived-source/clawpowers/page.tsx must install-pin openclaw@${supportedOpenClaw}`);
}

if (!homepage.includes(`OpenClaw ${supportedOpenClaw}`)) {
  failures.push(`archived-source/clawpowers/page.tsx must show OpenClaw ${supportedOpenClaw} badge/text`);
}

if (!homepage.includes("/demo/clawpowers-install-init-proof.txt")) {
  failures.push("archived-source/clawpowers/page.tsx must link the install/init proof transcript");
}

for (const expected of [
  "npm install openclaw@2026.5.7 clawpowers-agent@latest",
  "npx clawpowers init",
  "npx clawpowers status",
  "0 vulnerabilities",
]) {
  if (!demoProof.includes(expected)) {
    failures.push(`demo transcript must include: ${expected}`);
  }
}

for (const [file, text] of [
  ["archived-source/clawpowers/page.tsx", homepage],
  ["archived-source/clawpowers/docs/page.tsx", docs],
  ["archived-source/clawpowers/agent/page.tsx", agent],
  ["archived-source/assets/demo/clawpowers-install-init-proof.txt", demoProof],
]) {
  if (/2026\.4\.14/.test(text)) failures.push(`${file} contains stale OpenClaw 2026.4.14 text`);
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`release surfaces OK: OpenClaw ${supportedOpenClaw} (source archive excluded from routing)`);
