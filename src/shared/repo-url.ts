export interface GitHubRepo {
  owner: string;
  repo: string;
}

const RESERVED_TOP_LEVEL_PATHS = new Set([
  "settings",
  "notifications",
  "explore",
  "marketplace",
  "topics",
  "orgs",
  "features",
  "enterprise",
  "login",
  "signup",
  "pricing",
  "pulls",
  "issues"
]);

export function parseGitHubRepoUrl(input: string | URL): GitHubRepo | null {
  const url = toUrl(input);

  if (!url || url.protocol !== "https:" || url.hostname !== "github.com") {
    return null;
  }

  const [owner, repo, ...rest] = url.pathname.split("/").filter(Boolean);

  if (!owner || !repo || RESERVED_TOP_LEVEL_PATHS.has(owner.toLowerCase())) {
    return null;
  }

  if (!isValidPathSegment(owner) || !isValidPathSegment(repo)) {
    return null;
  }

  if (rest.length > 0 && rest[0] === "") {
    return null;
  }

  return { owner, repo };
}

export function getHttpsCloneUrl(repo: GitHubRepo): string {
  return `https://github.com/${repo.owner}/${repo.repo}.git`;
}

function toUrl(input: string | URL): URL | null {
  if (input instanceof URL) {
    return input;
  }

  try {
    return new URL(input);
  } catch {
    return null;
  }
}

function isValidPathSegment(segment: string): boolean {
  return /^[A-Za-z0-9._-]+$/.test(segment);
}
