// Run a lesson by its folder name (or just its number).
//   npm run lesson 01_hello_world
//   npm run lesson 7
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const arg = process.argv[2];
const lessons = readdirSync("src").sort();

if (!arg) {
  console.log("Usage: npm run lesson <name|number>\n\nLessons:");
  for (const l of lessons) console.log("  " + l);
  process.exit(1);
}

const match =
  lessons.find((l) => l === arg) ??
  lessons.find((l) => /^\d+$/.test(arg) && l.startsWith(arg.padStart(2, "0") + "_"));

if (!match) {
  console.error(`No lesson found for "${arg}". Run "npm run lesson" to list them.`);
  process.exit(1);
}

const result = spawnSync("npx", ["tsx", `src/${match}/main.ts`, ...process.argv.slice(3)], {
  stdio: "inherit",
});
process.exit(result.status ?? 1);
