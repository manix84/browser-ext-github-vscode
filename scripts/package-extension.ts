import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import archiver from "archiver";
import type { BrowserTarget } from "./build-shared";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = process.argv[2] as BrowserTarget | undefined;

if (target !== "chrome" && target !== "firefox") {
  throw new Error("Usage: tsx scripts/package-extension.ts <chrome|firefox>");
}

await packageExtension(target);

async function packageExtension(browser: BrowserTarget): Promise<void> {
  const sourceDir = resolve(rootDir, `dist/${browser}`);
  const packageDir = resolve(rootDir, "packages");
  const outputPath = resolve(packageDir, `browser-ext-github-vscode-${browser}.zip`);

  await mkdir(packageDir, { recursive: true });

  const output = createWriteStream(outputPath);
  const archive = archiver("zip", { zlib: { level: 9 } });

  const finished = new Promise<void>((resolvePromise, reject) => {
    output.on("close", resolvePromise);
    output.on("error", reject);
    archive.on("error", reject);
  });

  archive.pipe(output);
  archive.directory(sourceDir, false);
  await archive.finalize();
  await finished;
}
