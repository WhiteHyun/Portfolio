---
period: April to July 2026
role: Investigated session failures, implemented the shared actor, and handled the rollback and relaunch
stack: [Swift Concurrency, Alamofire, Crashlytics]
result: Weekly iOS authorization failures fell from 394 before the relaunch to 42 in week nine.
---

## A guest token and a signed-in user ID

In May 2025, customers reported 401 and 403 errors while ordering. I found a guest token and a signed-in user ID in the same session. I couldn’t establish how the app got into that state.

In April 2026, weekly server reports gave me another way to investigate. In one week, roughly three quarters of the failed requests carried no token. Most of the remainder used a guest token for an endpoint that required a signed-in user.

At launch, the guest sign-in flow cleared the previous session before it acquired a new token. Requests made in that interval could leave without an authorization header.

I also suspected a late response could restore a user ID after the app had switched to a guest session. Sign-out cleared the analytics context I needed to confirm that sequence. I used [Lens](/en/projects/#lens) to simulate the inconsistent state and test how the app handled it. The sequence that originally produced it remained a hypothesis.

## One decision for two networking stacks

Moving everything to the newer networking stack would have been expensive, and cart requests already failed on that stack. Looking up permissions on the server before every call would add latency and another point of failure.

Instead, I made each request declare what kind of session it needed. Both networking stacks consulted the same Swift actor, `AuthSessionGate`.

| Request policy | Behavior before sending |
| --- | --- |
| Legacy | Preserve existing behavior while migrating endpoints in stages |
| Access token required | Accept a valid guest or signed-in token |
| Signed-in session required | Stop locally if the session is a guest |

The actor kept a reference to the refresh task. Concurrent requests could await the same result. I kept recovery after a 401 separate from ordinary request preparation so the app wouldn’t reuse a token the server had just rejected.

## What I missed in the first release

After version 2.142.0 shipped, a successful refresh could sign people out. I rolled back the change the next day.

The refresh response omitted the user ID. The older stack checked the locally stored ID, while the newer one interpreted the missing field as a switch to a guest account. Sharing the refresh task still left two ways to interpret its result.

For version 2.144.0, I made both stacks use the local ID and limited the switch to guest mode to a 401 on refresh. I also ignored late user responses after that switch, recorded them in Crashlytics, and added seven regression tests.

## What the weekly counts show

| Observation | iOS authorization failures |
| --- | ---: |
| Week before the June 29 relaunch | 394 |
| Week two | 202 |
| Week nine | 42 |
| December 7–13 | 199 |

These counts include requests from different app versions. Some failures I sampled came from older builds or unrelated problems such as empty path parameters. I asked for the app version to be included in future reports. Without that breakdown and total request volume, I can’t attribute every change to the release or estimate a long-term failure rate.
