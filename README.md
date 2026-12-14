# Automate Manual – Playwright + CI/CD practice

Target: https://automate-manual.vercel.app (login-gated practice lab, locators are stable `id`s).

## Test plan (6 spec files, 44 tests)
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
    npm run allure:generate && npm run allure:open   # needs Java

## Reports produced per run
`playwright-report/` (HTML, with traces/screenshots/video), `test-results/junit.xml`, `test-results/results.json`, `allure-results/`.

## Jenkins
1. `docker compose -f docker-compose.jenkins.yml up -d` -> http://localhost:8080
2. Install plugins: Pipeline, Docker Pipeline, JUnit, HTML Publisher, Allure.  Add Allure Commandline tool named `allure`.
3. New *Pipeline* job -> "Pipeline script from SCM" -> your repo (push this folder to Git first) -> `Jenkinsfile`.
4. Build with Parameters (SUITE / ALL_BROWSERS / BASE_URL). Failing tests make the build UNSTABLE, reports still publish.
HTML Publisher may render blank due to Jenkins CSP; fix once in Script Console:
`System.setProperty("hudson.model.DirectoryBrowserSupport.CSP", "")`.
GitHub Actions equivalent: `.github/workflows/playwright.yml`.

## Vercel bot protection
Heavy automated traffic can trigger "Vercel Security Checkpoint" (all tests then fail/time out). Run fewer workers, or if you own the project, set `VERCEL_BYPASS_SECRET` (Vercel > Settings > Deployment Protection > Protection Bypass for Automation) as a Jenkins credential/env var.
