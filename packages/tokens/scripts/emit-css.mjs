import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { generateTokensCss } from "../dist/index.js";

const outPath = resolve(import.meta.dirname, "../dist/tokens.css");
writeFileSync(outPath, generateTokensCss(), "utf8");
console.log(`Emitted ${outPath}`);
