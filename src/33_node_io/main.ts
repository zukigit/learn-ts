import { readFile, writeFile, mkdir, readdir, rm, appendFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import readline from "node:readline/promises";

// ---- Command-line arguments ----
// npm run lesson 33 -- hello world   ->  ["hello", "world"]
const args = process.argv.slice(2);
console.log("args:", args);

// ---- Environment variables ----
console.log("HOME:", process.env["HOME"] ?? "(not set)");
const mode = process.env["MODE"] ?? "dev";
console.log("MODE:", mode);

// ---- Paths ----
const dir = path.join(os.tmpdir(), "learn-ts-io");
const file = path.join(dir, "notes.txt");
console.log("file:", file, "ext:", path.extname(file));
console.log("this lesson folder:", path.basename(import.meta.dirname));

// ---- Files (async, promise-based) ----
await mkdir(dir, { recursive: true });
await writeFile(file, "line 1\n", "utf8");
await appendFile(file, "line 2\n");
const content = await readFile(file, "utf8");
console.log("content:", content.trim().split("\n"));
console.log("exists?", existsSync(file), "dir:", await readdir(dir));

// JSON file round-trip
const jsonFile = path.join(dir, "data.json");
await writeFile(jsonFile, JSON.stringify({ count: 1, tags: ["a"] }, null, 2));
const data = JSON.parse(await readFile(jsonFile, "utf8")) as { count: number };
console.log("json count:", data.count);

await rm(dir, { recursive: true, force: true });

// ---- stdout / stderr ----
process.stdout.write("no newline... ");
process.stdout.write("then newline\n");
console.error("(this goes to stderr)");

// ---- stdin ----
// Interactive if you run it in a terminal; or pipe data in:
//   echo -e "Ann\n3 4" | npx tsx src/33_node_io/main.ts
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
if (process.stdin.isTTY) {
  const name = await rl.question("What's your name? ");
  console.log(`Hello, ${name || "stranger"}!`);
  rl.close();
} else {
  // Read every piped line.
  const lines: string[] = [];
  for await (const line of rl) lines.push(line);
  console.log("piped lines:", lines);
}

// ---- Exit codes ----
// process.exit(1) ends the program with an error code (0 = success).
process.exitCode = 0;
