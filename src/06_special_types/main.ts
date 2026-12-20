// any: turns OFF type checking. Avoid it.
let anything: any = 5;
anything = "now a string";
// anything.foo.bar; // no compile error... but this would CRASH at runtime

// unknown: "I don't know the type yet". Safe version of any.
let input: unknown = JSON.parse('"hello"');
// input.toUpperCase(); // ERROR: 'input' is of type 'unknown'.
if (typeof input === "string") {
  // Inside this block TypeScript knows it's a string.
  console.log(input.toUpperCase());
}

// void: a function that returns nothing useful.
function logMessage(msg: string): void {
  console.log("LOG:", msg);
}
logMessage("hi");

// never: a function that NEVER returns (throws or loops forever).
function fail(message: string): never {
  throw new Error(message);
}

try {
  fail("something broke");
} catch (e) {
  console.log("caught:", (e as Error).message);
}

// never also appears when all cases are used up (see lesson 29).
function describe(x: string | number): string {
  if (typeof x === "string") return "string";
  if (typeof x === "number") return "number";
  const impossible: never = x; // x is `never` here
  return impossible;
}
console.log(describe(1), describe("a"));
