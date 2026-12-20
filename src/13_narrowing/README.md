# 13 - Narrowing

Going from a wide type (`string | number`) to a specific one (`string`).

## Key ideas

TypeScript follows your `if` checks and **narrows** the type inside each branch.

| Check                    | Use for                         |
|--------------------------|---------------------------------|
| `typeof x === "string"`  | primitives                      |
| `if (x)`                 | remove `null` / `undefined` (careful: also removes `0` and `""`) |
| `x === y`                | equality / specific values      |
| `"prop" in x`            | object shapes                   |
| `x instanceof Date`      | class instances                 |
| `Array.isArray(x)`       | arrays                          |
| `function isX(v): v is X`| your own custom check (**type predicate**) |

- Early `return` narrows everything after it.
- Narrowing is how you safely use `unknown` values.

## Example

```ts
function isString(v: unknown): v is string {
  return typeof v === "string";
}

const strs = ["a", 1, "b"].filter(isString); // string[]
```

## Run it

```bash
npm run lesson 13_narrowing
```

## Try it yourself

- Write `isNumberArray(v: unknown): v is number[]`.
- Call `shout("")`. Why does it print "nothing to shout"?
