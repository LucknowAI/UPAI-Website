// Rebuilds upailabs.org on Hostinger when the events list in the Lucknow AI Labs
// repo has changed since the site was last built. Run every 15 minutes by
// .github/workflows/rebuild-on-events.yml.
//
// upailabs.org copies _data/events.yml when it builds (scripts/sync-events.mjs),
// so a new build is all it takes to publish an event. The build reuses the
// build and Git settings stored for the site in hPanel.
//
//   node scripts/rebuild-on-events.mjs             # rebuild if events changed
//   node scripts/rebuild-on-events.mjs --dry-run   # say what it would do
//   node scripts/rebuild-on-events.mjs --force     # rebuild now
//
// Needs HOSTINGER_API_TOKEN (hPanel: Account, then API). GITHUB_TOKEN is optional
// and only raises GitHub's rate limit.
// API: https://developers.hostinger.com (Hosting > NodeJS)

import { appendFileSync } from "node:fs";

const API = "https://developers.hostinger.com/api/hosting/v1";
const ACCOUNT = "u864896762";
const DOMAIN = "upailabs.org";
const EVENTS_REPO = "LucknowAI/lucknowai.github.io";
const EVENTS_FILE = "_data/events.yml";
// The build downloads events.yml from raw.githubusercontent.com, which caches
// files for up to 5 minutes. Building sooner after a change could publish the
// old list, so wait until the change is this old.
const SETTLE_MS = 6 * 60 * 1000;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");
const token = process.env.HOSTINGER_API_TOKEN;

/** Log a line, and add it to the run's summary page on GitHub. */
function summary(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + "\n");
}

async function hostinger(path, init = {}) {
  const res = await fetch(`${API}/accounts/${ACCOUNT}/websites/${DOMAIN}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json", "Content-Type": "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Hostinger ${init.method ?? "GET"} ${path}: ${res.status} ${body.message ?? ""} (correlation ${body.correlation_id ?? "none"})`);
  }
  return body;
}

/** When _data/events.yml last changed on the main branch of the Lucknow AI Labs repo. */
async function eventsChangedAt() {
  const url = `https://api.github.com/repos/${EVENTS_REPO}/commits?path=${encodeURIComponent(EVENTS_FILE)}&sha=main&per_page=1`;
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`GitHub commits for ${EVENTS_FILE}: ${res.status}`);
  const [commit] = await res.json();
  if (!commit) throw new Error(`No commits found for ${EVENTS_FILE}`);
  return { at: new Date(commit.commit.committer.date), sha: commit.sha.slice(0, 7), message: commit.commit.message.split("\n")[0] };
}

/** The site's most recent build, in any state. */
async function latestBuild() {
  const { data } = await hostinger("/nodejs/builds?per_page=20");
  return [...(data ?? [])].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0] ?? null;
}

/** Start a build of the branch Hostinger auto-deploys, with the stored settings. */
async function startBuild() {
  const settings = await hostinger("/nodejs/builds/settings");
  const git = await hostinger("/git/auto-deployments/settings");
  const keys = ["node_version", "app_type", "root_directory", "output_directory", "build_script", "entry_file", "package_manager", "runtime"];
  const body = Object.fromEntries(keys.filter((k) => settings[k] != null).map((k) => [k, settings[k]]));
  body.source_type = "git";
  body.source_options = {
    owner: git.owner,
    repository: git.repository,
    branch: git.branch,
    installation_uuid: git.installation_uuid,
  };
  return hostinger("/nodejs/builds", { method: "POST", body: JSON.stringify(body) });
}

async function main() {
  if (!token) {
    console.log("::warning::HOSTINGER_API_TOKEN is not set, so upailabs.org is not rebuilt when events change.");
    return;
  }

  const events = await eventsChangedAt();
  const build = await latestBuild();
  summary(`Events last changed: ${events.at.toISOString()} (${events.sha} ${events.message})`);
  summary(`Latest build: ${build ? `${build.created_at} ${build.state} ${build.uuid}` : "none"}`);

  let reason = null;
  if (force) {
    reason = "forced";
  } else if (build && ["pending", "running"].includes(build.state)) {
    summary("A build is already in progress; the next run checks again.");
    return;
  } else if (build && Date.parse(build.created_at) >= events.at.getTime()) {
    if (build.state === "failed") {
      // Not retried automatically, so a broken build does not repeat every 15 minutes.
      console.log(`::warning::The latest build (${build.uuid}) failed after the last events change. Check it in hPanel.`);
      summary("The latest build failed; not retrying. Fix it, then push or run this workflow with force.");
      return;
    }
    summary("The site was built after the last events change. Nothing to do.");
    return;
  } else if (Date.now() - events.at.getTime() < SETTLE_MS) {
    summary("Events changed less than 6 minutes ago; waiting for GitHub's file cache before building.");
    return;
  } else {
    reason = "events changed after the latest build";
  }

  if (dryRun) {
    summary(`Would start a build: ${reason}.`);
    return;
  }
  const started = await startBuild();
  summary(`Started build ${started.uuid} (${started.state}): ${reason}.`);
}

main().catch((err) => {
  console.error(`::error::${err.message}`);
  process.exit(1);
});
