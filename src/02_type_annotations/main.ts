// Explicit annotation: `name: type`
const city: string = "Tokyo";
const population: number = 14_000_000; // underscores make big numbers readable
const isCapital: boolean = true;

console.log(city, population, isCapital);

// Type inference: TypeScript figures out the type from the value.
// Hover over `country` in your editor - it is `string`.
let country = "Japan";
country = "Thailand"; // OK, still a string
// country = 5;       // ERROR: Type 'number' is not assignable to type 'string'.

console.log(country);

// Annotate when there is no initial value.
let score: number;
score = 99;
console.log("score =", score);

// Function parameters almost always need annotations.
// The return type (`: number`) is optional - it can be inferred.
function area(width: number, height: number): number {
  return width * height;
}

console.log("area =", area(3, 4));
// area("3", 4); // ERROR: Argument of type 'string' is not assignable to 'number'.
