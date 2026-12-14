# Automate Manual – Playwright + CI/CD practice

Target: https://automate-manual.vercel.app (login-gated practice lab, locators are stable `id`s).

## Test plan (7 spec files, 46 tests)
| Spec | Area | Cases |
|---|---|---|
| auth.spec.ts | Login / logout / title | AUTH-01..07 |
| forms.spec.ts | Validation, select, radio, counter, success | FRM-01..08 |
| tables.spec.ts | Search, sort, empty state, row action, **TBL-99 intentional failure** | TBL-01..07, 99 |
| dialogs.spec.ts | Modal, native confirm, toasts, notice | DLG-01..08 |
| widgets.spec.ts | Tabs, accordion, switches, slider, select | WGT-01..06 |
| shop.spec.ts | Filter, cart totals, COD checkout | SHP-01..05 |

Tags: `@smoke` (fast gate), `@regression` (everything), `@intentional-fail` (TBL-99, expects 7 rows, app has 6).

## Run locally
    npm ci && npx playwright install chromium
    npm test                # all      | npm run test:smoke
    npm run report          # Playwright HTML report

## Reports produced per run
`playwright-report/` (HTML, with traces/screenshots/video), `test-results/junit.xml`, `test-results/results.json`.

## Jenkins (Windows, no Docker, no Allure)
1. Install Node.js LTS and Git, then Jenkins (Windows installer from jenkins.io; it asks for / installs Java).
2. Open http://localhost:8080, install the suggested plugins, plus **HTML Publisher** (optional).
3. New Item -> Pipeline -> Pipeline script from SCM -> Git -> this repo, branch `main`, script path `Jenkinsfile`.
4. Build with Parameters (ENV = dev/stg/prod, SUITE). One job serves every environment: the URL for each ENV is in the map at the top of the `Jenkinsfile`. Failing tests make the build UNSTABLE (yellow); reports still publish.
Jenkins' service account must be able to see `node`/`npm` on PATH (restart the Jenkins service after installing Node).
GitHub Actions equivalent: `.github/workflows/playwright.yml`.

## Vercel bot protection
Heavy automated traffic can trigger "Vercel Security Checkpoint" (all tests then fail/time out). Run fewer workers, or if you own the project, set `VERCEL_BYPASS_SECRET` (Vercel > Settings > Deployment Protection > Protection Bypass for Automation) as a Jenkins credential/env var.
