---
period: September 2026
role: Reproduced the failure, fixed the test target, and reviewed the affected tests
stack: [Swift Testing, TCA, Tuist, Swift Package Manager]
result: Staging builds now report failed TCA assertions. I corrected 28 tests without relaxing their checks.
---

## A mismatch in the log, a pass in the test runner

While adding [dessert recommendations](/en/experience/passorder/cart-rules/) to the cart, I saw two different answers to the same question. The Composable Architecture’s `TestStore` showed a difference between the expected and actual cart state. Swift Testing marked the test as passed.

I wrote a small test with an expectation I knew was wrong. It passed too. That gave me a way to investigate the test runner without changing the cart code.

## How a failure got lost

I followed the mismatch from `TestStore` into IssueReporting, the library that tells the test runner about a failed check. It used a support module to detect Swift Testing. Our app’s test target didn’t link that module.

There was a second way to detect Swift Testing, but it depended on the `DEBUG` flag. Our Staging configuration built the Swift package without that flag. With both paths unavailable, IssueReporting treated the test as an XCTest case. The mismatch reached the console, but Swift Testing never received the failure.

## The first useful result was a failing test

I linked `IssueReportingTestSupport` directly to the app’s test target in Tuist. Then I reran the deliberately broken test **without changing its expectation**. This time it failed.

The full run exposed 25 failing tests. I checked each one against the current app behavior. Some payment tests skipped an action the app received after selecting a payment method. Other tests still expected an earlier version of the message shown after reporting a story.

## Keeping the checks strict

I could have disabled exhaustive action checking, but then a future change could introduce an unexpected action without anyone noticing. I added the missing actions in the order they arrived and updated the stale expectations.

Including related cases, I corrected **25 payment tests and 3 reporting tests**. The initial failure count and the number of tests I edited covered different sets. After removing the deliberately broken test, I ran the whole suite again. All 1,982 tests passed.
