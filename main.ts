// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipeLines: string[] = [
  "Black Opium-inspired perfume (inspired-by only), 30.00g beginner batch, 15% fragrance.",
  "Weigh on a 0.01g scale. Top: pear accord 0.45g, pink pepper oil 0.15g. Heart: black coffee absolute 0.90g, jasmine absolute 0.60g, orange blossom absolute 0.45g. Base: vanilla absolute 1.35g, patchouli oil 0.30g, cedarwood oil 0.30g. Perfumer's alcohol 96%: 25.50g. Fragrance total 4.50g. Vanilla-coffee leads.",
  "Mix: warm thick absolutes in sealed vials in 35C water 5 minutes. In a clean 50ml amber bottle add base, then heart, then top, pour in alcohol, cap and swirl 60 seconds. Label date and ingredients.",
  "Macerate 14 days in darkness at 18-22C, shake 10 seconds daily; cure 7 more days untouched. Chill 2 hours, paper-filter only if cloudy, decant to a spray bottle. Spray a blotter first, wait 30 minutes.",
  "Patch test: 1 drop inside elbow, wait 24-48 hours; do not wear if red, itchy or burning. Never oils neat, or on broken skin, eyes or face. Flammable: keep from flame, heat and children.",
];

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
void botDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipeLines.join("\n") + "\n", "utf8");
