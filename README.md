# Synz.dev

[Synz.dev](https://deyv.codes/) is an Astro, React and TypeScript portfolio. The homepage uses a bento layout.

## Run locally

Use Node.js 24 and npm. Run `npm ci` and `npm run dev`. Astro prints the local address. Run `npm run lint` to check the source and `npm run build` to type-check and write the static site to `dist/`. Run `npm run preview` to serve the build.

Run `npm run test:visitors` to test IP deduplication, storage and the 60-second activity window. Run `npm run bento:serve` to build the site and serve it on port 5194.

## Homepage

The bottom navigation switches between Overview, Projects and Activity. The header opens notifications and Theme Studio. Theme and read state stay in browser storage. Project art and stack labels live in [ProjectPixels.tsx](src/bento/ProjectPixels.tsx).

GitHub activity for [synzsei](https://github.com/synzsei) loads on each page load. The browser asks GitHub's API for the profile and recent events. The contribution calendar isn't in the public API, so the [contributions function](netlify/functions/contributions.mjs) reads it from GitHub at `/api/bento/contributions` and Netlify caches it for ten minutes. No GitHub credentials are needed. The displayed date is the final day in the calendar.

If a request fails, that part of the page uses the [saved copy](src/bento/bento-data.json). Run `npm run refresh:github` and commit the resulting JSON to update it. Run `npm run test:github` to test the calendar, streak and notification logic.

The page opens as a deck of cards that spreads into the grid. [deal.ts](src/bento/deal.ts) holds the timing. It is skipped when motion is off or the system asks for reduced motion.

## Projects

The portfolio lists every public repository on the GitHub account, newest first, followed by earlier work that isn't on the account. The browser asks GitHub for the list on each page load, so a new repository appears without a deploy. Forks and this repository are left out. If GitHub can't be reached, the site shows the list saved in [repos.json](src/data/repos.json), which `npm run refresh:github` also updates.

A new repository uses its GitHub name, description, website, main language and topics. To write your own text and choose a color for it, add an entry with its `repo` name to [portfolio.ts](src/data/portfolio.ts). Run `npm run test:projects` to test the ordering and fallbacks.

## Hosting and visitor counts

Netlify builds the site into `dist/` and serves the [visitor function](netlify/functions/visitors.mjs) at `/api/bento/visitors`. Visible homepage tabs check in every 20 seconds. A visitor is a unique IP address since tracking began. An IP is online if it checked in during the last 60 seconds. People sharing an address count together, and changing networks can count someone twice.

The function uses the platform-provided address and stores a keyed digest and last-seen time for each address in a site-wide Netlify Blobs record. The endpoint returns only totals. The record grows with unique traffic and is intended for a personal portfolio. Local Astro development and build previews use separate SQLite files in `~/.synz-bento`. Set `BENTO_DATA_DIR` to change the local storage location. Static hosting without the function cannot provide the count.

## Personalize

Edit [portfolio.ts](src/data/portfolio.ts) to update the profile, projects, technologies and work history. Replace [my-cv.pdf](public/my-cv.pdf) to update the résumé. Edit [index.astro](src/pages/index.astro) to change the site metadata.

Project covers are procedural illustrations. Brand marks come from Simple Icons and interface icons from Lucide. Inter is served locally through Fontsource.

## Writing blog posts

Edit Markdown in `src/content/blog/` or use the optional [Pages CMS editor](https://app.pagescms.org/). After pushing `.pages.yml`, sign in with GitHub and grant the editor access to this repository. Open the branch you want to edit, select **Blog posts**, and create an entry. The editor commits changes to that branch.

Use the first post as a template. Upload covers to `public/uploads/` and use a path such as `/uploads/packing-cubes.webp`. The filename sets the article URL, so keep it stable after publishing. The site derives categories, latest posts and estimated reading times from published entries.

Keep Draft on while writing. Turn it off to include the post in the next build. The date controls display and ordering only. To preview locally, run `npm run dev` with Draft off locally and visit `/blog/`. Draft files committed to a public repository remain visible on GitHub.

## Search and sharing

Use the [SEO checklist and prioritized backlog](docs/seo-checklist.md) for new tools, blog posts and weekly traffic reviews.

Run `npm run build && npm run test:seo` to check the generated pages, sitemap, robots.txt and preview images. The production origin defaults to `https://deyv.codes`. To test another domain, export `SITE_URL` before both commands. Submit `/sitemap-index.xml` to Search Console after deployment.

Use `src/components/Page.astro` with `kind="WebApplication"` for new tools. Supply a title, description, preview image path and alt text. Blog posts inherit metadata from their Markdown frontmatter. Drafts have no generated page or sitemap entry. Keep preset links on the tool route with query parameters so they share one canonical URL.

## GA4 and affiliate clicks

The public GA4 stream ID is set as `PUBLIC_GA_MEASUREMENT_ID` under `[context.production.environment]` in `netlify.toml`. Rebuild after changing it. Leave it unset in previews. Development and builds without an ID have no consent prompt or Google tag. This is separate from the portfolio visitor counter.

In GA4 enhanced measurement, disable outbound clicks and history-based page changes to avoid reporting clicks twice or treating bag changes as page views. After opt-in the Google tag sends its default page view. The planner adds two events.

| Event | Action | Event parameters |
| --- | --- | --- |
| `view_packing_plan` | Open a valid packing plan | `tool_id`, `bag_type` |
| `affiliate_click` | Activate an Amazon result link | `tool_id`, `bag_type`, `product_id`, `merchant` |

Register the four parameters as event-scoped custom dimensions in GA4 for reporting. Count only `affiliate_click` for Amazon referrals. The product ID identifies the recommended set, not a purchased item. Check orders and commissions in Amazon Associates.

For a smoke test, decline cookies and confirm that Google Tag Manager never loads. Use Cookie settings to allow analytics, then open the planner and check Realtime for the plan event. Test link clicks locally with Google and Amazon requests intercepted. Inspect `window.dataLayer` for one event per activation. Confirm that changing the bag or clicking manufacturer links does not emit affiliate events.
