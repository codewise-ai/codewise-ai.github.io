export const REPOSITORY_URL = "https://github.com/codewise-ai/codewise";
export const RELEASES_URL = `${REPOSITORY_URL}/releases`;

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Get started", href: "#get-started" },
] as const;

export const FEATURES = [
  {
    index: "01",
    icon: "layers",
    accent: "brand",
    title: "Architecture design",
    description:
      "Layers, component types, semantic placeholders and Scriban templates — one reusable contract for every architectural role.",
    points: ["Component type templates", "Inheritance and placeholders", "Capability types and slots"],
  },
  {
    index: "02",
    icon: "workflow",
    accent: "violet",
    title: "System design",
    description:
      "Boundaries, modules, bindings, components and capabilities instantiated in dependency order and validated against the model.",
    points: ["Workspace boundary catalog", "Module boundary bindings", "Capability contributions"],
  },
  {
    index: "03",
    icon: "code",
    accent: "amber",
    title: "Development",
    description:
      "Preview rendered templates, write source files with your agent, register components and keep source hashes in sync.",
    points: ["Template preview and render", "YAML placeholder values", "Source drift checks"],
  },
] as const;

export const HERO_CHECKS = [
  "Local-first workspace",
  "GraphQL model introspection",
  "MCP tools and docs resources",
] as const;

export const INSTALL_ITEMS = [
  {
    label: "Windows (PowerShell)",
    code: "irm https://github.com/codewise-ai/codewise/releases/latest/download/install.ps1 | iex",
  },
  {
    label: "macOS / Linux",
    code: "curl -fsSL https://github.com/codewise-ai/codewise/releases/latest/download/install.sh | sh",
  },
] as const;

export const RUN_ITEMS = [
  {
    label: "terminal",
    code: "codewise run ./my-app",
  },
] as const;
