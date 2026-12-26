# SEO checklist and backlog

Last reviewed 2026-12-27 for [deyv.codes](https://deyv.codes/).

**Start with the [Packing Cube Planner](https://deyv.codes/tools/packing-cube-fit/).** Promote the existing tool while checking whether Google can find it. Custom reports can wait. Check off a backlog item when its result is recorded in the review log.

## Launch baseline

- [x] Verified domain ownership in Google Search Console and submitted the [sitemap index](https://deyv.codes/sitemap-index.xml).
- [x] Checked [robots.txt](https://deyv.codes/robots.txt), the sitemap and all five published pages on production. The bag presets share the planner canonical URL.
- [x] Deployed shared metadata, social previews and JSON-LD in `c0d9f8e`.
- [x] Deployed opt-in GA4 tracking in `10e05e4`. Browser checks intercepted outgoing page views, packing plans and affiliate clicks. GA4 receipt still needs confirmation.

## Prioritized backlog

### Now — reach travelers and verify discovery

- [ ] **02 · Launch one demonstration.** Show the same carry-on with and without shoes, then show the change in cube fit. Link to the planner where permitted. Record the post URL, date and campaign link. Example [Instagram campaign link](https://deyv.codes/tools/packing-cube-fit/?utm_source=instagram&utm_medium=social&utm_campaign=packing_fit&utm_content=shoes_demo). Change the source and content for each placement.
- [ ] **03 · Check indexing.** In [Search Console](https://search.google.com/search-console/), record the sitemap status and discovered URL count. Use URL Inspection on the planner and [carry-on guide](https://deyv.codes/blog/packing-cubes-carry-on/). Record indexing status and Google's selected canonical if available. For an excluded URL, record the reason and next action.
- [ ] **04 · Confirm measurement.** In [GA4](https://analytics.google.com/), confirm a consenting visit and `view_packing_plan` in Realtime. Verify `affiliate_click` appears under Key events and record the first genuine referral when available. Leave its monetary value unset.

### Next — improve content using evidence

- [ ] **05 · Choose the next article.** Review actual Search Console queries and audience questions. Compare “What size packing cubes fit a backpack?” with “Do compression cubes save space in a carry-on?” Treat these as ideas until validated. Record one distinct query, the evidence and the target page. Update the existing guide if it already answers that question.
- [ ] **06 · Publish and distribute.** Use the checklist below for the selected page. Add a worked example with measured dimensions, a visual and a relevant planner link. Record the live URL and one distribution channel.
- [ ] **07 · Check mobile usability.** Test the planner and guide on a small screen. Record loading, layout shifts and whether consent controls obscure the planner. Prioritize any issue that blocks a plan or referral.

### Later — when there is a reason

- [ ] **08 · Compare referrals.** When a decision depends on product, bag or tool, register the relevant event-scoped GA4 dimensions from the [tracking notes](../README.md#ga4-and-affiliate-clicks). Check the resulting breakdown against incoming events.
- [ ] **09 · Prepare a domain move.** Once a new domain is chosen, map each blog and tool URL to its new destination. Keep the portfolio on deyv.codes. Test the new build origin, redirects, internal links, canonicals, previews and sitemap. Verify the new Search Console property and update Amazon's website list before launch.

## Checklist for each tool or article

Copy this section into the page's work item. Mark irrelevant steps as N/A.

- [ ] Identify one reader question and the action the page should help them take. Check for overlap with published pages.
- [ ] Choose a stable, descriptive URL, unique title, clear H1 and accurate description. Include a useful answer or example in the initial HTML.
- [ ] **Tool** — use [Page.astro](../src/components/Page.astro) with `kind="WebApplication"`, a preview and alt text. Add it to the [tools directory](../src/tools/directory.ts). Check that preset URLs keep one canonical.
- [ ] **Article** — add Markdown in [the blog collection](../src/content/blog/) with date, category, excerpt, cover and alt text. Verify facts, link sources and turn off draft mode only when ready.
- [ ] Link from a relevant existing page. Test links between the guide and tool. Check affiliate destinations, tracking IDs, `rel="sponsored"` and visible disclosures near buttons.
- [ ] Run `npm run build && npm run test:seo && npm run lint`. Check headings, mobile controls, preview crops and structured data accuracy manually.
- [ ] After deployment, verify HTTP 200, canonical, image and sitemap entry on production. Confirm draft and query URLs are absent from the sitemap. Inspect the new URL in Search Console.
- [ ] Share the page, record the placement and set a review date.

## Weekly review

Compare the last seven complete days with the previous seven. Use Search Console for search impressions, clicks and queries. Use GA4 for measured sessions, plan opens and affiliate clicks by landing page and source. Consent affects GA4 coverage. Use Amazon Associates for orders and commissions. The shared `deyvtools-20` tag alone cannot attribute an order to a specific post.

If impressions grow but clicks lag, review the title against the queries. If visitors arrive but rarely open a plan, test the form on mobile. If plans get opened but referrals are scarce, check recommendation relevance and whether a fitting set was available. Change one thing per review.

### Review log

Record missing data as unknown. Add one row per review.

| Date | Page or issue | Evidence | Decision and next check |
| --- | --- | --- | --- |
| 2026-12-27 | Launch baseline | Five live pages checked, sitemap submission reported | Check indexing and GA4 receipt alongside the first promotion |
