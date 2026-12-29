---
id: PRICE-4
title: "feat: show the real discount of a promotion on the page"
status: To Do
assignee: []
labels: []
priority: medium
dependencies: [PRICE-2, PRICE-3]
references: [site/index.html, site/style.css]
---

## Description

Add a second section to `site/index.html`, below the comparison, where a person
picks a promotion and sees the real discount, using `site/lib/promotion.js` from
PRICE-2. Page code goes to `site/promotion-form.js`, with its text handling in
pure functions tested in `test/promotion-form.test.js`.

The choices are "1+1", "2+1", "Знижка на другу одиницю" and "Бонуси замість
знижки". The last two also ask for a percentage. An optional field takes the
price of one item.

## Acceptance Criteria

- [ ] #1 "Знижка на другу одиницю" with 50 shows a real discount of 25%
- [ ] #2 "1+1" with a price of 80 UAH shows 50% and an actual price of 40 UAH per item
- [ ] #3 "Бонуси замість знижки" with 10 shows 9,1% and a note in Ukrainian that this holds only if all bonuses are spent
- [ ] #4 For "1+1", "2+1" and the second item choice the page says how many items must be bought to get the discount
- [ ] #5 `test/promotion-form.test.js` covers criteria 1 to 4 and `pnpm test` passes
