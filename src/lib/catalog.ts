export type ChallengeStatus = "reviewed" | "listed";
export type ChallengeModuleKind =
  | "challenge"
  | "integration"
  | "quality-gate"
  | "shared-package"
  | "design-system"
  | "cross-cutting"
  | "content"
  | "language";

export type Challenge = {
  id: string;
  title: string;
  partner: string;
  themes: string[];
  researchStatus: ChallengeStatus;
  sourceUrl: string;
  moduleKind: ChallengeModuleKind;
  summary: string;
};

export type ChallengeFilter = "all" | ChallengeStatus;

export function filterChallenges(
  challenges: Challenge[],
  query: string,
  filter: ChallengeFilter = "all",
): Challenge[] {
  const normalisedQuery = query.trim().toLocaleLowerCase("fr");

  return challenges.filter((challenge) => {
    const matchesStatus = filter === "all" || challenge.researchStatus === filter;
    if (!matchesStatus) return false;
    if (!normalisedQuery) return true;

    const searchable = [
      challenge.title,
      challenge.partner,
      challenge.summary,
      challenge.moduleKind,
      ...challenge.themes,
    ].join(" ").toLocaleLowerCase("fr");

    return searchable.includes(normalisedQuery);
  });
}

export function getChallengeById(challenges: Challenge[], id: string): Challenge | undefined {
  return challenges.find((challenge) => challenge.id === id);
}

export function countByResearchStatus(challenges: Challenge[]) {
  return challenges.reduce(
    (counts, challenge) => {
      counts[challenge.researchStatus] += 1;
      return counts;
    },
    { reviewed: 0, listed: 0 },
  );
}
