---
period: February to December 2026
role: Separated the app environments and built the release workflows
stack: [GitHub Actions, Fastlane, TestFlight, Firebase App Distribution]
result: Automated App Store submissions and test builds. The pipeline handled 130 deployments from March to December 2026.
---

## A staging build that took two developers

At 2:35 p.m. on January 23, a teammate asked for a staging build. I started it on my Mac. The disk filled up during the build, so I cleared Xcode’s DerivedData and tried again. The upload succeeded, but the tester couldn’t install the app because of a provisioning issue. At 3:31 p.m., another developer took over the build.

We already used Fastlane for archiving, uploads, and distribution. The work still depended on someone switching branches, having enough disk space, and keeping a development Mac available until the build finished.

## Choosing a trigger everyone could rely on

Requests often arrived separately. Someone would ask for a staging build, then another person would need a pre-production build an hour later. Moving Fastlane to a runner would free up my Mac, but the team would still have to request each build.

I chose App Store submission as the point when all three test environments should get the same code. First, I assigned a separate bundle ID to each environment so testers could install the builds side by side on one device.

## From one commit to four builds

I moved the Fastlane jobs to a self-hosted GitHub Actions runner and split the workflow into two stages.

| Stage | What happens |
| --- | --- |
| App Store review | A merge to main creates the version tag and submits the production build for review. |
| Test distribution | The runner archives Develop, Staging, and Pre-Production in sequence from the same commit. It distributes builds through TestFlight and Firebase App Distribution and uploads debug symbols. |

The workflow posts progress in a single Slack thread. I later switched to timestamp-based build numbers and used Fastlane Match to manage signing certificates.

## What changed for the team

For version 2.161.0, the workflow started at 7:08 and finished at 8:35. The runner spent 87 minutes on submission and distribution. Developers could keep working on their own branches throughout that time.

Testers could compare builds from the same revision on one phone. They also needed fewer follow-up requests to get a different environment.

From the first live run on March 23 through December 28, the pipeline handled 46 releases and 84 on-demand test builds. On-demand builds were counted from July.

## Freeing the build machine during uploads

The build machine stayed busy while each build uploaded, so the next build had to wait. On December 23, I moved uploads to a separate runner. I also removed the unused Develop distribution and the TestFlight upload. A release now goes to App Store review, then to Staging and Pre-Production through Firebase.

The median time an on-demand build held the build machine fell from 20 minutes 50 seconds (five builds) to 11 minutes 36 seconds (three builds). The second sample is small, and dropping the TestFlight upload accounts for some of the difference.
