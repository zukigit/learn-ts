// With "strict": true, null and undefined are NOT allowed unless you say so.
let name: string = "Ann";
// name = null; // ERROR: Type 'null' is not assignable to type 'string'.

let maybeName: string | null = null;
maybeName = "Bob";
console.log(name, maybeName);

type User = {
  name: string;
  address?: {
    city?: string;
  };
};

const ann: User = { name: "Ann", address: { city: "Osaka" } };
const bob: User = { name: "Bob" };

// Optional chaining ?. - stops and returns undefined if something is null/undefined.
console.log("ann city:", ann.address?.city);
console.log("bob city:", bob.address?.city);

// Nullish coalescing ?? - use a default ONLY for null/undefined.
console.log("bob city or default:", bob.address?.city ?? "unknown");

// ?? vs ||  -  || also replaces 0, "", false!
const volume = 0;
console.log("volume || 50 =", volume || 50); // 50 (probably a bug)
console.log("volume ?? 50 =", volume ?? 50); // 0  (correct)

// ??= assigns only if the value is null/undefined.
const opts: { retries?: number } = {};
opts.retries ??= 3;
console.log("opts:", opts);

// Optional call: call a function only if it exists.
function finish(onDone?: () => void) {
  console.log("finishing...");
  onDone?.(); // calls it only if it was passed
}
finish();
finish(() => console.log("done callback!"));

// Non-null assertion ! - "trust me, it's not null". Use rarely!
const list = [10, 20, 30];
const firstItem = list.find((n) => n > 15)!; // we KNOW one exists
console.log("first > 15:", firstItem);

// A safer way: check it.
const found = list.find((n) => n > 100);
if (found === undefined) {
  console.log("nothing > 100");
} else {
  console.log(found * 2);
}

// null vs undefined
// undefined: "not set yet" (missing property, no return value, unset variable)
// null:      "intentionally empty"
function getNothing(): void {}
console.log(getNothing(), bob.address, null);
