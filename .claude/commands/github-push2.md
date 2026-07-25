---
description: Security-scan, push to GitHub, refresh README, wire up/confirm GitHub Pages deploy, and update the repo About section (including the Pages link).
---

Run the following steps in order. Do not skip the security scan and do not push if it finds anything sensitive — stop and report instead.

## 1. Survey the repo

- `git status` and `git diff` (staged + unstaged) to see what changed.
- Read `package.json`, the framework config (e.g. `next.config.ts`), and top-level `src`/`app` structure to understand the current stack — don't assume it matches what a previous README said. Stacks in this repo change (e.g. it was simplified from a full Prisma/Stripe/NextAuth app to a static export at one point); always describe what's actually there now.

## 2. Security scan — before anything is staged or pushed

- Confirm `.gitignore` excludes `.env`, `.env*.local`, build output (`.next/`, `out/`), `node_modules/`, and any credentials/key files.
- Check currently tracked files and anything about to be staged for secrets: API keys, tokens, passwords, private keys, connection strings with embedded credentials, `.env` contents accidentally committed. Grep for patterns like `sk-`, `AKIA`, `-----BEGIN`, `password=`, `secret`, `token=`, and inspect any `.env*` file that isn't gitignored.
- If anything sensitive is staged or already tracked, **stop** — do not commit or push. Report exactly what was found and where, and ask the user how to proceed (e.g. remove from tracking, rotate the credential, add to `.gitignore`). Only continue past this step once the working tree is clean of secrets.

## 3. Update the README

- Rewrite `README.md` to accurately describe the current stack, scripts, and structure discovered in step 1. Don't leave stale references to removed dependencies or architecture.
- Include: project name/description, stack, how to run locally (`npm install`, `npm run dev`), how to build, and how deployment works.
- Once the Pages URL is known (step 5), include it under a "Live site" heading.

## 4. Ensure the GitHub Pages deploy workflow exists

- Check `.github/workflows/` for a Pages deploy workflow.
- If missing, add one appropriate to the detected framework (for a Next.js static export: `output: "export"` in the config, `actions/upload-pages-artifact` pointed at the `out/` build directory, `actions/deploy-pages`, triggered on push to the default branch). Also add/confirm a CI workflow that runs lint/type-check/build on push and PR.
- If present, just confirm it targets the right build output directory and branch — fix it if it's drifted from the actual build config.
- Note for the user: GitHub Pages must have its source set to "GitHub Actions" in the repo's Settings → Pages once, which can't be done via git — flag this only if you can't otherwise confirm it's already set.

## 5. Commit and push

- Stage the intended files by name (never `-A`/`.` blindly) — review with `git status` first.
- Commit with a message describing why, not just what.
- Push to the current branch's upstream (default `main`), matching this repo's normal push target.
- Determine the resulting Pages URL: `https://<owner>.github.io/<repo>/` (or the custom domain if `CNAME`/Pages settings indicate one).

## 6. Update the repo About section

- If the `gh` CLI is installed and authenticated (`gh auth status`), run `gh repo edit` to set:
  - `--description` — one-line summary of the project
  - `--homepage` — the GitHub Pages URL from step 5
  - `--add-topic` — a handful of relevant topics (framework, language, "github-pages", "static-site", etc.)
- If `gh` isn't available or isn't authenticated, don't attempt the GitHub API with an ambient token. Instead, print the exact description, homepage URL, and topics for the user to paste into the repo's About panel themselves.

## 7. Summary

Report: what was committed/pushed, whether the security scan found and blocked anything, the Pages workflow status, the live Pages URL, and whether the About section was updated automatically or needs manual paste-in.
