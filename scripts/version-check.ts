import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

interface VersionedJson {
  version: string;
}

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const packageJson = await readJson<VersionedJson>("package.json");
const chromeManifest = await readJson<VersionedJson>("manifests/chrome.json");
const firefoxManifest = await readJson<VersionedJson>("manifests/firefox.json");

const versions = new Map([
  ["package.json", packageJson.version],
  ["manifests/chrome.json", chromeManifest.version],
  ["manifests/firefox.json", firefoxManifest.version]
]);

const uniqueVersions = new Set(versions.values());

if (uniqueVersions.size > 1) {
  const details = Array.from(versions.entries())
    .map(([file, version]) => `${file}: ${version}`)
    .join("\n");

  throw new Error(`Version mismatch:\n${details}`);
}

async function readJson<T>(path: string): Promise<T> {
  return JSON.parse(await readFile(resolve(rootDir, path), "utf8")) as T;
}
