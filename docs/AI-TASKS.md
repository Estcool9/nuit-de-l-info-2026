# Tasks for external coding agents

These tasks are designed for agents that can return text and code but cannot access GitHub, Nextcloud or Coolify. Give one task to one agent at a time. Ask for complete file contents with exact paths.

## Task 1 — Neon: build the Cyber Escape module

**Folder ownership:** projects/nuit-de-l-info/challenges/cyber-escape/

**Prompt:**

You are implementing the Cyber Escape Challenge for a French student event site. Read the brief at https://www.nuitdelinfo.com/defis/01a205a9-f4a1-7e6a-8b5e-90b5bf3a70d6.

Build a self-contained React + TypeScript mini escape room that can be embedded inside an existing React application. It must not create a new application shell and must not edit any file outside projects/nuit-de-l-info/challenges/cyber-escape/.

Requirements:
- French visitor-facing UI; English code comments and README.
- An original mission with 4 short puzzles.
- Use at least three themes from the brief: cryptography, web security concepts, digital forensics, network analysis or reverse engineering.
- No real target scanning, no exploit code, no credential collection and no network calls.
- Add hints, progress, keyboard support, clear success and retry states.
- Keep all assets original CSS/SVG and lightweight.
- Respect prefers-reduced-motion and mobile widths.
- Export one React component with a small typed props interface.
- Add unit tests for the puzzle logic, answer validation and completion state.
- Add README, module.json and tests.
- Do not edit the global challenge catalogue, registry, shared shell, package.json or Toyota workflow.

Return every file with its full repository path, complete contents, and a short list of commands needed to test it. Do not claim tests pass unless you actually ran them.

## Task 2 — Hydrogen: build the Ctrl+Alt+Lab digital twin

**Folder ownership:** projects/nuit-de-l-info/challenges/ctrl-alt-lab/

**Prompt:**

Read the official brief at https://www.nuitdelinfo.com/defis/01a21de8-b424-7777-ba0f-f255a4769b1a.

Build a self-contained React + TypeScript digital-twin module for a connected object that supports the museum-of-human-achievements theme. No physical hardware is required.

Use a concrete concept such as a “living archive beacon” that monitors the condition of a digital museum artefact: temperature, humidity, light exposure and structural stability. All data must be labelled simulated.

Requirements:
- Typed sensor model with timestamp, unit, value and status.
- Deterministic demo dataset and a controllable live-simulation mode.
- A readable status view and a lightweight chart or timeline.
- Explain what each measurement means and what action a curator could take.
- No external API or hardware dependency.
- French UI, English documentation.
- Accessible controls, responsive layout and reduced-motion support.
- Export one React component.
- Add tests for value ranges, status calculation and deterministic replay.
- Add README and module.json.
- Only create files inside projects/nuit-de-l-info/challenges/ctrl-alt-lab/.
- Do not edit global registry, root app, package.json or workflows.

Return full file contents with paths and a concise integration note.

## Task 3 — Neon or Hydrogen: design the P2P module

**Folder ownership:** projects/nuit-de-l-info/integrations/p2p/

**Prompt:**

Read https://www.nuitdelinfo.com/defis/01a1ef0c-f62a-700e-ba82-d70f0da6c70f.

Propose a practical browser-to-browser sharing feature related to the museum project, such as a direct exchange of a curated achievement card or a collaborative exhibit note.

Deliver:
- a short architecture decision record;
- a typed transport interface;
- a minimal WebRTC DataChannel proof of concept;
- a no-peer fallback;
- tests for message validation and size limits;
- a clear explanation of discovery/signalling, persistence, moderation, trust and offline limitations.

Keep the central backend to the minimum. Do not add a hosted relay dependency. If manual QR/SDP exchange is the simplest reliable first version, explain and implement that. Do not edit shared files or other modules.

Return full file contents with paths.

## Task 4 — independent quality review

**Folder ownership:** docs/reviews/tps-quality-review.md

**Prompt:**

Review the repository structure and the Toyota TPS challenge. Read the public source:
- https://github.com/Haingue/nuitdelinfo2026
- https://www.nuitdelinfo.com/defis/01a22d66-47a5-78af-bc8f-61b1e59273e3

Focus on SonarCloud coverage, maintainability, security, dependency auditing, branch protection, commit rhythm and workflow conformance.

Deliver a concise report with:
- current gaps;
- likely disqualification risks;
- tests and checks we should add;
- a branch-protection recommendation;
- any conflict between the public prose and generated workflow;
- a prioritized 1-hour action plan.

Do not modify code or workflows. Do not suggest editing the Toyota-generated caller file.

## Task 5 — UX and accessibility review

**Folder ownership:** docs/reviews/ux-accessibility-review.md

**Prompt:**

Review the workspace and propose a practical accessibility and UX checklist for a one-night event website. Include keyboard use, focus, contrast, screen-reader labels, reduced motion, responsive states, loading and offline behaviour.

Do not rewrite the app. Return an ordered issue list with severity, affected route/module and concrete acceptance criteria.

## Handoff rules

The maintainer integrates outputs. Do not ask the external agent to access GitHub, Nextcloud, Coolify or any secret. Do not let two agents own the same folder.
