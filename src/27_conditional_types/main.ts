// Conditional type:  A extends B ? X : Y   ("if A fits B then X else Y")

type IsString<T> = T extends string ? "yes" : "no";
type A = IsString<"hi">; // "yes"
type B = IsString<42>;   // "no"
const a: A = "yes";
const b: B = "no";
console.log(a, b);

// Distributive: on a union, it runs for EACH member.
type ToArray<T> = T extends unknown ? T[] : never;
type Arrs = ToArray<string | number>; // string[] | number[]
const arr: Arrs = [1, 2, 3];
console.log(arr);

// That's how Exclude and NonNullable work:
type MyExclude<T, U> = T extends U ? never : T;
type MyNonNullable<T> = T extends null | undefined ? never : T;
type Letters = MyExclude<"a" | "b" | "c", "a">; // "b" | "c"
const l: Letters = "c";
const nn: MyNonNullable<string | null> = "ok";
console.log(l, nn);

// `infer`: capture a type from inside another type.
type ElementOf<T> = T extends (infer E)[] ? E : never;
type Num = ElementOf<number[]>; // number

type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;
type R1 = MyReturnType<() => boolean>; // boolean

type UnwrapPromise<T> = T extends Promise<infer V> ? UnwrapPromise<V> : T;
type R2 = UnwrapPromise<Promise<Promise<string>>>; // string (recursive!)

type FirstArg<F> = F extends (first: infer P, ...rest: any[]) => any ? P : never;
type R3 = FirstArg<(id: number, name: string) => void>; // number

const n: Num = 1;
const r1: R1 = true;
const r2: R2 = "unwrapped";
const r3: R3 = 7;
console.log(n, r1, r2, r3);

// Use conditional types in function signatures.
type Input = string | number;
type Output<T extends Input> = T extends string ? string[] : number;

function process<T extends Input>(value: T): Output<T> {
  // Inside the body TS can't follow the condition, so we assert the result.
  const v: Input = value;
  const result = typeof v === "string" ? v.split("") : v * 2;
  return result as Output<T>;
}
const chars = process("abc"); // string[]
const doubled = process(21);  // number
console.log(chars, doubled);

// Prevent distribution by wrapping in [ ].
type IsUnion<T, U = T> = T extends unknown ? ([U] extends [T] ? false : true) : never;
type U1 = IsUnion<string | number>; // true
type U2 = IsUnion<string>;          // false
const u1: U1 = true;
const u2: U2 = false;
console.log("IsUnion:", u1, u2);

// Recursive type: deeply readonly.
type DeepReadonly<T> = T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;
const settings: DeepReadonly<{ ui: { theme: string } }> = { ui: { theme: "dark" } };
// settings.ui.theme = "light"; // ERROR: read-only, even nested
console.log(settings);
