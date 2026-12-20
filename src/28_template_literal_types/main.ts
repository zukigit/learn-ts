// Template literal types: build string types like template strings.

type Greeting = `Hello, ${string}`;
const g1: Greeting = "Hello, Ann";
// const g2: Greeting = "Hi, Ann"; // ERROR
console.log(g1);

// Combine unions - you get every combination.
type Size = "sm" | "md" | "lg";
type Color = "red" | "blue";
type ButtonClass = `btn-${Color}-${Size}`; // 6 combinations
const cls: ButtonClass = "btn-blue-lg";
console.log(cls);

// Event names
type Field = "name" | "email";
type ChangeEvent = `${Field}Changed`; // "nameChanged" | "emailChanged"
const ev: ChangeEvent = "emailChanged";
console.log(ev);

// CSS-like values
type Px = `${number}px`;
const width: Px = "120px";
// const bad: Px = "120em"; // ERROR
console.log(width);

// With string helpers
type Getter<K extends string> = `get${Capitalize<K>}`;
const gk: Getter<"name"> = "getName";
console.log(gk);

// Parse strings with infer!
type RouteParams<S extends string> = S extends `${string}:${infer Param}/${infer Rest}`
  ? Param | RouteParams<`/${Rest}`>
  : S extends `${string}:${infer Param}`
    ? Param
    : never;

type Params = RouteParams<"/users/:userId/posts/:postId">; // "userId" | "postId"

function buildUrl<S extends string>(route: S, params: Record<RouteParams<S>, string>): string {
  let url: string = route;
  for (const [key, value] of Object.entries<string>(params)) {
    url = url.replace(`:${key}`, value);
  }
  return url;
}
console.log(buildUrl("/users/:userId/posts/:postId", { userId: "7", postId: "42" }));
// buildUrl("/users/:userId", { id: "7" }); // ERROR: 'userId' is missing

const p: Params = "postId";
console.log(p);

// Type-safe event emitter using template literals + mapped types.
type Events = { login: { user: string }; logout: {} };
type Handlers = { [E in keyof Events as `on${Capitalize<E>}`]: (data: Events[E]) => void };

const handlers: Handlers = {
  onLogin: (d) => console.log("logged in:", d.user),
  onLogout: () => console.log("logged out"),
};
handlers.onLogin({ user: "ann" });
handlers.onLogout({});

// Split a string type into a tuple.
type Split<S extends string, D extends string> = S extends `${infer Head}${D}${infer Tail}`
  ? [Head, ...Split<Tail, D>]
  : [S];
type Parts = Split<"a.b.c", ".">; // ["a", "b", "c"]
const parts: Parts = ["a", "b", "c"];
console.log(parts);
