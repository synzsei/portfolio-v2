# Synz Tools design system

Use the Packing Cube Planner at /tools/packing-cube-fit/ as the reference implementation. The original study lives on prototype/tools-design at f9bbdfb.

## Page boundaries

Use SectionHeader on Blog, Tools and individual tools. Keep the portfolio homepage independent. Section.astro gives both index pages a neutral canvas (#f7f7f5), charcoal text and a slate accent (#414955). Blog always opens with those defaults. Keep product palettes, images and motion inside the current tool. Never save a scene to global state or browser storage.

## Layout

- Anchor the navigation to the top center. Use inward curved shoulders, rounded lower corners, the Synz disclosure button, section links, optional tool actions and the Portfolio link. Use the rainbow ring only for Portfolio. Collapse horizontally on desktop and open downward at 840px and below. Support Escape, keyboard focus and touch.
- Apply `.section-content` from `src/components/section-layout.css` to the main container on Blog, Tools and every individual tool. It centers content with 5vw gutters per side and a 1680px maximum width. Keep blog paragraphs left-aligned within that container and limit line length to 68ch.
- On a tool page place the title, a two-line explanation and the product preview on the left. Use a 365–475px column on the right for controls, a live summary and one primary action. Stack the preview above controls at 900px and below.
- Use locally hosted Inter Variable. Set the main heading at 38–74px on desktop and 28–40px on mobile, weight 530 and tight tracking. Use 15px panel headings and 14px body controls. Pair Lucide icons with visible labels.
- Use translucent light panels with 22px corners, 16px backdrop blur and subtle borders. Group related choices on one row with a sliding 14px-radius selection. Keep the unit inside each number field. Focus the full field with a 2px accent outline. Use a 50px tall pill for the primary action.

## Product themes

Choose an accent from the object and a related landscape for each scene. Set --accent and --scene locally. Derive --ink from 42% accent mixed with near-black, --soft from 7% accent on white and --selected from 15%. Keep text legible over the scenery with a light wash. The header uses a darker mix of the same accent.

| Product | Accent | Background |
| --- | --- | --- |
| Backpack | #40592d | Misty forest |
| Carry-on | #974921 | Sand dunes |
| Checked | #853850 | Paris rooftops |

## Feedback and motion

Crossfade scenes over 650ms with a slower pan. Slide and fade the product in the direction of selection over 780ms. Float the selected image by 1.2% over six seconds. Move selection highlights over 380ms. Respect reduced motion for all of these effects and the header. Keep labels, inputs and reading surfaces stable.

Use realistic unbranded AI concept renders for the hero and directory. Label the example clearly. Keep illustrative objects distinct from the products being compared. Use a scaled diagram for calculated results with a matching text list. Label example measurements, show units and explain limits. Keep incomplete input, no fit, tight fit and partial fit distinct. Link to manufacturer measurements. Never use commission to rank a fit.

## Product results

Use src/tools/ProductCard.tsx for each generated product result. Show a descriptive name, fit count or verdict, illustration, labeled measurements with units and a source when available. Give each product its own preview. Keep previews comparable by using a common scale. Match any numbered diagram to the item rows with both numbers and color. Show omitted pieces explicitly. Use the same visual treatment for user-entered items. Make the result readable without opening extra disclosures.

## Tools directory

Register each tool in src/tools/directory.ts. Use a 1350 × 888 browser screenshot of the working page, with reduced motion enabled and images loaded. Store it as WebP in src/tools/previews. Keep the full width visible and fade into the caption color. Use a larger first tile, two stacked neighbors and a single column on phones. Label presets separately and link to their specific starting state. Keep bookmarks local to the browser. Provide search, category filters, featured order, alphabetical sorting and a way to reset empty results.

## Blog

Use the neutral section canvas and shared margins. Give the first visible post a full-width cover tile in the feed. Place subsequent posts in paired tiles. Overlay the category, article type, publication date, reading time, title and excerpt on a darkened cover. Show categories and the four newest published entries in separate right-hand panels. Move them below the feed at 900px. Keep article paragraphs within 68ch and use the full article column for cover images.
