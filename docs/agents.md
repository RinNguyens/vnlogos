# vnlogos for AI agents

An Agent Skill, an MCP server, and three skills for agents that draw.

## AI agents

vnlogos ships an [Agent Skill](../skills/vnlogos/SKILL.md): a short file that tells a coding agent how to look up an id, which command fits the project, and what the logos may be used for. The agent then works through the CLI (`list --json`, `info --json`, `add`), so it costs a few hundred tokens and only when a Vietnamese logo or icon comes up. Install it the way your agent likes:

```bash
npx skills add RinNguyens/vnlogos     # Claude Code, Codex, Cursor, Copilot, OpenCode and others
npx vnlogos skill                     # just this project, in .claude/skills/vnlogos
```

In Claude Code it is also a plugin that updates with each release:

```
/plugin install vnlogos --marketplace RinNguyens/vnlogos
```

### MCP server

The package is also an MCP server, so AI tools that speak the Model Context Protocol search vnlogos and add logos on their own. It runs locally over stdio, reads only the data in the package and never goes online.

```bash
claude mcp add vnlogos -- npx -y vnlogos mcp     # Claude Code
```

Cursor (`.cursor/mcp.json`, or `~/.cursor/mcp.json` for every project):

```json
{
  "mcpServers": {
    "vnlogos": { "command": "npx", "args": ["-y", "vnlogos", "mcp"] }
  }
}
```

VS Code with Copilot (`.vscode/mcp.json`):

```json
{
  "servers": {
    "vnlogos": { "type": "stdio", "command": "npx", "args": ["-y", "vnlogos", "mcp"] }
  }
}
```

| Tool | |
| --- | --- |
| `search` | Logos, dishes, line icons, tech logos and country flags by name, alias, category or province, like `vnlogos list`. `kinds` and `limit` narrow it. |
| `info` | Colours, aliases, provinces and files with jsDelivr URLs, like `vnlogos info --json`. |
| `add` | Writes React, Vue or Svelte components into the project at `project`, like `vnlogos add`, and returns the import line. The only tool that writes; existing files are kept unless `overwrite`. |
| `match` | Up to 50 card-statement lines (`POS GS25 HCM`) to the brand behind each and its logo, with `matchBrand()`. |

### Drawing skills (nghề Việt)

Three more skills, written in Vietnamese, are for agents that draw rather than fetch. They carry the workflow used to draw the vnlogos line icons: look at real photos first, write a short dossier of what makes the subject recognisable, draw the SVG by hand, then render it at 16 to 96 px and look before calling it done. Each has its own scripts (Node, no npm install; Chrome for the renders).

| Skill | What it does |
| --- | --- |
| [`vn-icon`](../skills/vn-icon/SKILL.md) | Draws culturally accurate Vietnamese icons, line icons, stickers and small illustrations; `soi.mjs` renders and checks them, `mat-la.mjs` sets up a blind recognition test. |
| [`vn-logo`](../skills/vn-logo/SKILL.md) | Designs an original logo from a business's real story and builds the whole deck from two masters: lockups, dark and mono versions, favicon, app icons, `palette.css`, tokens and a React component. `chu.py` turns Vietnamese text into paths and checks that a font covers all 178 Vietnamese letters. |
| [`vn-motion`](../skills/vn-motion/SKILL.md) | Animates line icons with SVG and CSS only (draw-on, appear, a lantern's swing, a struck bell, incense smoke), with the reduced-motion still built in. |

```bash
npx skills add RinNguyens/vnlogos --skill vn-logo   # or vn-icon, vn-motion, vnlogos
```

```
/plugin install vn-craft --marketplace RinNguyens/vnlogos
```

On versions before 2.1.275, run `/plugin marketplace add RinNguyens/vnlogos` first, then `/plugin install vnlogos@vnlogos`.

Back to the [README](../README.md).
