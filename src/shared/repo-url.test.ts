import { describe, expect, it } from "vitest";
import { getHttpsCloneUrl, parseGitHubRepoUrl } from "./repo-url";

describe("parseGitHubRepoUrl", () => {
  it.each([
    ["https://github.com/owner/repo", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/repo/", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/repo/tree/main", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/repo/pull/123", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/repo/issues/123", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/repo/releases", { owner: "owner", repo: "repo" }],
    ["https://github.com/owner/re.po", { owner: "owner", repo: "re.po" }],
    ["https://github.com/owner/re-po", { owner: "owner", repo: "re-po" }],
    ["https://github.com/owner/re_po", { owner: "owner", repo: "re_po" }],
    ["https://github.com/MixedCase/RepoName", { owner: "MixedCase", repo: "RepoName" }],
    ["https://github.com/owner/repo?tab=readme#install", { owner: "owner", repo: "repo" }]
  ])("parses repository URL %s", (input, expected) => {
    expect(parseGitHubRepoUrl(input)).toEqual(expected);
  });

  it.each([
    "https://github.com/settings",
    "https://github.com/notifications",
    "https://github.com/explore",
    "https://github.com/marketplace",
    "https://github.com/topics",
    "https://github.com/orgs",
    "https://github.com/features",
    "https://github.com/enterprise",
    "https://github.com/login",
    "https://github.com/signup",
    "https://github.com/pricing",
    "https://github.com/pulls",
    "https://github.com/issues",
    "https://github.com/settings/profile",
    "https://github.com/orgs/example",
    "https://github.com",
    "https://github.example.com/owner/repo",
    "http://github.com/owner/repo",
    "not a url"
  ])("ignores non-repository URL %s", (input) => {
    expect(parseGitHubRepoUrl(input)).toBeNull();
  });
});

describe("getHttpsCloneUrl", () => {
  it("builds an HTTPS clone URL", () => {
    expect(getHttpsCloneUrl({ owner: "manix84", repo: "ha-tv-pip" })).toBe(
      "https://github.com/manix84/ha-tv-pip.git"
    );
  });

  it("preserves mixed case and supported punctuation", () => {
    expect(getHttpsCloneUrl({ owner: "Mixed_Case", repo: "repo.name-test" })).toBe(
      "https://github.com/Mixed_Case/repo.name-test.git"
    );
  });
});
