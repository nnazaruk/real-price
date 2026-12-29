---
id: PRICE-2
title: "feat: calculate the real discount of a promotion"
status: To Do
assignee: []
labels: []
priority: high
dependencies: []
references: [CLAUDE.md]
---

## Description

Add a pure function that shows what a promotion gives as a plain discount.
Files to create: `site/lib/promotion.js` and `test/promotion.test.js`. No page
changes in this task.

`realDiscount(promotion)` returns the discount as a percentage of the full price.
Supported promotions:

- `{ type: 'multiBuy', pay: 1, get: 2 }` for "1+1": pay for `pay` items, take `get`.
- `{ type: 'secondItem', percent: 50 }` for "-50% on the second", two equal items.
- `{ type: 'bonus', percent: 10 }` for bonuses returned as a percentage of the
  price, usable only on a later purchase. The value is `percent / (100 + percent) * 100`,
  which assumes every bonus is spent at face value.

## Acceptance Criteria

- [ ] #1 "1+1" returns 50, and `{ type: 'multiBuy', pay: 2, get: 3 }` returns a value within 0.1 of 33.3
- [ ] #2 "-50% on the second" returns 25
- [ ] #3 A 10% bonus returns a value within 0.1 of 9.1
- [ ] #4 The function throws a `RangeError` for an unknown `type`, a `percent` outside 0 to 100, or a `multiBuy` where `pay` and `get` are not positive integers with `get` greater than `pay`
- [ ] #5 `test/promotion.test.js` covers criteria 1 to 4 and `pnpm test` passes
