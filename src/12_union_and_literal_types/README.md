# 12 - Union and Literal Types

"This OR that" types.

## Key ideas

- **Union** `A | B` - the value is either an `A` or a `B`.
- **Literal type** - an exact value used as a type: `"up"`, `42`, `true`.
- Union of literals = a list of allowed values:
  `type Direction = "up" | "down" | "left" | "right";`
- With a union you can only use members that **all** types share.
  To use the rest, **narrow** first (`typeof`, `in`, ... - next lesson).
- `as const` - makes an object/array deeply `readonly` with literal types.
- `(typeof ARR)[number]` turns a const array into a union type.

## Example

```ts
type Size = "S" | "M" | "L";

function format(v: string | number) {
  if (typeof v === "string") return v.toUpperCase();
  return v.toFixed(2);
}
```

## Run it

```bash
npm run lesson 12_union_and_literal_types
```

## Try it yourself

- Make `type HttpMethod = "GET" | "POST" | ...` and a function that takes one.
- Remove `as const` from `SIZES` and hover `Size`. What changed?
