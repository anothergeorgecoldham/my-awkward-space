# My Awkward Space

A simple blog website built with Astro, featuring blog posts, an about page, and social links.

## 🚀 Project Structure

```
/
├── public/
├── src/
│   ├── content/
│   │   └── blog/          # Blog post markdown files
│   ├── layouts/
│   │   └── Layout.astro   # Main layout component
│   └── pages/
│       ├── blog/
│       │   └── [slug].astro  # Dynamic blog post pages
│       ├── index.astro       # Home page (blog listing)
│       ├── about.astro       # About Me page
│       ├── links.astro       # Social Links page
│       └── 404.astro         # 404 page
├── astro.config.mjs       # Astro configuration
└── package.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |

## Maintenance

Dependabot checks npm packages and GitHub Actions weekly. Patch and minor npm
updates are grouped; major updates remain separate. Pull requests and pushes to
`main` run a clean install, dependency audit, and production build on Node
22.23.5, matching the Netlify build runtime. Successful builds retain the
`production-site` artifact for seven days for preview testing.

Typography's selector parser is overridden to the patched, compatible `6.1.5`
release because the plugin pins an affected version. Remove the override when
the plugin adopts a patched parser.

See the Speaking page section for how to manage upcoming talks.

## 📝 Adding New Blog Posts

To add a new blog post:

1. Create a new `.md` file in `src/content/blog/`
2. Add frontmatter with a title, date, draft flag and description:

```markdown
---
title: "Your Post Title"
date: "2024-01-30"
draft: false
description: "A short description"
---

# Your Post Title

Your content here...
```

3. Set `draft: true` while writing. Only an explicit `draft: false` releases the post on the first build on or after its date in Perth. Rebuild to release scheduled posts. Recent articles appear on the homepage. Source files remain public.

## 🌐 Deploying to Netlify

### Option 1: Via Netlify Dashboard

1. Push your code to GitHub
2. Log in to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select this repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click "Deploy site"

### Option 2: Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## ✏️ Customization

- **Update social links:** Edit `src/pages/links.astro`
- **Edit about page:** Edit `src/pages/about.astro`
- **Change styling:** Modify the `<style>` section in `src/layouts/Layout.astro`
- **Update site URL:** Edit `astro.config.mjs` after deployment

## 📦 What's Included

- ✅ Home page with blog post listing
- ✅ Individual blog post pages
- ✅ About Me page
- ✅ Links page for social platforms
- ✅ Responsive design
- ✅ Simple, clean styling
- ✅ Netlify deployment ready

## Speaking page

The static build reads talk titles and descriptions from Sessionize. To refresh
the offline copy after publishing new sessions, run this from the repository
root and review the diff before committing.

```sh
curl -fsS https://sessionize.com/api/speaker/json/d4m9fc7xg4 | node -e '
  const fs = require("node:fs");
  const sessions = JSON.parse(fs.readFileSync(0, "utf8")).sessions
    .map(({id, title, description}) => ({id, title, description}));
  if (sessions.length) fs.writeFileSync("src/data/sessions.json", JSON.stringify(sessions, null, 2) + "\n");
'
```

Edit biographies, session groupings, audience guidance and recent appearances in
`src/config/speaking.ts`. Unassigned sessions appear under Additional talks.
Only add verified public bookings to `confirmed` in `src/config/content.ts`.
Home and Speaking select the next date at build time. Rebuild after an event.
Sessionize event records can include submissions.

The SVGO overrides use newer major versions of css-select and css-what.
Remove them when upstream supports the patched dependency tree and confirm
with `npm ci`, `npm audit` and `npm run build`.

## Publishing and discovery

The RSS feed at `/rss.xml` and sitemap at `/sitemap.xml` use the same published
article list as the blog. Add new static routes to `src/pages/sitemap.xml.ts`.
Check the feed and sitemap after changing slugs. The speaker social card is
`public/assets/images/speaking.jpg`. Update it when the headline changes.
