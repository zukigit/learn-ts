// Narrowing = checking a value so TypeScript knows a more specific type.

// 1. typeof - for primitives
function double(x: number | string): number | string {
  if (typeof x === "number") return x * 2; // x: number
  return x.repeat(2);                     // x: string
}
console.log(double(4), double("ab"));

// 2. Truthiness - removes null / undefined (and "" / 0!)
function shout(text?: string) {
  if (text) {
    console.log(text.toUpperCase());
  } else {
    console.log("(nothing to shout)");
  }
}
shout("hey");
shout();

// 3. Equality
function compare(a: string | number, b: string | boolean) {
  if (a === b) {
    // only `string` is in both unions, so both are strings here
    console.log("equal strings:", a.toUpperCase(), b.toUpperCase());
  }
}
compare("x", "x");

// 4. `in` - check if a property exists
type Fish = { swim: () => void };
type Bird = { fly: () => void };
function moveAnimal(animal: Fish | Bird) {
  if ("swim" in animal) animal.swim();
  else animal.fly();
}
moveAnimal({ swim: () => console.log("swimming") });
moveAnimal({ fly: () => console.log("flying") });

// 5. instanceof - for classes
function describeDate(value: Date | string) {
  if (value instanceof Date) return value.getFullYear();
  return value;
}
console.log(describeDate(new Date(2020, 0, 1)), describeDate("someday"));

// 6. Array.isArray
function total(input: number | number[]): number {
  return Array.isArray(input) ? input.reduce((a, b) => a + b, 0) : input;
}
console.log(total(5), total([1, 2, 3]));

// 7. Type predicates: write your own check with `value is Type`
function isString(value: unknown): value is string {
  return typeof value === "string";
}
const things: unknown[] = ["a", 1, "b", true];
const onlyStrings = things.filter(isString); // string[]
console.log(onlyStrings.map((s) => s.toUpperCase()));

// 8. Early return narrows the rest of the function
function lengthOf(s: string | null): number {
  if (s === null) return 0;
  return s.length; // s: string
}
console.log(lengthOf(null), lengthOf("four"));
