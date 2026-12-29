---
id: PRICE-1
title: "feat: calculate and compare unit prices"
status: To Do
assignee: []
labels: []
priority: high
dependencies: []
references: [CLAUDE.md]
---

## Description

Add pure functions that turn a package price and size into a unit price and
compare two offers. Files to create: `site/lib/unit-price.js` and
`test/unit-price.test.js`. No page changes in this task.

An offer is `{ price, amount, unit }`. `price` is in UAH, `unit` is one of
`g`, `kg`, `ml`, `l`, `pcs`. The unit price is per 1 kg, 1 l or 1 piece.

## Acceptance Criteria

- [ ] #1 `unitPrice({ price: 89, amount: 900, unit: 'g' })` returns a value within 0.01 of 98.89, and `unitPrice({ price: 97, amount: 1, unit: 'kg' })` returns 97
- [ ] #2 `compareOffers(a, b)` for those two offers returns `{ cheaper: 'b', savingPercent }` with `savingPercent` within 0.1 of 1.9, the saving relative to the more expensive unit price
- [ ] #3 `compareOffers` returns `{ cheaper: 'equal', savingPercent: 0 }` when unit prices differ by less than 0.005 UAH
- [ ] #4 `compareOffers` throws a `RangeError` when the units measure different things, for example `kg` and `l`
- [ ] #5 `unitPrice` throws a `RangeError` when `price` or `amount` is zero, negative or not a finite number, or when `unit` is unknown
- [ ] #6 `test/unit-price.test.js` covers criteria 1 to 5 and `pnpm test` passes
