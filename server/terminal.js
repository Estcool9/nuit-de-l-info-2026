function wrapLine(value, width) {
  const words = String(value ?? "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    if (word.length > width) {
      if (line) lines.push(line);
      line = "";
      for (let index = 0; index < word.length; index += width) {
        const part = word.slice(index, index + width);
        if (part.length === width) lines.push(part);
        else line = part;
      }
      continue;
    }

    const next = line ? line + " " + word : word;
    if (next.length > width) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function section(title, rows, width) {
  const divider = "-".repeat(Math.min(title.length + 4, width));
  const result = [divider, "  " + title, divider];
  for (const row of rows) {
    result.push(...wrapLine(row, width));
    result.push("");
  }
  return result;
}

export function formatTerminalPage(projects, challenges, width = 80) {
  const safeWidth = Math.max(40, Math.min(80, Math.floor(width)));
  const lines = [
    "NUIT DE L'INFO 2026",
    "PROJECT WORKSPACE",
    "=".repeat(24),
    "",
    "One workspace. Several independent projects.",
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
  lines.push("MORE: https://www.nuitdelinfo.com/defis");
  lines.push("SOURCE: https://github.com/Estcool9/nuit-de-l-info-2026");
  return lines.join("\n") + "\n";
}
