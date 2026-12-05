# ISTM Landing Page — Memory

## Verified fixes

### Workflow suite is one install, twenty focused guides
- The product command is `npx @istmx/skills install istm-workflow`. It stands for the whole suite and is used on the suite page, every workflow guide page, and in the footer. Do not show per guide install commands.
- The cloned repo's `bin/cli.js` in this checkout only resolves individual names. The site follows the product owner's stated command; if the CLI changes, update `WORKFLOW_INSTALL_COMMAND` in `lib/workflow-catalog.ts` only.
- Site model: `/docs/istm-workflow` is a suite page with the original docs section sequence plus an Included Workflows list; each focused guide has its own `/docs/<name>` page with real content from `lib/workflow-catalog.ts`.

### Data source of truth
- `lib/workflow-catalog.ts` holds workflow copy distilled from each `SKILL.md` in the cloned repo (root workspace `skills/istm-workflow/`).
- `lib/skills-catalog.ts` merges those details into `WORKFLOW_SKILLS` and re-exports `WORKFLOW_PHASES`. Keep the directory, docs index, and guide pages reading from these constants so labels never drift.

### Editorial rendering rules confirmed here
- Keep the Aryan portfolio tokens: white canvas, `#171717` ink, `#3073f0` accent used sparingly, flat hairline surfaces.
- On desktop the margin note arrow belongs to the left of the note text; above the note it reads as floating over the paragraph.
- Avoid card grids for skill lists in this project. The editorial row list is the established vocabulary.
- Commands must remain selectable, so the command text is not wrapped in the copy button.

### Not found
- `app/not-found.tsx` is the custom 404 page. It uses the navbar, footer, cat doodle, and four start point links. Unmatched routes return HTTP 404 and render this page.

### Skill usage examples
- `lib/skill-usage.ts` holds 2-3 prompts for each of the 42 installable skills. `istm-workflow` is deliberately absent: it is an install command, not an invokable skill. The suite page explains installing once and invoking `/istm-<name>` guides.
- Usage examples render the `/skill-name` command and the prompt inline on one line.

### Removed files
- Old demo components, unused `components/ui` primitives (only `button.tsx` is used), the entire `features/landing/` tree, `lib/mdx.ts`, and `content/docs/*.mdx` were removed. Do not reintroduce them. This cleared all prior lint errors.

### Motion
- Do not reintroduce `whileInView`. Changelog and other products render statically; `pointer-highlight` uses `animate` on mount. GSAP ScrollTrigger code in `features/landing/` is not mounted by the current homepage.

### Scroll and navigation
- Lenis needs its stylesheet: `@import "lenis/dist/lenis.css"` in `app/globals.css`. Combined with `h-full` on html and `min-h-full` on body, the root scroller could not grow and pages felt stuck. Both height classes were removed and lerp raised from `0.08` to `0.14`.
- Changelog uses `SkillToc` for the same ON THIS PAGE active bar as docs. Its sidebar is visible from `md` up.

### Dev server
- Only one `next dev` process may own `.next`. Two concurrent servers produced transient `AnimatePresence is not defined`, `WORKFLOW_INSTALL is not defined`, and `EditorialFooter is not defined` errors plus 404 routes and invalid `.next/types/validator.ts`. Fix: stop the stale PID on port 3000, delete `.next`, restart a single server.

### Shared UI and footer
- `@istmx/ui` button replaces the old shadcn `components/ui/button.tsx`. It needs `--brand`, `--button-border`, `--button-border-hover`, `--button-surface-top`, `--button-surface-bottom`, `--effect-white-*`, and `--status-error-*` variables; these are defined in `app/globals.css` using the editorial tokens.
- `components/editorial-footer.tsx` (`DynamicFooter`) is the single footer for every route. `EditorialFooter` in `EditorialMarks.tsx` is no longer used by pages.
- `/skills` stays as the index and `/docs` as the detail pages. Do not remove either without asking again.
- The sponsor form uses the `@istmx/ui` Button primary variant. Its blue comes from the registry (`#3b82f6` to `#2563eb`); `--brand` in `globals.css` is set to `#2563eb` for its focus ring.
- `components/OtherProducts.tsx` is the landing section for IstmX UI (`https://ui.istmx.xyz`) and IstmX Interfaces (`https://interfaces-zeta.vercel.app/`). It uses editorial rows, not cards. IstmX UI is freemium, not open source. Its row doodles are stroke only; the cat links to `https://istmx.xyz` and has a paper tooltip.
- `app/changelog/page.tsx` and `lib/changelog.ts` hold four releases. The 3.0.1 entry states that all older versions are deprecated.
- Footer links use stroke only `Doodle` kinds defined in `EditorialMarks.tsx`. The love note uses `PaperHeartDoodle` colored by `--doodle-love` in `globals.css`. Contact address is `xparyan68@gmail.com` everywhere.

### Brand and metadata
- The product is IstmXSkills, authored by Aryan (istmx). Author portfolio: `https://www.istmx.xyz/`; skills site: `https://skills.istmx.xyz`. The old `istmx.dpdns.org` URL is gone from sitemap and robots.
- `llms.txt` is the LLM context file (renamed from `lmm.txt`). It contains no UI claims.
- Navbar uses Tabler `IconBrandGithub`; the mobile hamburger menu uses doodles for internal links. Focus lands in the panel only at mobile widths where the panel is displayed.

## Known issues (pre-existing, not introduced here)
- `npm run lint` reports errors in untouched Aceternity UI files: `components/ui/card-stack.tsx`, `following-pointer.tsx`, `glowing-effect.tsx`, `pointer-highlight.tsx`, plus unescaped apostrophes in `features/landing/ui/FeaturesGrid.tsx` and `SystemDesign.tsx`. `npx tsc --noEmit` passes.
- The in-app browser denies the modern Clipboard API, but `lib/copy-text.ts` falls back to a hidden textarea and `execCommand("copy")`, which succeeds there. Verified label changes to Copied and the live region announces it.
