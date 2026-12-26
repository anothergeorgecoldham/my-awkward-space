# Security and maintenance review

## Dependency refresh, 26 December 2026

The current update uses Astro 7.5.3 and Vite 8.4.6. Removing Tailwind Typography also removes the need for its parser override. The scoped SVGO overrides remain in place. A clean install with lifecycle scripts disabled, npm audit (zero findings) and the production build passed locally. The report below describes the earlier revision and its historical findings.

## Archived review

Review date: 2026-12-05

Reviewed branch: `main`

Reviewed revision: `a455dc195b952529f7a10767b1ab36bcd20e13e1`

## Summary

The committed Astro and Vite versions match published security advisories.
When this report branch was pushed, GitHub reported 18 vulnerabilities on the
default branch: 7 high, 9 moderate, and 2 low. Individual alert details were not
accessible, so the four advisory matches below are not an exhaustive alert list.
No exploitable vulnerability in the deployed static site was confirmed.
Severity reflects each advisory, not demonstrated production exposure.
Confidence scores describe the dependency finding, not exploitability.

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH | package-lock.json | 4587-4588 | Vite-associated Windows editor command injection | 8/10 |
| 2 | 🟡 MEDIUM | package-lock.json | 4587-4588 | Vite development server can expose files outside allowed paths | 9/10 |
| 3 | 🟡 MEDIUM | package-lock.json | 1995-1996 | Astro Node SSR image endpoint can read sibling-directory files | 9/10 |
| 4 | ⚪ LOW | package-lock.json | 1995-1996 | Astro dynamic-tag attribute injection can cause XSS | 9/10 |

Line references refer to the reviewed revision.

## Findings and remediation

### 1. Windows editor command injection

- Advisory: [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm).
- Locked dependency: `vite@8.3.0`; affected Vite range: `>=8.3.0, <=8.3.2`.
- The advisory concerns `launch-editor` and also explicitly lists affected Vite versions.
  On Windows, a crafted file argument bypasses an existence check. Combined with
  the escaping issue described in
  [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv),
  this can lead to OS command injection.
- Windows editor integration and attacker control of its file argument were not
  established for this project. This is not a confirmed deployed-site exploit.
- Remediation: update Vite to at least `8.3.3` on the current release line.

### 2. Vite development-server file access

- Advisory: [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22).
- Locked dependency: `vite@8.3.0`; affected Vite range: `>=8.3.0, <=8.3.2`.
- On non-Windows machines, particular project/system path arrangements can allow
  the development server to serve files outside `server.fs.allow`.
- An exposed development server and the required path conditions were not
  established. Netlify is configured to publish built files from `dist`, rather
  than run a Vite development server (`netlify.toml:2-4`).
- Remediation: update Vite to at least `8.3.3` on the current release line.

### 3. Astro Node SSR image-endpoint file access

- Advisory: [GHSA-r3h5-4585-7x3w](https://github.com/advisories/GHSA-r3h5-4585-7x3w).
- Locked dependency: `astro@7.3.4`; affected Astro range: `>=5.14.3, <=7.4.6`.
- In the affected Node SSR configuration, the image endpoint can read files from
  a case-variant sibling of the output directory on case-sensitive filesystems.
- This repository publishes a static build and does not declare `@astrojs/node`
  in `package.json`. The vulnerable SSR deployment condition was not established.
- Remediation: update Astro to at least `7.4.7` on the current release line.

### 4. Astro dynamic-tag XSS

- Advisory: [GHSA-mh32-jxcr-mh9f](https://github.com/advisories/GHSA-mh32-jxcr-mh9f).
- Locked dependency: `astro@7.3.4`; affected Astro range: `<=7.4.4`.
- Attacker-controlled dynamic tag names can inject attributes and cause XSS.
  Such a data flow was not established in the site.
- Remediation: this advisory is fixed in `7.4.5`; use at least `7.4.7` to address
  both Astro findings above.

Update `package.json` and `package-lock.json` together, selecting compatible
patched releases. These minimum versions are not a claim about the latest
available release. After dependency changes, run a clean install and
`npm run build`, then verify a Netlify preview before deployment.

## Dependabot and maintenance

Seven open Dependabot PRs target versions already met or exceeded by the reviewed
lockfile. Confirm the individual fixes remain covered, then close superseded PRs
rather than merge their older branches blindly:

| Pull request | Dependency | Proposed version | Reviewed locked version |
|--------------|------------|------------------|-------------------------|
| [#12](https://github.com/anothergeorgecoldham/my-awkward-space/pull/12) | h3 | 1.15.9 | 1.15.11 |
| [#13](https://github.com/anothergeorgecoldham/my-awkward-space/pull/13) | smol-toml | 1.6.1 | 1.9.0 |
| [#14](https://github.com/anothergeorgecoldham/my-awkward-space/pull/14) | picomatch | 4.0.4 / 2.3.2 | 4.0.7 / 2.3.2 |
| [#16](https://github.com/anothergeorgecoldham/my-awkward-space/pull/16) | defu | 6.1.6 | 6.1.7 |
| [#17](https://github.com/anothergeorgecoldham/my-awkward-space/pull/17) | Vite | 6.4.2 | 8.3.0 |
| [#19](https://github.com/anothergeorgecoldham/my-awkward-space/pull/19) | Astro | 6.1.10 | 7.3.4 |
| [#20](https://github.com/anothergeorgecoldham/my-awkward-space/pull/20) | devalue | 5.8.1 | 5.9.4 |

Additional recommendations, not confirmed vulnerabilities:

- Add scheduled npm version updates in `.github/dependabot.yml`; no such file
  exists at the reviewed revision.
- Add a lightweight pull-request build check; no repository-defined GitHub
  Actions workflow is present. This does not establish whether external Netlify
  checks are configured.
- Remove or refresh the October 3, 2026 event still configured as upcoming
  (`src/config/content.ts:30-37`, `src/pages/index.astro:16`).
- Review the pinned Node `22.23.2` build runtime for supported security patches
  (`netlify.toml:6-7`). Its latest-patch status was not verified.

## Remediation update

The follow-up maintenance changes update Astro to `7.4.14`, Vite to `8.4.1`,
Sharp to `0.35.6` in the lockfile, and Netlify's Node runtime to `22.23.5`.
An override replaces typography's pinned `postcss-selector-parser@6.0.10`
with the compatible patched `6.1.5` release. The resulting clean install on
Node `22.23.5` reports zero vulnerabilities with `npm audit --audit-level=low`.
This audit result does not establish that every GitHub Dependabot alert has
closed or that no undisclosed vulnerabilities exist.

Weekly Dependabot updates and a clean-install/audit/build workflow are added.
The expired upcoming event is hidden by setting `homeContent.upcomingTalk` to
`null`.

Local production-build validation is blocked by DNS resolution of Sessionize,
the speaking page's existing build-time content source. The GitHub-hosted
[Build run](https://github.com/anothergeorgecoldham/my-awkward-space/actions/runs/47482224092)
passed its clean install, audit, full production build, and artifact upload.
Netlify reported a successful deploy preview for the same application changes.

The hosted production artifact was downloaded and served locally for browser
checks. All 16 tested page URLs and 14 local assets passed. Article navigation,
desktop/mobile layouts, light/dark theme persistence, mobile-menu keyboard
handling, speaking biography/topics, expired-event removal, and 404 handling
passed. The only browser console error was the deliberately requested missing
URL; no application console errors were observed.

Netlify's dashboard, preview, and production URLs cannot be resolved from this
environment, so direct live-host browser checks remain unverified. The repository
owner explicitly authorized merging and deployment using the passing hosted
build, local browser checks of that artifact, and Netlify preview checks.

## Original assessment scope and limitations

This was a read-only assessment of repository source/configuration, committed
dependency versions, open Dependabot PRs, and public GitHub advisories.

- The repository Dependabot alerts endpoint returned HTTP 403. GitHub's push
  response reported the aggregate count above, but individual alert packages,
  statuses, and dismissals could not be inspected.
- The advisory check covered the principal framework and historical Dependabot
  dependencies, not every transitive package.
- No dependencies were installed, repository code executed, or deployed-site
  penetration testing performed.
- The original assessment did not change dependencies, deployment
  configuration, site content, or pull-request states. Follow-up remediation
  is tracked separately above.
