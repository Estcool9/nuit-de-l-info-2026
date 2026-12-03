# Architecture

## Design

Use a modular monolith: one web application, one build and one deployment, with clear source boundaries between projects and challenge modules.

Do not introduce micro-frontends or separate services unless a challenge has a real runtime requirement that cannot be handled by a module.

## Main layers

~~~text
Web application
  ├── Shared shell
  │    ├── navigation
  │    ├── project index
  │    ├── challenge index
  │    └── global accessibility and design tokens
  ├── Project modules
  │    ├── Nuit de l'Info 2026
  │    │    ├── challenge modules
  │    │    └── integration adapters
  │    └── DEMAIN
  └── Shared packages
       ├── UI components
       ├── typed contracts
       └── reusable utilities
~~~

## Folder boundaries

~~~text
src/
  app/
  components/
  routes/
  styles/

packages/
  contracts/
  ui/

projects/
  registry.json
  nuit-de-l-info/
    README.md
    AGENTS.md
    brief/
    challenges/
      _template/
    integrations/
      _template/
    docs/
  demain/
    README.md
    src/
    tests/

docs/
tests/
~~~

## Project registry

projects/registry.json is the source of truth for top-level projects. Each entry has:

- id: stable kebab-case identifier
- name: visitor-facing name
- summary: one sentence
- route: stable URL
- status: planned, active, prototype or archived
- owner: person or agent responsible for the folder
- entry: module entry point
- docs: project README

The shared shell reads this registry. Adding a project must not require edits to unrelated projects.

## Challenge registry

The Nuit de l'Info challenge catalogue lives under projects/nuit-de-l-info/challenges/catalog.json. Each record stores:

- id and title
- partner
- official source URL
- themes
- research status
- integration type
- planned module path
- acceptance criteria

A listing page is not a full brief. Mark a challenge as listing-only until its detailed page and deliverables have been reviewed.

## Challenge module interface

A challenge module owns its own UI, state, styles and tests. The host shell should know only its metadata and route.

Recommended module shape:

~~~text
challenges/<challenge-id>/
  README.md
  module.json
  src/
  tests/
  assets/
~~~

Do not modify the global shell to implement a challenge. Export a small React entry component or route registration and document the expected props.

## Integration adapters

Cross-cutting capabilities live in integrations/:

- MCP tools and server
- P2P transport
- terminal representation
- privacy and consent
- document analysis
- offline and local-first support
- IoT data providers

Adapters expose typed interfaces. They must not import challenge-specific UI or own global navigation.

## State and data

- Keep public reference data in version-controlled JSON or TypeScript.
- Mark simulated sensor values and fictional future scenarios.
- Use local storage only when a clear visitor benefit exists.
- Do not send visitor data to a server by default.
- Keep optional APIs behind adapters and provide a local fallback.

## Adding a project

1. Create a folder under projects/.
2. Add README.md and AGENTS.md.
3. Add a project record to projects/registry.json.
4. Create the route or entry component.
5. Add tests and integration notes.
6. Open a pull request.

## Adding a challenge

1. Read the detailed official challenge brief.
2. Create a folder from challenges/_template/.
3. Add metadata, acceptance criteria and tests.
4. Work only in that folder.
5. Ask the maintainer to update the shared catalogue after the module is ready.
6. Open a pull request.

## Deployment

The production app builds once and serves the whole workspace. Only the maintainer configures Coolify. No contributor needs deployment access.
