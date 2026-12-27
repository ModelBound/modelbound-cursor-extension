# ModelBound: checks for agent skills and rules

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

See how much of the model's context your skills and rules use, and what in them is unsafe, while you write. Free and open source. Works in Cursor (now called Grok Build), VS Code and Kiro.

## Install

```bash
# Cursor
cursor --install-extension ModelBound.modelbound-cursor-extension
# VS Code
code --install-extension ModelBound.modelbound-cursor-extension
```

Or search for **ModelBound** in the Extensions panel, or download the `.vsix` from [GitHub Releases](https://github.com/ModelBound/modelbound-cursor-extension/releases).

## Works with no account

Open a `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, Cursor rule or Copilot instruction file.

- **Size.** The status bar shows its estimated tokens and updates as you type.
- **Problems.** Unsafe commands, leaked keys, hidden instructions and endless retries are marked on the line and listed in the Problems panel.

Both run on your computer. Nothing is uploaded, and the extension doesn't ask you to sign in.

## With the ModelBound platform

Cloud sync, tests and version history use the hosted [ModelBound platform](https://modelbound.co/platform), a separate paid product. Run **ModelBound: Sign In with Browser** from the Command Palette to connect. After that:

- saving a skill or rule file syncs it to your library (turn off with `modelbound.autoSync`)
- **ModelBound: Pull Skill/Context to Local Workspace** brings your team's skills in
- you can run a skill's tests, compare versions and restore an earlier one

Only skill and rule folders are synced, never your source code.

## Supported IDEs & Tools

| IDE / Tool | Context Directory | What Syncs |
|------------|-------------------|------------|
| Cursor | `.cursor/rules/` | Cursor rules, .cursorrules |
| Kiro | `.kiro/skills/` | Skills and steering files |
| Claude Code | `.claude/` | Claude skills and context |
| Agents | `.agents/skills/` | SKILL.md files |
| Copilot | `.github/` | Copilot instructions (coming soon) |
| Any MCP client | `.modelbound/` | All skills (canonical) |

The extension never creates IDE parent directories from scratch — it only writes into them if they already exist in your workspace.

---

## Commands

| Command | Description |
|---------|-------------|
| `ModelBound: Sign In with Browser` | OAuth sign-in — opens browser, no token copy needed |
| `ModelBound: Sign Out` | Clear stored credentials |
| `ModelBound: Pull Skill/Context to Local Workspace` | Fetch a skill by ID and write to all detected IDE locations |
| `ModelBound: Set API Key (Manual)` | Manually set or update your API key |
| `ModelBound: Run Skill Development Pipeline` | Run test/optimize/production pipeline against a skill |

---

## Skill Development Pipeline

Run CI/CD-style validation on your AI skills without leaving the IDE:

1. `Cmd+Shift+P` → **"ModelBound: Run Skill Development Pipeline"**
2. Select a stage: Full pipeline, Test & Optimize only, or Production only
3. Choose production targets: Save, Publish to Marketplace, Export to Claude
4. A live status panel opens showing pass/fail results for each stage

The pipeline runs server-side via the ModelBound MCP server and reports results back in real time.

---

## Use Cases

- **Team prompt libraries:** Share system prompts and Cursor rules across your org. Everyone pulls from the same source of truth.
- **Multi-IDE workflows:** Use Cursor and Claude Code on the same project? Edits in either sync back to ModelBound and propagate to both.
- **Tool-agnostic prompt investment:** Build your skills once in ModelBound and use them across every AI tool you subscribe to — no vendor lock-in, no re-work when you switch.
- **Prompt version control:** Track changes to your AI rules over time. See who changed what and roll back if needed.
- **Skill CI/CD:** Validate prompt changes before publishing — run test gates, optimization passes, and production deploys from the command palette.
- **MCP-native agents:** Let your AI agent fetch and scaffold context directly via the ModelBound MCP server — no manual file management.

---

## Extension Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `modelbound.apiKey` | string | `""` | Your ModelBound.co API Key (set automatically via sign-in) |
| `modelbound.autoSync` | boolean | `true` | Auto-sync context file changes back to cloud |
| `modelbound.mcpUrl` | string | `https://mcp.modelbound.co` | MCP Streamable HTTP endpoint |
| `modelbound.authUrl` | string | `https://modelbound.co/api/extension-device-auth` | Device auth endpoint (advanced) |

---

## Privacy & Security

This extension is open-sourced so enterprise security teams can audit exactly what data moves off their machines:

1. **Directory Isolation:** The file watcher only targets known context directories listed above. It cannot index outside them.
2. **Exclusion Manifest:** A `.modelboundignore` file prevents accidental tracking of source code or secrets.
3. **No telemetry.** No analytics. Just file sync.
4. **OAuth tokens stay local:** API keys are stored in your VS Code/Cursor settings — never transmitted anywhere except the ModelBound API.

---

## Related projects

| Project | Description |
| --- | --- |
| [ModelBound CLI](https://github.com/ModelBound/modelbound-cli) · [npm](https://www.npmjs.com/package/modelbound) | Terminal + CI for token optimization, skill pipeline, and version management |
| [ModelBound MCP Server](https://github.com/ModelBound/modelbound-mcp-server) · [npm](https://www.npmjs.com/package/modelbound-mcp) | Local-first MCP server for skill lint, convert, and cloud sync |
| [Cursor Plugin](https://github.com/ModelBound/cursor-plugin) | Cursor slash commands for pipeline, safety checks, and versions |
| [Claude Code Plugin](https://github.com/ModelBound/modelbound-claude-code-plugin) | Claude Code plugin for pipeline, hooks, and skill sync |
| [Dev Packs](https://github.com/ModelBound/dev-packs) | Open-source curated AI context packs for engineering teams |

Also on [Open VSX](https://open-vsx.org/extension/ModelBound/modelbound-cursor-extension). Install hub: [modelbound.co/connect](https://modelbound.co/connect)

---

## Contributing

1. Clone and install:

```bash
git clone https://github.com/ModelBound/modelbound-cursor-extension.git
cd modelbound-cursor-extension
npm install
```

2. Watch for changes:

```bash
npm run watch
```

3. Press `F5` to launch the Extension Development Host for testing.

---

## License

Distributed under the terms of the [MIT License](LICENSE).

## Feedback loop

| Command | What it does |
|---------|--------------|
| **ModelBound: Report Skill Outcome…** | Record worked / partly worked / went wrong for the active skill, with a failure category, optional note, and selected output excerpt. |
| **ModelBound: Show Skill Reliability** | Show per-skill reliability for the last 30 days. |

Outcome reports measure skill quality after real use. Repeated failures are grouped and diagnosed in ModelBound, where a minimal fix and regression test can be reviewed.

## The agent harness

The pipeline panel now shows a fourth check alongside readiness checks, latency and tests:
**Safety** — a deterministic read on whether the skill is cleared to run
unattended, across context, permissions, guardrails, verification. It arrives with the existing pipeline result, so
there is nothing to configure.

A skill that fails the gate is labelled *supervised only*, with the blocking
reasons and a suggested fix for each. Presets for the three common postures live
in `presets/harness.json`.

## Tracing

Runs reported through the MCP server (`report_run`), the CLI (`mb trace`)
or any OpenTelemetry exporter appear under **Live runs** on the skill page:
a per-version scorecard and a step-by-step timeline. Summaries only; see
`docs/TRACING.md`.

## Tests

```bash
npm run test:validate   # package.json ↔ registerCommand parity
npm run test:unit       # MCP parse, outcomes vocabulary, harness presets
npm test                # VS Code extension host (CI uses xvfb-run)
```

CLI vs extension vs plugin coverage: [docs/PARITY.md](docs/PARITY.md).
