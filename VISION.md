# VISION.md

<!--
VISION.md records the durable product intent behind the repository. Describe why the project
exists, what it should become, and the boundaries that should continue to guide it. Current
repository mechanics, commands, and implementation rules belong in PROJECT_RULES.md.

Keep the top-level sections below in this order. If important vision material does not fit any
canonical section, add a descriptive third-level heading under "Additional Vision Notes" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifests or configuration when relevant.

Follow the "Vision and Project Rules" section of conventions/nova.md: write no counts, leave
history and shipped roadmap items to git and the changelog, and keep this guide comment under any
section that has no content yet instead of writing filler.
-->

## Purpose

### Origin

Jacky (founder) built this project to receive bug alerts for the [homebridge-adt-pulse](https://github.com/mrjackyliang/homebridge-adt-pulse) plugin, so issues could be caught and fixed before users had to report them on GitHub.

### Problem Statement

Self-hosted ntfy users who receive webhooks and emails from multiple services (Synology NAS, Homebridge, Statuspage.io, pfSense, etc.) have no unified way to route, transform, and reliably deliver those notifications to ntfy servers. Direct source-to-ntfy setups lack failover, produce raw or hard-to-read notifications, and break silently when the target server is down. No existing tool sits between notification sources and ntfy to handle interpretation, formatting, and high-availability delivery.

### Target Audience

- **Self-hosters with multiple ntfy servers** — Users running ntfy on home servers (e.g., Synology NAS) who want redundancy and failover so notifications are never missed, even when a server hasn't booted yet.
- **Developers and power users** — People who receive webhooks and alert emails from services and tools (monitoring, CI/CD, status pages, firewalls) and want them delivered as clean, readable ntfy notifications without writing custom glue code for each source.
- **Guided-setup users** — Users who want a simple setup experience: install a global package, run an interactive CLI, deploy. No config file hand-editing required.

### Value Proposition

ntfy-reverse-proxy is a Cloudflare Workers-based notification gateway that transforms webhooks and emails from many services into well-formatted ntfy notifications with automatic server failover. It separates server infrastructure (where to send) from notification contexts (what to send and how to interpret it), managed through an interactive CLI rather than manual config editing.

## Product Direction

### Principles

<!-- List the durable product beliefs and trade-offs that should guide future decisions. -->

### Scope

<!-- Define the capabilities and responsibilities that belong to this project. Describe durable boundaries rather than a release-specific checklist. -->

### Explicit Non-Goals

<!-- List responsibilities the project intentionally does not accept, with a short rationale for each. -->

## Product Design

### Core Capabilities

- **HTTP and email intake** — Each context receives either HTTP webhooks on its own subdomain or emails sent to its own address under the base domain.
- **Interpretation** — The context's interpreter turns the source payload into a standard notification (title, body, priority, tags, attachments).
- **Formatting and splitting** — Notifications are formatted for ntfy, and long bodies are split into numbered parts.
- **Durable delivery** — Every notification is queued in a per-context outbox and delivered in order, in `send-once` (primary first, then fallbacks) or `send-all` mode, with retries when servers are unreachable.
- **Access control** — HTTP contexts can require a bearer token, short-lived session tokens, or a secret path; email contexts can restrict allowed senders.
- **Error reporting** — Authentication and interpretation failures can be forwarded to a per-context error topic.
- **CLI management** — An interactive menu and direct commands manage servers, contexts, and settings, validate the configuration, and deploy the Worker to Cloudflare.

### User Experience

Users install the package, run the CLI, and configure servers and contexts through the interactive menu. Deploy generates the Cloudflare configuration, checks readiness, and publishes the Worker, so users never edit Wrangler files by hand.

### Domain Model

<!-- Define the durable entities, relationships, states, or concepts that shape the product. Use a diagram or table when it improves clarity. -->

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                                                          | Alternatives                                                |
|---------------------------------------------------------------------------------------|-------------------------------------------------------------|
| Transforms webhooks and emails into formatted notifications via built-in interpreters | Direct webhook-to-ntfy requires custom scripts per service  |
| Automatic server failover with primary/backup ordering                                | Single-server setups fail silently when the server is down  |
| Interactive CLI for config management                                                 | Manual TOML/YAML/JSON editing                               |
| Proxy runs on Cloudflare's edge, shielding origin server IPs                          | Traditional reverse proxies expose your server's IP address |
| Smart message splitting for large payloads                                            | Large messages either truncated or sent as file attachments |

## Risks and Future

### Risks

<!-- Record assumptions, technical constraints, adoption risks, or product risks that could materially affect success. -->

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Route, transform, and reliably deliver webhooks and emails to ntfy from the edge.

### Elevator Pitch

ntfy-reverse-proxy is a notification gateway that runs on Cloudflare Workers and sits between your webhook and email sources and your ntfy servers. It transforms raw payloads from services like Statuspage.io, Synology DSM, and pfSense into clean, formatted notifications using built-in interpreters. Configure multiple ntfy servers with automatic failover so you never miss a notification, even when your primary server is down. Set everything up through an interactive CLI -- no YAML or TOML editing required.

### Key Features

- **Built-in interpreters** — Out-of-the-box support for Statuspage.io, Synology DSM, Seerr, UniFi, pfSense, ntfy JSON, and plain text, plus the alerts that Outpost, Mailmask, pfSense Actions, Transmission VPN, and Discord Stonker Bot send.
- **Webhooks and emails** — Receive notifications over HTTP or through Cloudflare Email Routing.
- **Server failover** — Define a primary ntfy server per context with ordered fallbacks. If the primary is unreachable, the notification is delivered via the next available server with a note that the primary was down.
- **Durable delivery** — Notifications wait in a per-context outbox and are retried in order while servers are unreachable.
- **Interactive CLI** — Manage servers, contexts, and settings through a terminal UI. Auto-generates Cloudflare config on deploy.
- **Smart message splitting** — Large payloads are automatically split into numbered parts that fit within ntfy's message size limits.
- **Debug mode** — Toggle detailed response output with sensitive values masked for safe troubleshooting.
- **Edge deployment** — Runs on Cloudflare Workers for low-latency, globally distributed notification routing.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term            | Definition                                                                                                                                                                                                            |
|-----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Context         | A notification source configuration. Defines its type (HTTP or email), ID, interpreter, topic, server list, and delivery mode. Each source (e.g., a Synology NAS, a Statuspage subscription) maps to one context.     |
| Context ID      | The identifier that routes to a context: the subdomain for an HTTP context, the address local part for an email context.                                                                                              |
| Server          | An ntfy server instance defined by URL, name, and authentication token. Servers are defined once and referenced by name from contexts.                                                                                |
| Interpreter     | A module that transforms a raw webhook or email payload into a standardized notification object (title, body, priority, tags, etc.). Interpreters are maintained by the project; users select from the available set. |
| Pipeline        | The processing stages a webhook or email passes through in the Worker, from receiving and routing through interpretation, formatting, and splitting to delivery and the response.                                     |
| Primary server  | The preferred ntfy server for a context, tried first in `send-once` mode. If unreachable, fallback servers are tried in order.                                                                                        |
| send-once       | Delivery mode that tries the primary server first, then fallbacks in order. Stops on first success.                                                                                                                   |
| send-all        | Delivery mode that sends to every server in the context's list.                                                                                                                                                       |
| Delivery outbox | The per-context durable queue that holds notifications until they are delivered or expire.                                                                                                                            |
| Smart split     | Automatic splitting of notification bodies exceeding about 4,000 bytes into numbered message parts.                                                                                                                   |
| Error topic     | An optional ntfy topic per context where authentication or interpretation failures are forwarded, so the user knows a webhook or email couldn't be processed.                                                         |
| Secret path     | An optional unguessable path under `/inbound/` that an HTTP context requires; any other path answers as if the context does not exist.                                                                                |
| Session         | Optional short-lived bearer tokens an HTTP context issues on its `/session` path and requires on every other request.                                                                                                 |
| Base domain     | The single domain (e.g., `ntfy.example.com`) under which every context subdomain is registered as a Cloudflare custom domain route and every email context address is created.                                        |
| Landing page    | The HTML page served on GET requests, titled "Reverse Proxy for ntfy" with a link to the GitHub repository, plus optional masked debug config output.                                                                 |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
