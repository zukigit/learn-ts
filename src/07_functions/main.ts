// Function declaration with typed parameters and return type.
function add(a: number, b: number): number {
  return a + b;
}
console.log("add:", add(2, 3));

// Arrow function stored in a const.
const multiply = (a: number, b: number): number => a * b;
console.log("multiply:", multiply(4, 5));

// Optional parameter: `?` means it may be undefined.
function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}
console.log(greet("Ann"), "|", greet("Ann", "Dr."));

// Default parameter.
function power(base: number, exp: number = 2): number {
  return base ** exp;
}
console.log("power:", power(3), power(2, 10));

// Rest parameters: any number of arguments, collected into an array.
function sum(...nums: number[]): number {
  let total = 0;
  for (const n of nums) total += n;
  return total;
}
console.log("sum:", sum(1, 2, 3, 4));

// Object parameter with destructuring.
function createUser({ name, age = 18 }: { name: string; age?: number }) {
  return `${name} (${age})`;
}
console.log(createUser({ name: "Bob" }), createUser({ name: "Cy", age: 40 }));

// Function types: describe the shape of a function.
type MathOp = (x: number, y: number) => number;
const subtract: MathOp = (x, y) => x - y; // x and y are inferred as number
console.log("subtract:", subtract(10, 3));

// Functions are values: pass them to other functions.
function apply(op: MathOp, x: number, y: number): number {
  return op(x, y);
}
console.log("apply:", apply(add, 1, 1), apply(multiply, 3, 3));
