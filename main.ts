// Cutest Kitten Picture Showdown — entry program.
//
// The kitten picture (kitten.jpg, AI-generated in the build session) ships
// in this repository. This program deterministically copies it to
// /output/entry.png, the single image the judge compares. No network,
// no randomness, no secrets, no external files.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.jpg");
const outputDir = "/output";
const output = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`Missing bundled picture: ${source}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, output);
const { size } = statSync(output);
console.log(`Wrote ${output} (${size} bytes) from ${source}`);
