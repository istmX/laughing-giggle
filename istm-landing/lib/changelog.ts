// Release notes sourced from skills/CHANGELOG.md and the v2.1.1 release brief.

export interface ChangeItem {
  title: string;
  text: string;
}

export interface ChangeGroup {
  label: string;
  items: ChangeItem[];
}

export interface Release {
  version: string;
  date: string;
  doodle: "blocks" | "palette" | "rocket" | "archive";
  title: string;
  summary: string;
  highlight: string;
  note: string;
  groups: ChangeGroup[];
}

export const RELEASES: Release[] = [
  {
    version: "3.0.1",
    date: "2026-12-04",
    doodle: "blocks",
    title: "A modular rewrite",
    summary:
      "The all in one installer and the frontend skill set are gone. Skills are now small packages you install one by one, and project truth lives in root level files.",
    highlight: "one skill, one job",
    note: "Every core skill now ships its own references, templates, and scripts. All older versions are deprecated.",
    groups: [
      {
        label: "Added",
        items: [
          {
            title: "22 standalone istmx skills",
            text: "In depth coverage of architecture, code quality, backend systems, security, operations, and machine learning, each with references, templates, and scripts.",
          },
          {
            title: "Per skill installation",
            text: "Install into ./.agents/skills/ or ~/.agents/skills/ with npx @istmx/skills and the skill name.",
          },
        ],
      },
      {
        label: "Removed",
        items: [
          {
            title: "Frontend design skills",
            text: "istm, istm-design, istm-animate, istm-awwward-designer, and istm-system-design are no longer part of the package.",
          },
          {
            title: "The .istm-context folder and init command",
            text: "Root project-overview.md, architecture.md, and marker safe AGENTS.md replace the old blueprint folder and monolithic installer.",
          },
        ],
      },
      {
        label: "Deprecated",
        items: [
          {
            title: "All older releases",
            text: "Everything before 3.0.1 is deprecated. Use the current standalone skills instead of the earlier all in one setup.",
          },
        ],
      },
      {
        label: "Changed",
        items: [
          {
            title: "CLI and documentation",
            text: "Direct install commands, a --list catalog, and docs aimed at any Markdown based coding agent.",
          },
          {
            title: "Workflow suite",
            text: "All twenty istm-workflow guides are preserved and documented as one suite.",
          },
        ],
      },
    ],
  },
  {
    version: "2.1.1",
    date: "2026-11-14",
    doodle: "palette",
    title: "The frontend era",
    summary:
      "Before the rewrite, this package centered on design presets, architecture blueprints, and a frontend first build workflow. These were the defining additions.",
    highlight: "design systems extracted from real products",
    note: "These frontend skills were removed in 3.0.1.",
    groups: [
      {
        label: "Design presets",
        items: [
          {
            title: "70 plus production grade blueprints",
            text: "Reverse engineered design systems grouped by industry: AI platforms, developer tools, fintech, creative suites, automotive, commerce, and editorial brands.",
          },
          {
            title: "Dynamic discovery and switching",
            text: "Pick a preset by keyword, get three industry recommendations during onboarding, and switch palettes and typography on the fly.",
          },
        ],
      },
      {
        label: "Architecture engine",
        items: [
          {
            title: "Greenfield discovery",
            text: "A discovery gate interviews you, applies smart defaults, and scaffolds the four pillar documents from templates.",
          },
          {
            title: "Brownfield reverse engineering",
            text: "A zero interrogation scan reads the framework, styling tokens, ORM, and auth provider, then documents the codebase as it actually is.",
          },
          {
            title: "Gap fill",
            text: "Update existing blueprints to match new requirements without wiping unrelated context.",
          },
        ],
      },
      {
        label: "Verification and security",
        items: [
          {
            title: "Headless browser QA",
            text: "istm-qa drives Playwright or Puppeteer to check screenshots, responsive breakpoints, interaction feedback, and layout overflow.",
          },
          {
            title: "Security officer mode",
            text: "istm-cso scans API routes, database operations, and dependencies for auth bypasses, secrets, injection, and authorization gaps.",
          },
        ],
      },
      {
        label: "Developer efficiency",
        items: [
          {
            title: "A seven rung efficiency ladder",
            text: "YAGNI, code reuse, standard library APIs, native platform features, and minimal diffs built into debug and develop.",
          },
          {
            title: "Shared contract fixes",
            text: "Trace every caller of a broken function and fix it once at the contract instead of patching each caller.",
          },
          {
            title: "Review and release workflows",
            text: "gain, debt, review, eng-review, ship, and release cover optimization, tracked shortcuts, pre merge review, and autonomous releases.",
          },
        ],
      },
      {
        label: "Engineering standards",
        items: [
          {
            title: "Deterministic tokens and motion",
            text: "Color tokens, type scales, and spring physics synchronized across components.",
          },
          {
            title: "Typed, production ready code",
            text: "Strict domain models, discriminated unions, end to end inference, and complete implementations with no placeholders.",
          },
        ],
      },
    ],
  },
  {
    version: "2.0.0",
    date: "2026-08-07",
    doodle: "rocket",
    title: "The omni channel shift",
    summary:
      "The framework stopped assuming a tech stack. It became a stack agnostic orchestrator for CLI agents, with a clear split between planning and execution.",
    highlight: "a stack agnostic orchestration engine",
    note: "Hardcoded Next.js and React assumptions were removed in this release.",
    groups: [
      {
        label: "Dual mode",
        items: [
          {
            title: "Discovery gate",
            text: "Design skills interview you, reverse engineer links and screenshots, and write deterministic blueprints before any code is generated.",
          },
          {
            title: "Execution phase",
            text: "Day to day work skips the blueprints, asks how you want to preview, and writes the implementation directly.",
          },
        ],
      },
      {
        label: "Omni channel execution",
        items: [
          {
            title: "Web",
            text: "DOM motion, GSAP, WebGL, and CSS native architectures.",
          },
          {
            title: "Apple and Android",
            text: "SwiftUI and Metal shaders on Apple platforms, Jetpack Compose and AGSL shaders on Android.",
          },
        ],
      },
      {
        label: "Workflow guardrails",
        items: [
          {
            title: "Spec gate and git guardrails",
            text: "The agent refuses to code when a load bearing decision is missing and checks git state before generating code.",
          },
          {
            title: "Workflow tiers and URL caching",
            text: "Vibe, Lean, Medium, and Full set the rigor. Documentation links from your prompt are read and cached for later sessions.",
          },
        ],
      },
      {
        label: "Clean up",
        items: [
          {
            title: "Design and motion intel",
            text: "High craft frontend standards integrated directly into the package, with a rewritten README for CLI based agents.",
          },
        ],
      },
    ],
  },
  {
    version: "1.2.0",
    date: "2026",
    doodle: "archive",
    title: "Scaffolding and spec discipline",
    summary:
      "The first step away from sledgehammer AI. Folders appear only when needed, existing stacks stay intact, and one feature is specified at a time.",
    highlight: "one spec at a time",
    note: "The MIT license was expanded to state that generated output belongs to the user.",
    groups: [
      {
        label: "Architecture",
        items: [
          {
            title: "Just in time scaffolding",
            text: "No empty folder trees upfront. Folders are created only when a feature needs them.",
          },
          {
            title: "Framework respect",
            text: "Existing app layouts are preserved instead of forcing a src/app directory onto them.",
          },
          {
            title: "Component boundaries",
            text: "Shared components live in shared/components or components/ui, while feature logic stays inside features/<name>/components.",
          },
        ],
      },
      {
        label: "Spec writer",
        items: [
          {
            title: "One spec at a time",
            text: "Multiple requested features are specced and built in sequence, never in one pass.",
          },
          {
            title: "Global design first",
            text: "Build plans start with globals.css tokens and the layout wrapper.",
          },
          {
            title: "Dynamic URL documentation",
            text: "Pasted docs links are scraped, used to override stale training data, and cached in .istm-context/docs.",
          },
        ],
      },
      {
        label: "Execution and design",
        items: [
          {
            title: "Native shadcn support",
            text: "The builder uses shadcn/ui when its tokens are overridden to match the project design.",
          },
          {
            title: "No any rule",
            text: "Types and constants live in dedicated folders instead of magic strings scattered through the code.",
          },
          {
            title: "Bespoke design tokens",
            text: "Generic style presets were replaced by prompt driven token systems and a mandatory rule reading step.",
          },
        ],
      },
      {
        label: "Open source",
        items: [
          {
            title: "Collaboration and licensing",
            text: "An AI collaboration code of conduct and an explicit output ownership clause in the MIT license.",
          },
        ],
      },
    ],
  },
];
