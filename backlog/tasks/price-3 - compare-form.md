---
id: PRICE-3
title: "feat: compare two products on the page"
status: To Do
assignee: []
labels: []
priority: high
dependencies: [PRICE-1]
references: [site/index.html, site/style.css]
---

## Description

Replace the starter text in `site/index.html` with a form for two products,
using `site/lib/unit-price.js` from PRICE-1. Page code goes to
`site/compare-form.js`, with its text and number handling in pure functions
tested in `test/compare-form.test.js`.

Each product has a price, an amount and a unit (г, кг, мл, л, шт). The result
updates while the person types. There is no submit button.

## Acceptance Criteria

- [ ] #1 For 89 UAH per 900 g and 97 UAH per 1 kg the page shows both prices per kilogram and says in Ukrainian that the second product is cheaper by 1,9%
- [ ] #2 A decimal comma and a decimal point are both accepted, so `89,50` and `89.50` give the same result
- [ ] #3 While a field is empty or invalid the page shows a short hint in Ukrainian instead of a result
- [ ] #4 When the units cannot be compared, for example кг and л, the page says so in Ukrainian
- [ ] #5 Every input has a visible label, and price and amount open the numeric keyboard through `inputmode="decimal"`
- [ ] #6 At a width of 360 px the page has no horizontal scrolling
- [ ] #7 `test/compare-form.test.js` covers criteria 1 to 4 and `pnpm test` passes
