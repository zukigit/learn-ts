// Importing a .js file: TypeScript reads the types from legacy.d.ts next to it.
import { slugify, VERSION, createLogger, type Logger } from "./legacy.js";
// Load the global declarations (types only, nothing at runtime).
import type {} from "./globals.d.ts";

console.log(slugify("  Hello TypeScript World "), "v" + VERSION);

const logger: Logger = createLogger("app");
logger.log("typed via a .d.ts file");
// slugify(123); // ERROR: number is not assignable to string

// We promised these exist globally - now actually create them at runtime.
globalThis.APP_NAME = "learn-ts";
Array.prototype.last = function () {
  return this[this.length - 1];
};

console.log("APP_NAME:", APP_NAME);
console.log("[1, 2, 3].last():", [1, 2, 3].last());

// `declare` for a single value without defining it.
declare const BUILD_TIME: string | undefined; // pretend a bundler injects this
console.log("BUILD_TIME:", typeof BUILD_TIME === "undefined" ? "(not injected)" : BUILD_TIME);

// Most npm packages ship their own .d.ts. For those that don't, the
// community writes them in DefinitelyTyped:  npm i -D @types/<package>
// This repo already uses one: @types/node.
