# MCP Servers

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

The Model Context Protocol (MCP) servers worth connecting when building this site with Claude Code, what each is used for here, and how to connect them. None of them is part of the deployed site; they are developer tools only.

## 1. Summary

| Server | Used here for | Needed |
|---|---|---|
| Figma MCP | Reading design references and frames; pushing built components back to Figma for review | Optional (only if designs live in Figma) |
| Context7 | Current docs for Next.js, Tailwind v4, Motion, Lenis, Playwright | Recommended |
| Claude in Chrome or Playwright MCP | Opening pages, resizing to each test width, screenshots, console errors | Recommended |
| GitHub (via `gh` CLI) | Repo, branches, PRs, reviews | Yes (CLI, not an MCP server) |

## 2. How MCP servers are added in Claude Code

General forms (check `claude mcp --help` for the current flags):

```bash
# A local server started by a command
claude mcp add <name> -- <command> [args...]

# A remote server over HTTP
claude mcp add --transport http <name> <server-url>

claude mcp list          # see what is connected
claude mcp remove <name>
```

Add `--scope project` to write the server into `.mcp.json` in the repo so both Neeraj and Aditya get it. Never put tokens or keys in `.mcp.json`; servers that need sign-in handle it through their own login flow (`/mcp` inside Claude Code).

Some of these servers are also available as Claude Code plugins; installing the plugin is an alternative to `claude mcp add`.

## 3. Figma MCP

| | |
|---|---|
| What it is | Figma's official MCP server. Gives the agent design context (layout, variables, screenshots) from a Figma file and can write frames back into Figma |
| Used here for | Reading reference boards and the logo rebuild frame; checking tokens against Figma variables; pushing built components into Figma so the design freeze can be reviewed visually |
| Connect | Remote HTTP server or the Figma desktop app's local server; add with `claude mcp add --transport http figma <url>` using the URL from Figma's MCP documentation, then sign in via `/mcp`. See the server's docs for the current URL and plan requirements |
| Rules | Figma is a reference, not the source of truth; [02-design.md](02-design.md) is. Never copy layouts or text from benchmark brands |

## 4. Context7

| | |
|---|---|
| What it is | An MCP server that fetches up-to-date, version-specific library documentation into the agent's context |
| Used here for | Next.js App Router APIs (`generateStaticParams`, metadata, `next/image`, `next/font`), Tailwind v4 `@theme`, Motion (`useScroll`, `whileInView`), Lenis React setup, Playwright |
| Connect | Runs as a local npm-based server or a hosted endpoint; add with `claude mcp add context7 -- npx -y <context7 package>` using the package name from the server's docs |
| Rules | Ask it for the version in `package.json`. Prefer it over memory when an API looks unfamiliar |

## 5. Browser checks: Claude in Chrome or Playwright MCP

| | Claude in Chrome | Playwright MCP |
|---|---|---|
| What it is | Browser extension that lets Claude drive your own Chrome | Microsoft's MCP server that drives a Playwright browser |
| Used here for | Navigating the local or preview site, resizing to 360, 390, 430, 768, 1024, 1280, 1440, 1920 px, screenshots for PRs, reading console errors, checking WhatsApp link `href`s | Same, plus WebKit for a closer Safari check |
| Connect | Install the extension and connect it from Claude Code (see its docs) | `claude mcp add playwright -- npx <playwright mcp package>`; see the server's docs for the package name and options |
| Limits | Not a substitute for a real iPhone and Android phone ([14](14-testing-qa.md)) | Same |

Typical agent request: "Open http://localhost:3000 at 390 × 844 and 1440 × 900, scroll through Home, screenshot each section, and list any console errors or horizontal overflow."

## 6. GitHub via `gh`

| | |
|---|---|
| What it is | GitHub's CLI; Claude Code uses it through the shell, no MCP server needed |
| Used here for | `gh repo create`, `gh pr create`, `gh pr view`, `gh pr review`, `gh pr checks` |
| Connect | Install `gh`, run `gh auth login` once on each machine |
| Rules | Agents may open PRs but never merge to `main`; merging is done by a person after review ([10](10-feature-development.md#5-pull-requests)) |
