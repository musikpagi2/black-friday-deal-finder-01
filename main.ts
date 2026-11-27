// Deal Scout — black-friday-deal-finder-01 entry program (Node 22, stdlib only).
//
// What it does: takes this repository's app/ (the static deal-finder site) and
// screenshots/ and hands them to the grader by copying them into the output
// directory and writing dossier.json there with the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy and must stay unchanged: the
// scorer rebuilds the dossier with its own copy and compares byte for byte.
//
// Run locally to check the output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output; inside the
// grader it defaults to /output. The program writes the same bytes on every
// run: it copies files as they are and the dossier builder is deterministic.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps mirror the scorer's gate: at most 4 screenshots, each at most
// 256 KiB; at most 993 files and 16 MiB under app/; dossier text at most
// 160 KiB. buildDossier refuses anything past those limits, so a bad hand-in
// fails loudly here instead of silently passing the gate.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(outputDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), shotsDir, { recursive: true });
}

writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, DOSSIER_LIMITS),
);
