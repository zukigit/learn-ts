import { readFile } from "node:fs/promises";

// This lesson is mostly about the README and the tsconfig.json in the repo root.
// The code shows what some strict options catch.

// --- noUncheckedIndexedAccess (try enabling it in tsconfig.json) ---
const list = ["a", "b"];
const item = list[5]; // with the option ON, this is `string | undefined`
console.log("list[5] =", item);

// --- strictNullChecks (part of "strict") ---
function len(s: string | undefined): number {
  return s?.length ?? 0; // without the `?.`, strict mode reports an error
}
console.log("len:", len(undefined));

// --- noImplicitAny (part of "strict") ---
function shout(text: string) {
  // function shout(text) { ... }  <- ERROR with strict: implicitly has an 'any' type
  return text.toUpperCase();
}
console.log(shout("strict mode helps"));

// --- exactOptionalPropertyTypes (try enabling it) ---
type Opts = { color?: string };
const o: Opts = { color: undefined }; // with the option ON: ERROR
console.log("opts:", o);

// --- useUnknownInCatchVariables (part of "strict") ---
try {
  throw "a string, not an Error!";
} catch (e) {
  // e is `unknown`, so you must check before using it
  console.log("caught:", typeof e === "string" ? e : (e as Error).message);
}

// Print the effective compiler options of this repo.
const tsconfig = JSON.parse(await readFile(new URL("../../tsconfig.json", import.meta.url), "utf8"));
console.log("this repo's compilerOptions:", tsconfig.compilerOptions);
