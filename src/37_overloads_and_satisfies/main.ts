// ---- Function overloads ----
// Several signatures for one function. Callers see only the overloads.
function parse(value: string): number;
function parse(value: string[]): number[];
// Implementation signature (not visible to callers) must handle all cases.
function parse(value: string | string[]): number | number[] {
  return Array.isArray(value) ? value.map(Number) : Number(value);
}
const one = parse("42");          // number
const many = parse(["1", "2"]);   // number[]
console.log(one, many);

// Overloads where the return type depends on a literal argument.
function createElement(tag: "a"): { href: string };
function createElement(tag: "img"): { src: string };
function createElement(tag: string): Record<string, string> {
  return tag === "a" ? { href: "#" } : { src: "pic.png" };
}
console.log(createElement("a").href, createElement("img").src);

// Tip: often a union parameter or generics is simpler than overloads.
function len(x: string | unknown[]): number {
  return x.length;
}
console.log("len:", len("abc"), len([1, 2]));

// ---- satisfies ----
// Check a value matches a type WITHOUT widening its inferred type.
type Color = string | [number, number, number];
type Palette = Record<"red" | "green" | "blue", Color>;

// With an annotation: every property becomes `Color` (we lose detail).
const annotated: Palette = { red: [255, 0, 0], green: "#00ff00", blue: [0, 0, 255] };
// annotated.green.toUpperCase(); // ERROR: might be a tuple

// With satisfies: checked against Palette, but keeps exact types.
const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Palette;
console.log(palette.green.toUpperCase()); // OK: green is string
console.log(palette.red.map((c) => c / 255)); // OK: red is a tuple
// A typo would still be caught:
// const bad = { red: "x", gren: "y", blue: "z" } satisfies Palette; // ERROR
console.log(annotated.red);

// satisfies + as const: exact literals AND validated.
type Route = { path: string; auth: boolean };
const routes = {
  home: { path: "/", auth: false },
  admin: { path: "/admin", auth: true },
} as const satisfies Record<string, Route>;
type RouteName = keyof typeof routes; // "home" | "admin" (not string!)
const rn: RouteName = "admin";
console.log(rn, routes[rn].path);

// ---- Type assertions: `as` ----
// Tell TS "I know better". No runtime check - use with care.
const input = JSON.parse('{"x": 1}') as { x: number };
console.log("as:", input.x);

// ---- const type parameters ----
// Infer literal types from arguments without the caller writing `as const`.
function tuple<const T extends readonly unknown[]>(...items: T): T {
  return items;
}
const t = tuple("a", 1, true); // readonly ["a", 1, true]
console.log("const T:", t);

// ---- this parameter types ----
function describe(this: { name: string }, greeting: string) {
  return `${greeting}, ${this.name}`;
}
console.log(describe.call({ name: "Ann" }, "Hi"));
