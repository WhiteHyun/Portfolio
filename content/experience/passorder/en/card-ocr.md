---
period: Shipped in December 2025
role: Designed the scanner module and integrated it into the existing payment flows
stack: [SwiftUI, TCA, Vision, AVFoundation, UIKit]
result: One card scanner now serves the cart, reordering, and PassMoney, the app’s stored balance feature.
---

## Where to draw the module boundary

Our feature modules had grown dependent on each other’s implementations. The team brought them back into one app module and decided to extract smaller features where we could keep dependencies going in one direction.

Card scanning looked like a good candidate. Three payment flows needed a card number. None needed to know how the camera preview worked or how the app recognized digits. The scanner could do that work on the device without importing the app’s network services.

## Fitting SwiftUI into a UIKit checkout

I built the scanner as a SwiftUI feature using the Composable Architecture (TCA) and developed it in a standalone demo app. Two small adapters let me keep the existing navigation and camera code.

| Boundary | How I connected it |
| --- | --- |
| UIKit to SwiftUI | Each existing coordinator presents the scanner in a `UIHostingController`. |
| SwiftUI to the camera | A `UIViewRepresentable` wraps the existing AVFoundation preview. |

I used Vision to read the digits and a Luhn checksum to reject common recognition errors. In early tests, I checked that the scanner could read a card held horizontally or vertically. Passing the checksum only tells us that the digits are plausible.

## The dependency I almost put back

The first version needed no network calls. Then we added analytics. The service that sent events lived in the main app, which already imported the scanner. Importing the app from the scanner would create a cycle.

I defined a logging protocol in the scanner module. The app supplied an implementation that forwarded events to its existing service. That kept the scanner independent of the service while allowing the three payment flows to use the same implementation.

The change left navigation and the rest of checkout in UIKit. I could still launch the scanner on its own to work on recognition or the preview.
