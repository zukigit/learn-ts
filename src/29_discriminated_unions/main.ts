// A discriminated union: each member has a common literal "tag" property.
type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Triangle = { kind: "triangle"; base: number; height: number };

type Shape = Circle | Square | Triangle;

function area(shape: Shape): number {
  // Checking the tag narrows the whole object.
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2; // shape: Circle
    case "square":
      return shape.side ** 2;             // shape: Square
    case "triangle":
      return (shape.base * shape.height) / 2;
    default:
      return assertNever(shape); // exhaustiveness check
  }
}

// If you add a new Shape and forget a case, `shape` won't be `never` -> compile error.
function assertNever(x: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(x)}`);
}

const shapes: Shape[] = [
  { kind: "circle", radius: 1 },
  { kind: "square", side: 2 },
  { kind: "triangle", base: 3, height: 4 },
];
for (const s of shapes) console.log(s.kind, area(s).toFixed(2));

// Modeling state: impossible states become impossible to write.
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function render(state: RequestState<string[]>): string {
  switch (state.status) {
    case "idle":
      return "Click to load";
    case "loading":
      return "Loading...";
    case "success":
      return `Got ${state.data.length} items`; // `data` only exists here
    case "error":
      return `Error: ${state.error}`;
  }
}
console.log(render({ status: "idle" }));
console.log(render({ status: "success", data: ["a", "b"] }));
console.log(render({ status: "error", error: "timeout" }));
// render({ status: "success" }); // ERROR: 'data' is missing

// Actions + reducer (a common pattern in UI state management).
type Action =
  | { type: "add"; amount: number }
  | { type: "reset" }
  | { type: "multiply"; factor: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "add":
      return state + action.amount;
    case "multiply":
      return state * action.factor;
    case "reset":
      return 0;
  }
}
const actions: Action[] = [
  { type: "add", amount: 5 },
  { type: "multiply", factor: 3 },
  { type: "add", amount: 1 },
];
console.log("final state:", actions.reduce(reducer, 0));

// Narrowing also works with if.
function describe(s: Shape) {
  if (s.kind === "circle") return `circle r=${s.radius}`;
  return `${s.kind} (not a circle)`;
}
console.log(describe(shapes[0]!), "|", describe(shapes[1]!));
