import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

export type BrowserTarget = "chrome" | "firefox";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function buildBrowser(target: BrowserTarget): Promise<void> {
  const viteOutDir = resolve(rootDir, `dist/.vite-${target}`);
  const browserOutDir = resolve(rootDir, `dist/${target}`);

  await rm(viteOutDir, { recursive: true, force: true });
  await rm(browserOutDir, { recursive: true, force: true });
  await build({ build: { outDir: viteOutDir }, configFile: resolve(rootDir, "vite.config.ts") });
  await mkdir(browserOutDir, { recursive: true });
  await cp(viteOutDir, browserOutDir, { recursive: true });
  await copyManifest(target, browserOutDir);
  await copyIcons(browserOutDir);
}

async function copyManifest(target: BrowserTarget, browserOutDir: string): Promise<void> {
  const source = resolve(rootDir, `manifests/${target}.json`);
  const manifest = await readFile(source, "utf8");
  await writeFile(resolve(browserOutDir, "manifest.json"), `${manifest.trim()}\n`);
}

async function copyIcons(browserOutDir: string): Promise<void> {
  const iconsDir = resolve(rootDir, "public/icons");

  if (!(await pathExists(iconsDir))) {
    return;
  }

  const iconFiles = (await readdir(iconsDir)).filter((file) => file !== ".gitkeep");

  if (iconFiles.length === 0) {
    return;
  }

  await cp(iconsDir, resolve(browserOutDir, "icons"), {
    recursive: true
  });
}

async function pathExists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}
