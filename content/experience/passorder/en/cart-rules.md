---
period: September 2026
role: Built the iOS recommendation flow, extracted cart rules, and instrumented the experiment
stack: [Swift, TCA, UIKit, Swift Testing]
result: The item detail screen and both recommendation surfaces now use the same rules for discounts, quantities, and options.
---

## How many lines should three coffees take?

A customer adds three identical coffees. A promotion discounts one of them. The cart needs **two lines** so it can track the discounted coffee separately from the other two.

At PassOrder, the item detail screen already handled that split. When we added dessert recommendations, customers could also add an item directly from the menu or from the cart itself. If each screen calculated its own discounts, a future promotion change could give the same customer two different prices.

## Capturing the rules before moving them

I wrote characterization tests around the existing item detail screen. Each test selected a quantity, added the item, and inspected the cart the app asked to save. That let me change the implementation while keeping the expected result fixed.

| Customer action | Expected cart |
| --- | --- |
| Add three coffees with a discount on one | One discounted coffee and two at full price, on separate lines |
| Add one coffee under the same promotion | One discounted line |
| Add three coffees without a promotion | One line with a quantity of three |
| Add a regular item with options matching an existing line | Increase the quantity on that line |

## What belongs in the shared code?

I moved discount allocation, quantity splitting, and option matching into one add-to-cart operation. All three screens pass it the selected item and options.

The experiment needed to distinguish between a recommendation on the menu and one in the cart. I kept impression and tap tracking in the screens. Where someone saw a recommendation matters for analysis, but it shouldn’t change what they pay.

## A price can change between two taps

A promotion can change while the customer is looking at the menu. I added a price check just before saving the cart so the app could catch a change since the item first appeared.

This work also exposed a problem with the tests themselves. A state mismatch appeared in the log, yet the test passed. [Here’s how I traced the missing failure.](/en/experience/passorder/test-reliability/)
