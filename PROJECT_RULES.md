# PROJECT_RULES.md

<!--
PROJECT_RULES.md records the repository's current, enforceable operating contract. Describe what
exists and how contributors work with it today. Product aspirations, future capabilities, and
unresolved product decisions belong in VISION.md.

Keep the top-level sections below in this order. If an enforceable repository rule does not fit a
canonical section, add a descriptive third-level heading under "Additional Project Rules" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to the authoritative manifest or configuration instead.

Follow the "Vision and Project Rules" section of conventions/nova.md: describe the present only,
write no counts, do not restate rules owned by CLAUDE.md, AGENTS.md, or conventions/*.md, and
keep this guide comment under any section that has no content yet instead of writing filler.
-->

## Project Identity

### Name and Description

- **Project name:** ntfy-reverse-proxy
- **Description:** Route webhooks and emails to ntfy through Cloudflare Workers, with automatic server failover (`project.description.short` in `nova.config.json`).
- **Primary languages:** TypeScript
- **Frameworks / runtimes:** Cloudflare Workers (Wrangler, Durable Objects, KV, Email Routing), Node.js CLI (Commander), and Docusaurus documentation

### Repository URL

- **URL:** https://github.com/cbnventures/ntfy-reverse-proxy

## Repository Structure

### Repository Layout

```text
ntfy-reverse-proxy/
├── .changelog/                    — Pending Nova changelog fragments
├── .github/                       — Nova-generated workflows and issue templates
├── apps/
│   └── docs/                      — Docusaurus documentation site
├── packages/
│   └── ntfy-reverse-proxy/        — Published CLI and Cloudflare Worker package
├── scripts/                       — Worker development, type generation, log tailing, and package verification helpers
├── tests/                         — Root tooling and package-script contracts
├── config.sample.json             — User configuration example
├── nova.config.json               — Nova project and workspace configuration
├── package.json                   — Private monorepo coordinator
└── README.md                      — Nova-generated project overview
```

### Source Structure

`packages/ntfy-reverse-proxy/src/` holds two programs that run on different runtimes, plus shared code:

- `cli/` — Node.js CLI. `commands/` owns config loading and saving, server, context, and settings changes, validation, Wrangler file generation, and deploy; `menu/` owns the interactive configuration interface.
- `lib/` — Code shared by the CLI and Worker: Zod configuration and Cloudflare API schemas, the Cloudflare API client, the public DNS-over-HTTPS adapter, packaged-CLI path and version resolution, fixed constants, regular expressions, and shared helpers.
- `worker/` — Cloudflare Worker. The root of `worker/` owns the entry point, HTTP and email orchestration, and the ntfy client. `pipeline/` owns the request and email stages (receive, email parsing, route, authenticate and sessions, parse, interpret, accumulate, format, split, deliver, send, FIFO draining, respond). `interpreters/` owns one adapter per supported source plus the shared app-alert payload schema. `durable-objects/` owns the delivery outbox. `landing/` owns the GET landing page.
- `tests/` and `types/` — Tests and declarations mirroring the folders above.

### Key Files

| File                                                                        | Purpose                                                                | When to modify                                                      |
|-----------------------------------------------------------------------------|------------------------------------------------------------------------|---------------------------------------------------------------------|
| `packages/ntfy-reverse-proxy/src/worker/index.ts`                           | Worker entry point and Durable Object export                           | Changing exported Worker handlers or bindings                       |
| `packages/ntfy-reverse-proxy/src/worker/handlers.ts`                        | HTTP and email orchestration                                           | Changing pipeline sequencing                                        |
| `packages/ntfy-reverse-proxy/src/worker/ntfy-client.ts`                     | ntfy client: every ntfy header, auth, and publish or upload request    | Changing how messages reach ntfy                                    |
| `packages/ntfy-reverse-proxy/src/worker/durable-objects/delivery-outbox.ts` | Durable delivery and retry queue                                       | Changing queued-delivery behavior                                   |
| `packages/ntfy-reverse-proxy/src/worker/pipeline/interpret.ts`              | Interpreter dispatcher map                                             | Adding or changing interpreter routing                              |
| `packages/ntfy-reverse-proxy/src/cli/index.ts`                              | CLI entry point and config/env file lookup                             | Adding or changing CLI commands                                     |
| `packages/ntfy-reverse-proxy/src/cli/menu/interactive.ts`                   | Interactive configuration UI                                           | Changing the guided menu flow                                       |
| `packages/ntfy-reverse-proxy/src/cli/commands/generate.ts`                  | Generates `wrangler.toml` and the Worker bundle config                 | Changing Worker bindings, routes, or deploy output                  |
| `packages/ntfy-reverse-proxy/src/cli/commands/deploy.ts`                    | Token handling, readiness checks, KV, Email Routing, and Worker deploy | Changing the deploy flow                                            |
| `packages/ntfy-reverse-proxy/src/lib/schema.ts`                             | Configuration validation schemas and interpreter list                  | Changing the user configuration contract or adding an interpreter   |
| `apps/docs/docusaurus.config.ts`                                            | Documentation site configuration                                       | Changing navigation, search, metadata, or deployment                |
| `config.sample.json`                                                        | Sample configuration, also shipped in the package build                | Changing the user configuration contract                            |
| `nova.config.json`                                                          | Repository, workspace, workflow, and issue-template metadata           | Changing Nova-managed project behavior or the interpreter dropdowns |

## Build and Tooling

### Prerequisites

| Tool     | Version source                                            | Purpose                                                                  |
|----------|-----------------------------------------------------------|--------------------------------------------------------------------------|
| Node.js  | Root `package.json` `engines`                             | Runtime, CLI, documentation, and build                                   |
| npm      | Root `package.json` `packageManager`                      | Package manager                                                          |
| Wrangler | `packages/ntfy-reverse-proxy/package.json` dependency pin | Cloudflare Workers development, type generation, deploy, and log tailing |

### Commands

Run from the repository root.

| Command                                            | What it does                                                         |
|----------------------------------------------------|----------------------------------------------------------------------|
| `npm install`                                      | Install every workspace dependency                                   |
| `npm run dev`                                      | Run the local Worker and the documentation site                      |
| `npm run prod`                                     | Serve the built documentation site                                   |
| `npm run manage`                                   | Launch the interactive package configuration UI                      |
| `npm run manage -- validate`                       | Validate the local `config.json`                                     |
| `npm run tail`                                     | Stream and persist Cloudflare Worker logs                            |
| `npm run check`                                    | Run root and workspace linting, type checks, and tests               |
| `npm run build`                                    | Build the package and documentation site, then verify the packed CLI |
| `npm run deploy`                                   | Validate, generate Worker configuration, and deploy the Worker       |
| `npm run clean`                                    | Remove root and workspace build output                               |
| `npm run changelog`                                | Record or release Nova changelog entries                             |
| `npm run recipes`                                  | Apply enabled Nova recipes across the repository                     |
| `npm run i18n --workspace ntfy-reverse-proxy-docs` | Synchronize and validate documentation translations                  |

### Environment Variables

Product configuration lives in `config.json`, not in environment variables. Deploy reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from the `.env` beside the active `config.json`, then from the shell.

| Variable                | Required                                                                 | Sensitive | Purpose                                                                                                                                                                                                                                                                                                                                            |
|-------------------------|--------------------------------------------------------------------------|-----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `NODE_ENV`              | No                                                                       | No        | Node.js mode; set in the Nova-generated `.env.sample` and by root scripts                                                                                                                                                                                                                                                                          |
| `LOG_LEVEL`             | No                                                                       | No        | Nova logger level                                                                                                                                                                                                                                                                                                                                  |
| `LOG_TIME`              | No                                                                       | No        | Nova logger timestamps                                                                                                                                                                                                                                                                                                                             |
| `CLOUDFLARE_API_TOKEN`  | For deploy and `npm run tail`                                            | Yes       | Cloudflare API token. Deploy reads it from the environment or `.env`, verifies it, prompts for one when it is missing or invalid, and saves it to the config directory's `.env`. Deploy does not use `wrangler login` credentials; `npm run tail` reads the token from the root `.env` and runs `wrangler tail` with `wrangler login` credentials. |
| `CLOUDFLARE_ACCOUNT_ID` | For deploy without `base_domain` when the token reaches several accounts | No        | Picks the Cloudflare account for a workers.dev deploy and wins even when the token reaches one account; it must be a 32-character ID the token can reach. Deploy reads it from the `.env` beside `config.json`, then the shell, and ignores it with a `base_domain`.                                                                               |

## Workspace Rules

### Workspace Inventory

| Workspace                       | Name                         | Role    | Policy        | Responsibility                                 |
|---------------------------------|------------------------------|---------|---------------|------------------------------------------------|
| `./`                            | `ntfy-reverse-proxy-project` | project | freezable     | Root orchestration, scripts, and tooling tests |
| `./apps/docs`                   | `ntfy-reverse-proxy-docs`    | docs    | freezable     | Documentation site                             |
| `./packages/ntfy-reverse-proxy` | `ntfy-reverse-proxy`         | package | distributable | Published CLI and Worker                       |

### Versioning and Release Model

All workspaces share one version (`settings.lockStepVersioning` and `settings.versionStrategy` in `nova.config.json`). Changelog sections follow `settings.changelog.workspaceOrder`. The package release history is in `packages/ntfy-reverse-proxy/CHANGELOG.md`.

### Manifest and Configuration Rules

- `config.json` and `wrangler.toml` are gitignored (`ignoreFiles` in `nova.config.json`). Only `config.sample.json` is committed; the package build copies it into the published package.
- `wrangler.toml` and the Worker bundle config are generated by the CLI `generate` command. `worker-configuration.d.ts` is generated by `scripts/generate-wrangler-types.mjs` during check and build.
- The interpreter list must match across the `interpreter` enum in `lib/schema.ts`, the dispatcher map in `worker/pipeline/interpret.ts`, and the interpreter dropdowns under `github.issueTemplate.customQuestions` in `nova.config.json`.

### Naming Conventions

| Entity               | Convention                                     | Example                                           |
|----------------------|------------------------------------------------|---------------------------------------------------|
| Config keys          | snake_case                                     | `base_domain`, `show_visitor_info`, `error_topic` |
| Server/context names | user-defined free text                         | `"central"`, `"homebridge-adt-pulse"`             |
| Interpreter names    | kebab-case, matching the interpreter file name | `plain-text`, `pfsense-actions`                   |
| CLI commands         | kebab-case noun                                | `server`, `context`, `settings`                   |

### Do / Don't

**Do:**
- Keep Worker code (`src/worker/`) and CLI code (`src/cli/`) separated. They run on different runtimes; only `src/lib/` is shared.
- Add new interpreters under `src/worker/interpreters/` and register them everywhere listed under Manifest and Configuration Rules.
- Keep third-party API code (URLs, auth, headers, request and response shapes) inside its adapter: `lib/cloudflare.ts` for the Cloudflare API, `lib/public-dns.ts` for public DNS lookups, `worker/ntfy-client.ts` for ntfy, and `worker/interpreters/` for inbound payloads. The pipeline builds project-owned messages, and deploy only calls the Cloudflare client's methods.

**Don't:**
- Don't put Cloudflare-specific settings (compatibility date, routes, bindings) in the user-facing config. `generate` writes them.
- Don't silently swallow interpreter failures. Hard fail and forward to `error_topic` when the context's `error_events` allow it.

## Architecture and Data

### Architecture

Two programs share `src/lib/`:

```text
HTTP request -> Receive -> Route -> Authenticate -> Parse -> Interpret -> Format -> Split -> Deliver -> Respond
Email        -> Parse email -> Route -> Authenticate -> Interpret -> Format -> Split -> Deliver

Deliver -> Delivery outbox (Durable Object, one per context) -> Drain FIFO -> Send -> Primary/fallback ntfy servers

CLI -> Interactive menu / direct commands -> Config read/write -> Validate -> Generate wrangler.toml -> Deploy
```

`worker/handlers.ts` runs the stages. The Statuspage interpreter keeps incident state in KV through the accumulate stage. Error-topic notifications are sent directly; every other notification goes through the delivery outbox.

### Data Flow and Ownership

1. **Receive or parse email** — Normalize the HTTP request or inbound email into pipeline input. GET requests return the landing page.
2. **Route** — Match the HTTP subdomain on a custom domain, the first path segment on workers.dev (no `base_domain`), the local `localhost` context header, or the email recipient local part to a configured context.
3. **Authenticate** — Check the secret path, then the bearer token or session token for HTTP, or the allowed sender for email.
4. **Parse** — Determine HTTP body type or extract the email body and attachments.
5. **Interpret** — Transform the input through the context's configured interpreter.
6. **Format and split** — Produce ntfy messages and divide oversized content safely.
7. **Deliver** — Enqueue in the context's delivery outbox, which drains in order and retries transient failures within a fixed retention window.
8. **Respond** — Return the final HTTP status and optional debug information.

| State                                        | Owner                                                                      |
|----------------------------------------------|----------------------------------------------------------------------------|
| User configuration                           | `config.json`, bundled into the Worker at deploy by `generate`             |
| Queued notifications                         | Delivery outbox Durable Object (SQLite storage, `DELIVERY_OUTBOX` binding) |
| Statuspage incident state and session tokens | Workers KV (`KV` binding, created by deploy)                               |
| Cloudflare API token                         | `.env` in the CLI config directory                                         |

### Error Strategy

| Layer                  | Strategy                                                                                                                                              |
|------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| Worker entry point     | Invalid bundled config returns HTTP 500 with the validation issues; email is dropped.                                                                 |
| Handlers               | Try/catch around the pipeline. Return JSON with HTTP status. Include debug details if `show_response_output` is on.                                   |
| Pipeline stages        | Each stage returns a typed result or throws. The handler identifies which stage failed.                                                               |
| Interpreters           | Zod validation on payloads. Hard fail if the shape doesn't match. Forward to `error_topic` when `error_events` allow it.                              |
| Delivery outbox / send | Never throws to the handler. Collects per-server results, falls back from the primary in `send-once`, and keeps transient failures queued for retry.  |
| CLI                    | Try/catch at command level. Formatted errors. Non-zero exit code on failure.                                                                          |
| Config validation      | Zod schemas on load. `validate` also checks missing server references, a primary server outside the context's server list, and duplicate context IDs. |

## Project Guardrails

### Security, Privacy, and Secrets

- Mask secrets in every user-visible output. The landing page debug output replaces server URLs, tokens, context IDs, topics, error topics, sessions, secret paths, and allowed senders with `***`.
- Compare tokens, session tokens, and secret paths in constant time (`timingSafeEqual` in `worker/pipeline/authenticate.ts`).
- A context with a secret path must answer every other path with the same 404 as an unknown context, and error notifications must show the path as `REDACTED`.
- Keep every secret path under the fixed `/inbound/` prefix (`SECRET_PATH_PREFIX` in `lib/item.ts`) so one WAF rule can allow them.
- Never commit `config.json`, `wrangler.toml`, or `.env`.

### Platform and Domain Rules

#### Cloudflare Workers

- The Worker receives its configuration only from the bundled `config.json`, not from Wrangler `vars`.
- Bindings (`DELIVERY_OUTBOX`, `KV`) and routes are declared only by `generate`.

#### Node.js CLI

- The CLI resolves `config.json` and `.env` from the current directory, the project root, then the `ntfy-reverse-proxy` config directory, and copies `config.sample.json` there on first run.

### Compatibility

- Node.js versions: `engines` in each `package.json`.
- Worker compatibility date: written by `generate` into `wrangler.toml`.
- Worker types: generated `packages/ntfy-reverse-proxy/worker-configuration.d.ts`.

## Testing and Verification

### Test Strategy

- `packages/ntfy-reverse-proxy/src/tests/` — CLI commands and menu, shared lib code, every pipeline stage, interpreters, the delivery outbox, and the landing page.
- `tests/` — Root tooling and package-script contracts; `scripts/lib/` keeps its tests next to each helper.
- `apps/docs/src/tests/` — Documentation front matter, links, Markdown tables, terminology, and type declarations.
- Coverage minimum: `settings.coverage.minimum` in `nova.config.json`.

### Required Verification

- Configuration contract changes: also run `npm run manage -- validate` against a real `config.json`.
- Packaging changes: `npm run build` runs `scripts/verify-package.mjs`, which checks the npm file list and runs the packed CLI from a clean directory.

## Documentation and Ownership

### Documentation Structure

The documentation site is `apps/docs/` (Docusaurus with `@cbnventures/docusaurus-preset-nova`), published at https://nrp.cbnventures.io/.

```text
apps/docs/
├── blog/                       — Project articles
├── docs/
│   ├── features/               — Delivery modes, durable delivery, email routing, and security
│   ├── getting-started/        — Quick start, configuration, and deployment guides
│   ├── interpreters/           — One page per interpreter plus limitations
│   └── reference/              — Architecture, CLI, local development, log streaming, terminology, and troubleshooting
├── src/
│   ├── pages/                  — Documentation homepage
│   ├── tests/                  — Documentation content tests
│   └── types/                  — Declarations for site source
└── static/                     — Static assets
```

### Ownership and Maintenance

- Nova-generated (regenerate with Nova, do not hand-edit): root and package `README.md` (`nova generate must-haves read-me` and the `read-me` recipes), `.env.sample` (`nova generate must-haves dotenv`), `.gitignore` (`nova generate must-haves ignore-files` from `ignoreFiles`), `.github/workflows/nova-*.yml` (from `workflows` in `nova.config.json`), the `.github/ISSUE_TEMPLATE/` files (from `github.issueTemplate`), and `packages/ntfy-reverse-proxy/CHANGELOG.md` (`nova utility changelog` from `.changelog/`).
- CLI-generated: `wrangler.toml` and the Worker bundle config (`generate`); `worker-configuration.d.ts` (`scripts/generate-wrangler-types.mjs`).
- Adding or changing an interpreter: update the files listed under Manifest and Configuration Rules and its page in `apps/docs/docs/interpreters/`.
- Changing the configuration contract: update `lib/schema.ts`, `config.sample.json`, and `apps/docs/docs/getting-started/configuration.mdx`.

## Publishing and Deployment

### Release Process

1. Run `npm run manage -- validate` to verify config integrity before deploying the Worker.

### CI/CD Workflows

| Workflow file                                       | Trigger                                      | What it does                                                                                |
|-----------------------------------------------------|----------------------------------------------|---------------------------------------------------------------------------------------------|
| `nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue opened/closed, comment created/edited  | Apply GitHub Sponsors-based support policy                                                  |
| `nova-lock-inactive-issues-lock-inactive.yml`       | Weekly cron or manual                        | Lock inactive issues and pull requests                                                      |
| `nova-publish-project.yml`                          | `v*` tag push or manual (dry run by default) | Build, then publish the package to npm and GitHub Packages and the docs to Cloudflare Pages |

### Environments

| Environment        | URL / Identifier                                                 | Purpose                                           |
|--------------------|------------------------------------------------------------------|---------------------------------------------------|
| Cloudflare Workers | Custom domains under `settings.base_domain` in `config.json`     | Notification gateway deployed by `npm run deploy` |
| npm                | https://www.npmjs.com/package/ntfy-reverse-proxy                 | Published package                                 |
| GitHub Packages    | `ntfy-reverse-proxy` package on `cbnventures/ntfy-reverse-proxy` | Published package mirror                          |
| Cloudflare Pages   | https://nrp.cbnventures.io/                                      | Documentation site                                |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
move future intentions to VISION.md, and leave historical context to git and the changelog.
-->
