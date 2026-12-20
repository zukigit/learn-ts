// A mapped type loops over keys to build a new type:  { [K in Keys]: Type }

type Flags = "darkMode" | "beta" | "notifications";
type FlagSettings = { [K in Flags]: boolean };
const flags: FlagSettings = { darkMode: true, beta: false, notifications: true };
console.log(flags);

// Re-create built-in utilities.
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type MyRecord<K extends PropertyKey, V> = { [P in K]: V };

interface Point {
  x: number;
  y: number;
}
const half: MyPartial<Point> = { x: 1 };
const locked: MyReadonly<Point> = { x: 1, y: 2 };
const grid: MyRecord<"a" | "b", number> = { a: 1, b: 2 };
console.log(half, locked, grid);

// Modifiers: remove readonly / optional with `-`.
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Concrete<T> = { [K in keyof T]-?: T[K] };

type Locked = { readonly id: number; name?: string };
const m: Mutable<Locked> = { id: 1 };
m.id = 2; // OK now
const conc: Concrete<Locked> = { id: 1, name: "required now" };
console.log(m, conc);

// Change the value type.
type Stringify<T> = { [K in keyof T]: string };
const asText: Stringify<Point> = { x: "10", y: "20" };

// Wrap each value.
type Getters<T> = { [K in keyof T]: () => T[K] };
const getters: Getters<Point> = { x: () => 1, y: () => 2 };
console.log(asText, getters.x());

// Key remapping with `as` + template literal types (lesson 28).
type WithGetters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
type PersonGetters = WithGetters<{ name: string; age: number }>;
// { getName: () => string; getAge: () => number }
const person: PersonGetters = { getName: () => "Ann", getAge: () => 30 };
console.log(person.getName(), person.getAge());

// Filter keys: remap to `never` to drop them.
type OnlyStrings<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] };
type Mixed = { id: number; name: string; email: string; active: boolean };
const strs: OnlyStrings<Mixed> = { name: "Ann", email: "a@x.com" };
console.log(strs);

// Practical: build a form-errors type from a form type.
type Form = { username: string; password: string };
type FormErrors<T> = { [K in keyof T]?: string };
const errors: FormErrors<Form> = { password: "too short" };
console.log(errors);
