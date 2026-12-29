# Справжня ціна

Static page that helps a shopper compare prices and see what a promotion really gives.

- Everything served to users lives in `site/`: plain HTML, CSS and JavaScript modules, no build step, no runtime dependencies.
- Calculations are pure functions in `site/lib/`, separate from the page code, each covered by tests in `test/`.
- All text shown to users is in Ukrainian. Code, tests and commit messages are in English.
- No tracking, no cookies, no requests to other sites. Numbers a person enters never leave the page.
- The page must work on a phone screen 360 px wide.
- Run `pnpm test` before every commit.
- Work items are files in `backlog/tasks/` with the prefix `PRICE-`.

<!-- ai-sdlc:recommendation-pointer -->
## AI-SDLC quality gate

This repo is bootstrapped with the AI-SDLC framework. The single PR-ready
merge gate is `ai-sdlc/pr-ready` (see `.github/workflows/ai-sdlc-gate.yml`).
Run `ai-sdlc health` to verify your local config; see
`docs/operations/init.md` for the adopter guide.
<!-- end ai-sdlc:recommendation-pointer -->
