# Справжня ціна

Static page that helps a shopper compare prices and see what a promotion really gives.

- Everything served to users lives in `site/`: plain HTML, CSS and JavaScript modules, no build step, no runtime dependencies.
- Calculations are pure functions in `site/lib/`, separate from the page code, each covered by tests in `test/`.
- All text shown to users is in Ukrainian. Code, tests and commit messages are in English.
- No tracking, no cookies, no requests to other sites. Numbers a person enters never leave the page.
- The page must work on a phone screen 360 px wide.
- Run `pnpm test` before every commit.
- Work items are files in `backlog/tasks/` with the prefix `PRICE-`.
