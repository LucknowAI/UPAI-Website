# UPAI Labs website

Source of [upailabs.org](https://upailabs.org), the website of UPAI Labs Foundation (Uttar Pradesh AI Labs), a Section 8 not-for-profit in Lucknow. Built with [Next.js](https://nextjs.org) 14 (App Router), Tailwind CSS and shadcn/ui. Hosted on Hostinger as a Node.js web app.

The Lucknow AI Labs chapter site is a separate repository: [LucknowAI/lucknowai.github.io](https://github.com/LucknowAI/lucknowai.github.io).

## Run it on your computer

Needs Node.js 22 (what Hostinger runs).

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

### Checks before a pull request

```bash
npm run lint    # ESLint with the Next.js rules
npm run build   # also type-checks
npm test        # Playwright: every page on a phone and a desktop, using your installed Chrome
```

`PLAYWRIGHT_BASE_URL=https://upailabs.org npm test` runs the same checks against the live site. GitHub runs lint, build and tests on every pull request.

### Contact form

The form emails messages to `hello@upailabs.org` through Hostinger SMTP. Without settings it shows "temporarily unavailable, please email hello@upailabs.org". To send real test messages locally, copy `.env.example` to `.env.local` and fill in `SMTP_PASS`. Never commit `.env.local`.

On Hostinger the same variables are set in hPanel: Websites → upailabs.org → **Environment variables**, then **Save and redeploy**.

| Variable | Value |
|:--|:--|
| `SMTP_USER` | `hello@upailabs.org` |
| `SMTP_PASS` | password of that mailbox |
| `CONTACT_TO` | optional, defaults to `hello@upailabs.org` |
| `SMTP_HOST` / `SMTP_PORT` | optional, default `smtp.hostinger.com` / `465` (use `587` if 465 is blocked) |

## Where things are

| Path | What it is |
|:--|:--|
| `app/` | Pages: home, `about`, `what-we-do`, `events`, `partner`, `join`, `support`, `governance`, `research`, `projects`, `faqs`, `contact_us`, `blogs` and the policy pages |
| `app/api/contact/route.ts` | Contact form endpoint |
| `app/api/fetch-blog/route.ts` | Loads Medium articles for the blog reader |
| `components/sections/` | Page sections |
| `content/events.json` | **All events** (copied from the Lucknow AI Labs site, see below) |
| `content/projects.ts` | Open-source projects |
| `content/partners.ts` | Partner logos (only with the partner's agreement) |
| `content/faqs.json` | FAQs |
| `content/*.ts` | All other copy and facts: organisation, communities and member counts, support, partners, people, governance |
| `lib/site-pages.ts` | **Every page in one list**: title, last-changed date, and whether it has a Markdown version for AI agents. The sitemap, Markdown pages, Link headers, MCP tool and tests read it. Add a new page here. |
| `lib/events.ts`, `lib/contact.ts` | Helpers shared by pages and the API |
| `lib/agent-content.ts`, `app/md`, `app/mcp`, `middleware.ts` | Markdown versions of pages, llms.txt and the MCP server for AI agents |
| `tests/` | Playwright tests |
| `public/` | Images. Compress photos to about 1600 px wide before adding them. |

The numbers on the home page (events, hackathons, projects) are calculated from the content files, so they always match what the site lists.

## Updating events

Events are kept in one list on the Lucknow AI Labs site (`_data/events.yml` in that repository). Edit them there only.

- Every build of this site copies the list first (`prebuild` runs `scripts/sync-events.mjs`). If GitHub cannot be reached, the build keeps the copy in `content/events.json`.
- `.github/workflows/rebuild-on-events.yml` checks every 15 minutes and asks Hostinger to rebuild the site when the list changed after the latest build, so a new event is live within about 20 minutes. It waits 6 minutes after a change, because GitHub caches the file that long.
- To rebuild at once: Actions, then **Rebuild when events change**, then **Run workflow** with "force" ticked.
- To see the latest events locally: `npm run sync:events`.

One-time setup: create an API token in hPanel (Account, then **API**) and save it in this repository as the secret `HOSTINGER_API_TOKEN` (Settings, then Secrets and variables, then Actions). Without it the workflow only prints a warning. The token can manage the whole Hostinger account, so keep it in this repository only.

## Deploying

Hostinger builds and deploys from GitHub. Merging into `main` publishes the site, so test locally (`npm run build`) before merging.

## Security notes

- The site runs on Next.js 15 and React 19, on Node.js 22 at Hostinger.
- The image optimizer is on. SVG logos are served as they are (`unoptimized` on those images), since the optimizer does not handle SVG.
- The contact form never emails the address a visitor types in, accepts plain email addresses only, and is rate limited.
