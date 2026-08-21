# Rift Ledger

Rift Ledger is a private-use, multi-account League of Legends statistics dashboard. GitHub Actions reads Riot's API, normalizes and retains bounded match history, precomputes statistics, and publishes a static React dashboard to GitHub Pages. The browser never contacts Riot and receives no API key. No database, hosted backend, login, or local computer is required for normal operation.

## Architecture

`config/` contains the only user configuration. `scripts/riot/` owns routing and resilient API transport; `scripts/sync/` performs incremental synchronization and normalization; `scripts/stats/` performs weighted aggregation; `data/` is durable normalized state; `public/data/dashboard.json` is the safe browser payload; and `src/` is the responsive Vite UI. Match identity is the `(PUUID, match ID)` pair, so reruns are idempotent and two owned accounts in one game remain two valid participant records.

The Riot key is read only by Actions through `RIOT_API_KEY`. It is never a Vite variable, logged, committed, or written to JSON. A sync replaces files only after valid temporary JSON is written. One failed account retains its existing file while successful accounts advance; if every enabled account fails, the workflow fails before deployment.

## One-time setup — GitHub website only

1. **Create the repository.** On this repository choose **Fork**, select your account, and wait for GitHub to create it. Alternatively create a repository and import these files using GitHub's web tools.
2. **Set the one editable site file.** Open `config/site.json`, press the pencil icon, replace `USERNAME/REPOSITORY` with the fork's exact owner and repository name, optionally change `siteName` and `timezone`, then press **Commit changes**. Accounts must not be typed here; the workflow manages them.
3. **Get a Riot API key.** Use the Riot Developer Portal. Development keys expire frequently; a personal dashboard intended for continuing use may require an approved key. Follow Riot's current product-registration and policy requirements.
4. **Create the secret.** Open **Repository → Settings → Secrets and variables → Actions → New repository secret**. Name it exactly `RIOT_API_KEY`, paste the key as its value, and save. This is the only repository secret required.
5. **Enable Pages.** Open **Settings → Pages**. Under **Build and deployment → Source**, select **GitHub Actions**.
6. If Actions are disabled on a new fork, open **Actions** and enable them. Under **Settings → Actions → General → Workflow permissions**, allow workflows to read and write repository contents if your repository policy does not honor workflow-level permissions.
7. **Add the first account.** Open **Actions → Add Riot Account → Run workflow**. Enter Game Name (without `#`), Tag Line, Platform, matching Regional Route, and a unique personal Label. Run it and wait for the green check. The workflow validates the route, resolves ACCOUNT-V1 to PUUID, rejects duplicates, imports up to 100 matches, retrieves ranks, tests, builds, commits, and deploys.
8. Open `https://USERNAME.github.io/REPOSITORY/`. Pages may take a few minutes after its first deployment.

Platform and regional route must correspond: EUW/EUNE/TR/RU use `EUROPE`; NA/BR/LAN/LAS use `AMERICAS`; KR/JP use `ASIA`; Oceania and supported Southeast Asian platforms use `SEA`.

## Everyday operation from a phone or browser

### Add another account

**Repository → Actions → Add Riot Account → Run workflow**. Fill the same five fields. The PUUID and config change are handled automatically.

### Remove an account

**Repository → Actions → Remove Riot Account → Run workflow**. Enter either its exact label or `GameName#TagLine`. Removal excludes it from active aggregation but deliberately preserves `data/matches/<puuid>.json`. To pause instead of remove, use GitHub's pencil editor on `config/accounts.json`, change only that account's `enabled` to `false`, and commit. Disabled accounts retain history and are neither synced nor shown in the active selector.

### Refresh now

**Repository → Actions → Sync Riot Data and Deploy → Run workflow → Run workflow**. The job scans recent IDs and downloads only unknown matches. Its mobile-readable summary reports per-account new matches, rank, and partial failures.

### Automatic refresh

Actions schedules refresh at minute **17 of every hour** (`17 * * * *`). GitHub schedules can be delayed during load. To disable scheduled runs without editing YAML, create an Actions repository variable named `SYNC_SCHEDULE_DISABLED` with value `true`; manual runs remain available. Retention is capped at 1,500 normalized matches per account in `config/settings.json`.

### Replace an expired API key

Open **Settings → Secrets and variables → Actions → Repository secrets**, find `RIOT_API_KEY`, choose **Update**, paste the replacement, and save. Then run **Actions → Sync Riot Data and Deploy → Run workflow**. Never paste a key into a file, issue, workflow input, or Vite variable.

## Dashboard

The root immediately opens the dashboard. All Accounts is the default and can be changed without navigation or network API calls. Overview contains weighted metrics and recent form; Matches provides merged history, result/champion filters, sorting and incremental rendering; Champions and Roles provide comparison tables; Accounts shows real ranks and links back to administration workflows; Trends charts post-game metrics. Rank records always remain account- and queue-specific—there is no invented combined rank.

Static Data Dragon image URLs provide champion artwork. Queue, patch, participant role, combat, economy, vision, items, spells, team kills, and objectives are retained while irrelevant Riot response fields are discarded. Timestamps are ISO in storage and browser-localized in the UI.

## Configuration and limits

- `config/site.json`: edit once for branding and the GitHub repository link.
- `config/settings.json`: initial import (100), scan count, pacing, and hard retention cap (1,500).
- `config/accounts.json`: workflow-owned account list. `primary` is optional and limited to one; the first active account is the fallback.
- Public Pages exposes the generated game statistics to anyone who knows the URL. GitHub Pages does not provide application authentication.
- Riot development keys expire; Actions will clearly identify 401, 403, 404, 429, timeout, and service errors. Riot rate limits and match-history availability constrain imports.
- Data Dragon URLs require internet access in the viewer's browser. The statistics remain readable if an icon fails.

## Development checks

Actions run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` before deployment. Tests are fixtures only and never call Riot. The Vite build uses relative asset/data URLs, allowing repository-path hosting and a single-page tab model that cannot create refresh 404s.

## Riot notice

Rift Ledger is a post-game personal statistics product. Rift Ledger is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
