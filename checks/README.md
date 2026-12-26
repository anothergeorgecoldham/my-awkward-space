# Website checks

With Node 22.23.5, npm, Python 3 and Bash installed, run `npm ci --ignore-scripts`, `npx --no-install playwright install chromium` and `npm run quality`. Set CHROME_PATH to use an existing Chromium executable.

The checks run Astro diagnostics, exercise publication fixtures if present, simulate a Sessionize outage, rebuild with live data, visit the generated pages with Chromium and axe, check internal links and run a mobile Lighthouse performance audit. The median of three mobile runs must reach 80. Inspect the metrics in the log or the local reports under node_modules/.cache if it fails. Run on a clean checkout since the publication test temporarily adds articles and rebuilds dist.

Run `node checks/headers.mjs https://your-preview-host` against a deployed preview. Without an argument this checks production. Preview verification runs in CI after the policy changes land. The preview hostname follows this repository's Netlify site name.
