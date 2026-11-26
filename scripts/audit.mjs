// npm audit gate: high/critical advisories in production dependencies fail the build,
// except entries in ../audit-allowlist.json. Each allowlist entry carries a re-check date;
// once it has passed, the entry stops counting and the build fails until it is reviewed.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const FAIL_SEVERITIES = new Set(["high", "critical"]);
const allowlistUrl = new URL("../audit-allowlist.json", import.meta.url);

function runAudit() {
  try {
    return execFileSync("npm", ["audit", "--omit=dev", "--json"], { encoding: "utf8" });
  } catch (err) {
    // npm audit exits non-zero when it finds anything; the JSON report is still on stdout.
    if (err.stdout) return err.stdout;
    throw err;
  }
}

function loadAllowlist(today) {
  const entries = JSON.parse(readFileSync(allowlistUrl, "utf8"));
  const active = new Map();
  for (const entry of entries) {
    if (!entry.id || !entry.recheck || !entry.reason) {
      throw new Error(`audit-allowlist.json: entry needs id, reason and recheck: ${JSON.stringify(entry)}`);
    }
    if (entry.recheck < today) {
      console.error(`audit: allowlist entry ${entry.id} expired on ${entry.recheck}; review it.`);
      continue;
    }
    active.set(entry.id, entry);
  }
  return active;
}

function findAdvisories(report) {
  const found = new Map();
  for (const vuln of Object.values(report.vulnerabilities ?? {})) {
    for (const via of vuln.via ?? []) {
      if (typeof via !== "object" || !FAIL_SEVERITIES.has(via.severity)) continue;
      const id = (via.url ?? "").split("/").pop() || `${via.name}:${via.source}`;
      found.set(id, `${via.severity} ${via.name}: ${via.title} (${via.url})`);
    }
  }
  return found;
}

const today = new Date().toISOString().slice(0, 10);
const allowlist = loadAllowlist(today);
const advisories = findAdvisories(JSON.parse(runAudit()));

let failed = false;
for (const [id, line] of advisories) {
  if (allowlist.has(id)) {
    console.log(`audit: allowed until ${allowlist.get(id).recheck}: ${line}`);
  } else {
    console.error(`audit: ${line}`);
    failed = true;
  }
}
console.log(failed ? "audit: FAILED" : `audit: OK (${advisories.size} high/critical, all allowlisted)`);
process.exit(failed ? 1 : 0);
