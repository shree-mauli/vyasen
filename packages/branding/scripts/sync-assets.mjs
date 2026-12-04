import console from "node:console";
import { access, copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const packageDirectory = path.resolve(scriptDirectory, "..");
const repositoryDirectory = path.resolve(packageDirectory, "..", "..");
const assetsDirectory = path.join(packageDirectory, "assets");
const runtimeAssets = [
  "logos/horizontal/vyasen-dark-transparent.svg",
  "logos/horizontal/vyasen-light-transparent.svg",
  "logos/sizes/light/vyasen-400.png",
  "logos/symbol/vyasen-dark-transparent.svg",
  "logos/symbol/vyasen-light-transparent.svg",
  "logos/tagline/vyasen-dark-transparent.svg",
  "logos/tagline/vyasen-light-transparent.svg",
  "logos/vertical/vyasen-dark-transparent.svg",
  "logos/vertical/vyasen-light-transparent.svg",
  ...["dark", "light"].flatMap((theme) =>
    [
      "favicon.svg",
      "favicon.ico",
      "favicon-16.png",
      "favicon-32.png",
      "favicon-48.png",
    ].map((fileName) => `platform/favicons/${theme}/${fileName}`),
  ),
  "platform/pwa/light/apple-touch-icon.png",
].sort();
const targets = {
  web: path.join(repositoryDirectory, "apps", "web", "public", "branding"),
  docs: path.join(repositoryDirectory, "apps", "docs", "static", "branding"),
};

function getSelectedTargets() {
  const targetIndex = process.argv.indexOf("--target");
  if (targetIndex === -1) return Object.entries(targets);

  const targetName = process.argv[targetIndex + 1];
  if (!targetName || !Object.hasOwn(targets, targetName)) {
    throw new Error(
      `Invalid --target value. Expected one of: ${Object.keys(targets).join(", ")}.`,
    );
  }

  return [[targetName, targets[targetName]]];
}

async function syncTarget(targetName, targetDirectory) {
  await mkdir(targetDirectory, { recursive: true });

  for (const relativePath of runtimeAssets) {
    const sourcePath = path.join(assetsDirectory, relativePath);
    try {
      await access(sourcePath);
      const sourceStat = await stat(sourcePath);
      if (!sourceStat.isFile()) {
        throw new Error(`Required branding asset is not a file: ${sourcePath}`);
      }
    } catch (error) {
      if (
        error instanceof Error &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        throw new Error(`Required branding asset is missing: ${sourcePath}`, {
          cause: error,
        });
      }
      throw error;
    }

    const destinationPath = path.join(targetDirectory, relativePath);
    await mkdir(path.dirname(destinationPath), { recursive: true });
    await copyFile(sourcePath, destinationPath);
  }

  console.log(`Synchronized branding assets for ${targetName}.`);
}

async function main() {
  for (const [targetName, targetDirectory] of getSelectedTargets()) {
    await syncTarget(targetName, targetDirectory);
  }
}

main().catch((error) => {
  console.error(
    `Branding asset synchronization failed: ${
      error instanceof Error ? error.message : String(error)
    }`,
  );
  process.exitCode = 1;
});
