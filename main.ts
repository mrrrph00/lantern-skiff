// Lantern Skiff — Dawn Courier: an original browser flight game.
// You pilot a small lantern-courier skiff over a dawn archipelago of pine
// islands, lighthouses and lit runways. Fly through the gold lantern rings
// in order (+250 and +8 seconds each), watch altitude, speed and heading
// on the HUD, manage throttle and stall, then land gently on the runway
// with at least three lanterns lit for the delivery bonus. Chase and
// cockpit cameras (C), keyboard and mouse steering, procedural engine
// and chime audio, all hand-drawn canvas vector art in game/index.html
// with no network requests and no external libraries. This entrypoint
// copies the playable game and its screenshots into the output directory
// and writes the judge's dossier with the vendored make.fun game library
// from the competition kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 163840 }));
console.log("Lantern Skiff dossier written to", out);
