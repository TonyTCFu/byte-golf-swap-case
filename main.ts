import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const file = fs.readdirSync(input)[0];
const swapped = fs.readFileSync(`${input}/${file}`, "utf8")
  .replace(/[a-z]/gi, c => c < "a" ? c.toLowerCase() : c.toUpperCase());
fs.writeFileSync(`${output}/${file.slice(0, -2)}out`, swapped);
