# ISTM Landing Page - Progress Tracker

## Completed Work
- [x] Added a custom 404 page with the editorial layout, cat doodle, and start points for Home, Skills, Docs, and Changelog.
- [x] Removed 32 unused files: old demo components, unused UI primitives, the old features/landing tree, lib/mdx.ts, and the old MDX docs. Lint is now clean.
- [x] Workflow suite has no usage prompt because istm-workflow is an install command only. Individual guide pages use the suite install command and their own /skill usage prompts. Usage command and prompt now render on one line.
- [x] Added 2-3 concrete usage examples per skill (43 entries) in Examples & CLI, each showing /skill-name and a real prompt distilled from the cloned SKILL.md files.
- [x] llms.txt is served at /llms.txt with plain text, CORS, and a link tag; listed in robots and sitemap.
- [x] Renamed lmm.txt to llms.txt.
- [x] Rebranded metadata to IstmXSkills: layout, home, skills, docs, changelog, sponsor, sitemap, robots, and package keywords. Author points to https://www.istmx.xyz/ and the skills site is https://skills.istmx.xyz. Added the istmxskills keyword and removed UI keywords and UI claims.
- [x] Navbar uses IconBrandGithub again; added an accessible hamburger menu for small screens with focus on open, Escape to close, and doodle icons on the mobile links.
- [x] Updated the contact email to xparyan68@gmail.com in the footer, sponsor form, and package metadata.
- [x] Footer: every link now has a stroke only doodle icon, plus a boy face doodle, a red paper heart doodle, and "love you ~aryan". Increased spacing around the install command and links and centred the command with wrapping support.
- [x] Removed all `whileInView` scroll triggered animations. Changelog releases and other product rows now render statically; pointer highlight animates on mount instead of on scroll.
- [x] Added /changelog with four releases (3.0.1, 2.1.1, 2.0.0, 1.2.0), sticky ON THIS PAGE navigation with active accent bar, doodle markers, and a deprecation note for all older versions. Linked from navbar, footer, and sitemap.
- [x] Replaced emoji and icon arrows with stroke-only doodles. The cat doodle links to istmx.xyz and reveals a paper style tooltip on hover and focus.
- [x] Fixed stuck scrolling: loaded lenis CSS, removed the h-full/min-h-full constraints, and raised Lenis lerp to 0.14. Verified real wheel scrolling in the browser.
- [x] Added the "Try our products, our other projects too" section on the landing page with IstmX UI and IstmX Interfaces editorial rows, external links, reduced-motion aware reveal, and focus rings. No card surfaces.
- [x] Sponsor submit button switched to the `@istmx/ui` primary variant with the registry blue; `--brand` set to that blue in `globals.css`.
- [x] Installed `@istmx/ui` button with `npx @istmx/ui add button --overwrite` (plain `add button` kept the old shadcn button due to the name collision). The sponsor form submit now uses this Button, with the registry tokens added to `globals.css`.
- [x] One DynamicFooter across landing, skills, docs, and sponsor pages, with X, GitHub, npm, and Email links.
- [x] Kept both `/skills` (index) and `/docs` (detail) as confirmed.
- [x] Workflow install is one command: `npx @istmx/skills install istm-workflow` installs all twenty guides. Used on the suite page, every workflow guide page, and the footer command switcher.
- [x] Docs structure follows the original sequence across all skills: Overview, Why It Exists, Core Rules, optional Included Workflows, Examples & CLI, Package Files, Details, Links. Installation sits in Examples & CLI.
- [x] Copy feedback: shared `copyText` helper uses the Clipboard API with a hidden textarea fallback for plain HTTP/LAN access; visible Copied state plus a polite live announcement.
- [x] Removed the footer quote "Even the smallest boundary keeps a codebase clean."
- [x] The homepage directory keeps `istm-workflow` pinned with a hand drawn badge, without the old paragraph or GitHub link.
- [x] Every docs page now shows the skill's real frontmatter description from the cloned repo; architecture and devops show real Package File Map purpose and when to read columns.
- [x] Skills directory: the Workflow tab now shows a single `istm-workflow` row that opens its docs page; removed the suite paragraph, handwritten pin, GitHub link, and the one item cloud.
- [x] Docs index and `/skills`: the pinned workflow entry is now a heading plus subheading only, with no 20 skill list and no "Read the full workflow report on GitHub" link.
- [x] Workflow docs page: opens with an About section, then a grouped "What's inside" list (scope and context, build and verify, ship and maintain) with one line purpose from each real SKILL.md and links to each guide's own page. No cards.
- [x] Workflow guide docs: replaced generic generated copy with real purposes, rules, examples, outcomes, and package files from the cloned `istmX/skills` repo.
- [x] Copy control: command stays selectable; success and failure states are visible, animated, and announced through a polite live region.
- [x] Package Files section: replaced the chip grid with a hairline divided path and purpose list.
- [x] Margin note arrow moved to the left of the note on desktop so it points at the paragraph instead of sitting above the copy.
- [x] Skills directory: workflow suite retains its original wrapped layout; core skills use reusable NEW/UPDATED badges.
- [x] Skill docs: replaced the terminal mockup with a compact, pointer-friendly copy-install-command control.
- [x] Initialized Next.js App Router project
- [x] Installed Shadcn UI and Tailwind CSS v4
- [x] Injected complete Expo design token palette into `globals.css` (Tailwind `@theme`)
- [x] Set up typography system (Satoshi for Sans, Jetbrains for Mono)
- [x] Created `GEMINI.md` context file for strict architectural rules
- [x] Built the initial Hero Section
  - Full-bleed Pixel Art background image
  - Glassmorphism central hero card
  - Custom bold typography (no eyebrow badge)
  - Blue CTA (`text-link` background) for high contrast against the landscape
- [x] Built the Top Navigation
  - Converted from full-width to a floating, centered pill design
  - Added mobile responsiveness (hidden links + hamburger icon on small screens)
- [x] Installed custom manual `favicon.ico` into `app/` folder
- [x] Cinematic System Design Bento Grid (`SystemDesign.tsx`)
  - Implemented a 4-column asymmetric Bento Grid for ISTM context engine architecture
  - Added tracing animation over design tokens with Aceternity `PointerHighlight`
  - Wrapped "Whitespace" card in an interactive `Tooltip` component
  - Integrated `CardStack` component to showcase stacked isolation rules
  - Added Framer Motion physics-based interactive drag to the "Physics" card
- [x] Aceternity Component Registration: Installed `glowing-effect`, `card-stack`, `tooltip-card`, `pointer-highlight`, and `features-section-demo-1/2/3`

## Current Status
The initial hero visual foundation is laid. The user is currently planning out the content structure and specific sections.

## Pending Work
- [ ] Build the documentation/commands section
- [ ] Showcase the specific skills (`/istm-context`, `/istm-gsap`)
- [x] Build the mobile menu drawer/overlay (Awwwards-level with Framer Motion)
- [x] Added initial GSAP mount animations (Hero reveal, staggering, and background scaling)

## Blockers
- None at the moment. Waiting on user's content plan.
