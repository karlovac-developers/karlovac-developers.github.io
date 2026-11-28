# Investigator: karlovac-developers.github.io

Owner (approves instruction changes): Marko

## Hard rules
- Never push to `main` without the owner's OK in the conversation: a push deploys the live site.
- Build offline for checks: `MEETUP_SYNC=off npm run build && npm run check` (one run, only before a merge, after checking `ps`/`docker stats` for another suite).

## Paths
- Project rules: `CLAUDE.md`; theme-file changes: `THEME.md`; product and design records: `PRODUCT.md`, `DESIGN.md`.
- Deploy: `.github/workflows/deploy.yml` (`gh run list --branch main --limit 1`).

## Active lessons

- [seen 1] Counting checker FAILs with `grep -c "FAIL <id>"` also counts the PASS/FAIL summary grid; the worker reported inflated before/after counts to the user. Recount from the detail lines. — 2026-11-28 (abfde856), `.taste-skill/consistency-home3.txt:410`.

## Declined
