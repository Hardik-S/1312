import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const appSource = readFileSync(new URL("./app.js", import.meta.url), "utf8");

assert.match(
  appSource,
  /data-format="\$\{control\.format\}"/,
  "rendered slider controls should preserve their declared display formatter"
);

assert.match(
  appSource,
  /control\.getAttribute\("data-format"\)\s*\|\|/,
  "input handler should prefer the rendered control formatter over key-name heuristics"
);

