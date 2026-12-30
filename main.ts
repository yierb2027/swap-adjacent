import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const text = readFileSync(inputDir + "/" + inputName, "utf8");
const answer = text.split("\n").map((line) => {
  const characters = [...line];
  for (let i = 0; i + 1 < characters.length; i += 2) {
    const first = characters[i];
    characters[i] = characters[i + 1];
    characters[i + 1] = first;
  }
  return characters.join("");
}).join("\n");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + inputName.replace(/\.in$/, ".out"), answer);
