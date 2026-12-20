// Arrays: two ways to write the type.
const nums: number[] = [1, 2, 3];
const names: Array<string> = ["ann", "bob"];

nums.push(4);            // add to end
const last = nums.pop(); // remove from end
console.log(nums, "popped:", last, "length:", nums.length);
console.log("first:", names[0], " at(-1):", names.at(-1));

// Out-of-range access gives undefined (no crash!).
console.log("names[10] =", names[10]);

// Mixed arrays need a union type (more in lesson 12).
const mixed: (string | number)[] = [1, "two", 3];
console.log(mixed);

// readonly arrays cannot be changed.
const frozen: readonly number[] = [1, 2, 3];
// frozen.push(4); // ERROR: Property 'push' does not exist on type 'readonly number[]'.
console.log("frozen:", frozen);

// Spread: copy and combine arrays.
const more = [...nums, 10, 20];
console.log("spread:", more);

// Destructuring
const [first, second, ...rest] = more;
console.log("destructured:", first, second, rest);

// Tuples: fixed length, each position has its own type.
const point: [number, number] = [10, 20];
const entry: [string, number] = ["age", 30];
console.log("point:", point, "entry:", entry);

// Named tuple elements (just documentation, but helpful).
type Range = [start: number, end: number];
const r: Range = [0, 100];
const [start, end] = r;
console.log(`range ${start}..${end}`);

// Functions can return tuples to return multiple values.
function minMax(values: number[]): [min: number, max: number] {
  return [Math.min(...values), Math.max(...values)];
}
const [min, max] = minMax([5, 1, 9, 3]);
console.log("min:", min, "max:", max);

// 2D array
const grid: number[][] = [
  [1, 2],
  [3, 4],
];
console.log("grid[1][0] =", grid[1]![0]);
