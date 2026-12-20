# 33 - Node.js I/O

Talking to the outside world: arguments, env vars, files, stdin/stdout.

## Key ideas

- `process.argv.slice(2)` - command-line arguments.
- `process.env["NAME"]` - environment variables (`string | undefined`).
- `node:path` - build paths safely: `path.join`, `basename`, `extname`.
- `node:fs/promises` - async file API: `readFile`, `writeFile`, `appendFile`,
  `mkdir`, `readdir`, `rm`.
- `import.meta.dirname` / `import.meta.filename` - current file location.
- `process.stdout.write` (no newline), `console.error` (stderr).
- `node:readline/promises` - read user input or piped lines.
- `process.exitCode = 1` or `process.exit(1)` - signal failure.
- `@types/node` gives TypeScript the types for all of Node's APIs.

## Example

```ts
import { readFile } from "node:fs/promises";
const text = await readFile("notes.txt", "utf8");
```

## Run it

```bash
npm run lesson 33_node_io -- hello world
MODE=prod npm run lesson 33
printf "Ann\n3 4\n" | npx tsx src/33_node_io/main.ts
```

## Try it yourself

- Make a tiny `wc` - count lines, words, chars of a file given as an argument.
- Read numbers from stdin and print their sum.
