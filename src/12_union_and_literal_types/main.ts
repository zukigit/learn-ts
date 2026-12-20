// Union: a value can be ONE OF several types.
let id: string | number;
id = 101;
id = "abc-101";
console.log("id:", id);

// Literal types: an exact value is a type.
type Direction = "up" | "down" | "left" | "right";
let move: Direction = "up";
// move = "forward"; // ERROR: '"forward"' is not assignable to type 'Direction'.
console.log("move:", move);

type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
const roll: DiceRoll = 4;
console.log("roll:", roll);

// Unions in functions. You can only use what ALL members share...
function printId(id: string | number) {
  console.log("id as string:", id.toString()); // both have toString()
  // id.toUpperCase(); // ERROR: does not exist on type 'number'
}
printId(5);
printId("x5");

// ...until you check which one it is (narrowing - next lesson).
function format(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}
console.log(format("hi"), format(3.14159));

// Union of object types.
type Cat = { meow: () => string };
type Dog = { bark: () => string };
function speak(pet: Cat | Dog): string {
  return "meow" in pet ? pet.meow() : pet.bark();
}
console.log(speak({ meow: () => "Meow!" }), speak({ bark: () => "Woof!" }));

// `as const` makes literal values readonly and as specific as possible.
const config = { mode: "dark", size: 12 } as const;
// config.mode = "light"; // ERROR: read-only
// type of config.mode is "dark", not string

const SIZES = ["S", "M", "L"] as const;
type Size = (typeof SIZES)[number]; // "S" | "M" | "L"
const mySize: Size = "M";
console.log(config, SIZES, mySize);
