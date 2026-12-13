// Copies the shared events list from the Lucknow AI Labs website into
// content/events.json, so both sites show the same events. Events are edited
// in one place only: _data/events.yml in LucknowAI/lucknowai.github.io.
//
//   npm run sync:events                      # from GitHub (main branch)
//   node scripts/sync-events.mjs <file.yml>  # from a local copy
//   node scripts/sync-events.mjs --soft      # what the build runs: on any
//                                            # error, keep the current copy
//
// Set SKIP_EVENTS_SYNC=1 to build from the committed copy without downloading.
import { readFile, writeFile } from "node:fs/promises";
import { load } from "js-yaml";

const SOURCE =
  "https://raw.githubusercontent.com/LucknowAI/lucknowai.github.io/main/_data/events.yml";

const args = process.argv.slice(2);
const soft = args.includes("--soft");
const file = args.find((a) => !a.startsWith("--"));

async function sync() {
  let text;
  if (file) {
    text = await readFile(file, "utf8");
  } else {
    const res = await fetch(SOURCE, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Could not download ${SOURCE}: ${res.status}`);
    text = await res.text();
  }

  const events = load(text);
  const isType = (t) =>
    (typeof t === "string" && t) || (Array.isArray(t) && t.length && t.every((x) => typeof x === "string"));
  const valid =
    Array.isArray(events) &&
    events.length > 0 &&
    events.every(
      (e) => typeof e.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && e.title && e.organisers && isType(e.type)
    );
  if (!valid) {
    throw new Error(
      "events.yml is not in the expected format (date as a quoted YYYY-MM-DD string, title, type, organisers)."
    );
  }

  await writeFile(
    new URL("../content/events.json", import.meta.url),
    JSON.stringify(events, null, 2) + "\n"
  );
  console.log(`Wrote ${events.length} events to content/events.json`);
}

if (soft && process.env.SKIP_EVENTS_SYNC) {
  console.log("SKIP_EVENTS_SYNC is set, using the committed content/events.json");
} else {
  try {
    await sync();
  } catch (err) {
    if (!soft) throw err;
    console.warn(`Events not synced, using the committed content/events.json (${err.message})`);
  }
}
