// Prints what the adapter's dev dep-scan transform hands to the scanner for
// src/pages/index.astro. The `import.meta` line and everything up to the next
// line ending in a string literal have been hoisted out as an "import".
import { readFileSync } from "node:fs";
import { wrapFrontmatter } from "./node_modules/@astrojs/cloudflare/dist/rolldown-plugin-astro-frontmatter.js";

const source = readFileSync("src/pages/index.astro", "utf8");
const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)[1];

console.log(wrapFrontmatter(frontmatter));
