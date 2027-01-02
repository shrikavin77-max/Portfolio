# Platinum release candidate

Proposed annotated tag **v3.2.0-rc.1** on the approved, tested commit. No tag or release has been published.

1. Check out the reviewed SHA. Run npm ci, npm audit, npm run lint, npm run typecheck, npm test and npm run build. Retain dist and record its source SHA.
2. Install the Playwright engines as documented in README. Run npm run browser, npm run cross and npm run release-check. Confirm all PR checks on the exact SHA. Review the mobile audits and desktop and mobile recordings.
3. Before approval, complete CONTENT_REQUIRED.md, test real phones, print the profile, inspect social previews and verify the production hostname, Pages source and currently deployed revision. A project-level robots.txt cannot control the host root.
4. Only after approval, create the proposed tag and publish the validated dist artifact through the approved Pages process. Check /Portfolio/, a direct case fragment, PDF, CSS, worker, WebGL and contact links after publication.

## Rollback

Before publication preserve the previous successful Pages artifact, deployment ID, source commit, lockfile and domain configuration. If public smoke checks fail, restore that artifact through the same approved publisher. If unavailable, rebuild its exact source in a separate clean checkout using its lockfile and the recorded Node version. Verify the restored entry, hashed assets, case links and PDF. Do not reset main or assume the V3.1 development baseline was deployed. Record the failure and reopen review before retrying.
