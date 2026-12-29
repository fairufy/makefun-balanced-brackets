import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Iterative stack over ()[]{}: a line is balanced only when every closer
// matches the most recent opener and the stack ends empty. LF-only splitting.
const inputDir = "/input";
const outputDir = "/output";
const fileName = readdirSync(inputDir).find((file) => file.endsWith(".in"))!;
const testId = fileName.slice(0, -3);
const text = readFileSync(`${inputDir}/${fileName}`, "utf8");
const lines = text.split("\n");
lines.pop();

const verdicts: string[] = [];
for (const line of lines) {
  const openBrackets: string[] = [];
  let balanced = true;
  for (const character of line) {
    if (character === "(" || character === "[" || character === "{") {
      openBrackets.push(character);
    } else if (character === ")" || character === "]" || character === "}") {
      const opener = openBrackets.pop();
      const matches =
        (character === ")" && opener === "(") ||
        (character === "]" && opener === "[") ||
        (character === "}" && opener === "{");
      if (!matches) {
        balanced = false;
        break;
      }
    }
  }
  verdicts.push(balanced && openBrackets.length === 0 ? "true" : "false");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${testId}.out`, verdicts.join("\n") + "\n");
