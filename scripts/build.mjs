// Copies src/ to www/ and bundles app.js (with Capacitor plugins) into one file.
import { build } from "esbuild";
import { cpSync, rmSync, mkdirSync } from "node:fs";
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
cpSync("src/index.html", "www/index.html");
cpSync("src/fonts.css", "www/fonts.css");
cpSync("src/fonts", "www/fonts", { recursive: true });
// TEST_BUILD=1 (set only by the GitHub test-app workflow) adds a button that unlocks the full version without buying.
const test = process.env.TEST_BUILD === "1";
await build({ entryPoints: ["src/app.js"], bundle: true, minify: true, format: "iife", target: ["es2020", "safari15"], outfile: "www/app.bundle.js",
  define: { __TEST_BUILD__: JSON.stringify(test) } });
console.log(test ? "Built www/ (test build: unlock button on)" : "Built www/");
