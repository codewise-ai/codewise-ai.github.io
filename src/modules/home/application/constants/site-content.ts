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

const RELEASE_BASE = "https://github.com/codewise-ai/codewise/releases/latest/download";

export const WINDOWS_SHELLS = [
  {
    id: "powershell",
    label: "PowerShell",
    install: `irm ${RELEASE_BASE}/install.ps1 | iex`,
    pathNote:
      "The installer adds %LOCALAPPDATA%\\Programs\\Codewise\\bin to your user PATH. Restart the terminal after installing.",
  },
  {
    id: "cmd",
    label: "Command Prompt",
    install: `powershell -NoProfile -ExecutionPolicy Bypass -Command "irm ${RELEASE_BASE}/install.ps1 | iex"`,
    pathNote:
      "Runs the PowerShell installer from CMD. It adds %LOCALAPPDATA%\\Programs\\Codewise\\bin to your user PATH; restart the terminal after installing.",
  },
] as const;

export const UNIX_INSTALL_COMMAND = `curl -fsSL ${RELEASE_BASE}/install.sh | sh`;

export const UNIX_SHELLS = [
  {
    id: "bash",
    label: "bash",
    pathTitle: "Add ~/.local/bin to PATH",
    pathCode: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc\nsource ~/.bashrc`,
  },
  {
    id: "zsh",
    label: "zsh",
    pathTitle: "Add ~/.local/bin to PATH",
    pathCode: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc\nsource ~/.zshrc`,
  },
  {
    id: "fish",
    label: "fish",
    pathTitle: "Add ~/.local/bin to PATH",
    pathCode: `fish_add_path "$HOME/.local/bin"`,
  },
  {
    id: "sh",
    label: "sh",
    pathTitle: "Add ~/.local/bin to PATH",
    pathCode: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.profile\n. ~/.profile`,
  },
] as const;

export const RUN_ITEMS = [
  {
    label: "terminal",
    code: "codewise run ./my-app",
  },
] as const;
