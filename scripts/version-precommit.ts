import { execFileSync } from "node:child_process";

const VERSION_RELEVANT_PATHS = [
  /^src\//,
  /^manifests\//,
  /^scripts\//,
  /^vite\.config\.ts$/,
  /^vitest\.config\.ts$/,
  /^tsconfig\.json$/,
  /^package(-lock)?\.json$/
];

const changedFiles = getChangedFiles();

if (changedFiles.length === 0) {
  process.exit(0);
}

const hasVersionRelevantChange = changedFiles.some((file) =>
  VERSION_RELEVANT_PATHS.some((pattern) => pattern.test(file))
);

if (!hasVersionRelevantChange) {
  console.log("Skipping version pre-commit check for docs-only or non-extension changes.");
  process.exit(0);
}

execFileSync("npm", ["run", "version:check"], { stdio: "inherit" });

function getChangedFiles(): string[] {
  const output = execFileSync("git", ["diff", "--cached", "--name-only"], {
    encoding: "utf8"
  });

  return output
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
