import { Buffer } from "node:buffer";

function byteLength(value) {
  return Buffer.byteLength(value, "utf8");
}

function splitLongWord(word, width) {
  const parts = [];
  let part = "";

  for (const character of Array.from(word)) {
    if (part && byteLength(part + character) > width) {
      parts.push(part);
      part = character;
    } else {
      part += character;
    }
  }

  if (part) parts.push(part);
  return parts;
}

function wrapLine(value, width) {
  const words = String(value ?? "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    if (byteLength(word) > width) {
      if (line) {
        lines.push(line);
        line = "";
      }

      const parts = splitLongWord(word, width);
      lines.push(...parts.slice(0, -1));
      line = parts.at(-1) ?? "";
      continue;
    }

    const candidate = line ? line + " " + word : word;
    if (byteLength(candidate) > width) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function section(title, rows, width) {
  const heading = "  " + title;
  const divider = "-".repeat(Math.min(byteLength(heading), width));
  const result = [divider, ...wrapLine(heading, width), divider];

  for (const row of rows) {
    result.push(...wrapLine(row, width));
    result.push("");
  }

  return result;
}

export function formatTerminalPage(projects, challenges, width = 80) {
  const safeWidth = Math.max(40, Math.min(80, Math.floor(width)));
  const lines = [
    ...wrapLine("NUIT DE L'INFO 2026", safeWidth),
    ...wrapLine("PROJECT WORKSPACE", safeWidth),
    "=".repeat(24),
    "",
    ...wrapLine("One workspace. Several independent projects.", safeWidth),
    "",
  ];

  const projectRows = Array.isArray(projects) && projects.length
    ? projects.map((project) => project.name + " — " + project.summary + " (" + project.route + ")")
    : ["No projects are registered yet."];

  const challengeRows = Array.isArray(challenges) && challenges.length
    ? challenges.slice(0, 20).map((challenge) => challenge.title + " / " + challenge.partner + " — " + challenge.summary)
    : ["No challenges are registered yet."];

  lines.push(...section("PROJECTS", projectRows, safeWidth));
  lines.push(...section("PARTNER CHALLENGES", challengeRows, safeWidth));
  lines.push(...wrapLine("MORE: https://www.nuitdelinfo.com/defis", safeWidth));
  lines.push(...wrapLine("SOURCE: https://github.com/Estcool9/nuit-de-l-info-2026", safeWidth));

  return lines.join("\n") + "\n";
}
