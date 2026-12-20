# 29 - Discriminated Unions

The most useful pattern in TypeScript for modeling data.

## Key ideas

- A union of object types that all share a **tag** property with a
  literal type (`kind`, `type`, `status`...).
- Checking the tag (`switch (shape.kind)`) **narrows** to the exact member,
  so you can safely use its fields.
- **Exhaustiveness check**: in `default`, pass the value to
  `assertNever(x: never)`. If you add a new member and forget to handle it,
  you get a compile error.
- Great for **state**: `idle | loading | success | error` - you cannot have
  `data` while `loading`. "Make impossible states impossible."
- Very similar to Rust `enum`s with data + `match`.

## Example

```ts
type Result =
  | { ok: true; value: number }
  | { ok: false; error: string };

function show(r: Result) {
  if (r.ok) console.log(r.value);
  else console.log(r.error);
}
```

## Run it

```bash
npm run lesson 29_discriminated_unions
```

## Try it yourself

- Add `{ kind: "rectangle"; w: number; h: number }` to `Shape` and watch the error.
- Add a `"subtract"` action to the reducer.
