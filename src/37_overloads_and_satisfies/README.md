# 37 - Overloads, satisfies, and Assertions

Fine control over how TypeScript infers and checks types.

## Key ideas

- **Function overloads**: list several signatures, then one implementation.
  Callers see the overloads; the return type can depend on the input.
  Often a union or generics is simpler - use overloads when they're not enough.
- **`satisfies Type`**: checks a value against a type **but keeps the
  precise inferred type**. Best of both worlds:
  - annotation `const x: T = ...` → `x` has type `T` (details lost)
  - `const x = ... satisfies T` → checked, and `x` keeps its exact type
- `as const satisfies T` - literal, readonly, *and* validated.
- **`as`** (type assertion) - override TS. No runtime check! Prefer narrowing.
- **`const` type parameters** - `<const T>` infers literal types automatically.
- **`this` parameter** - declare what `this` must be in a function.

## Example

```ts
const config = {
  port: 3000,
  host: "localhost",
} satisfies Record<string, string | number>;

config.port.toFixed(); // OK - still known as number
```

## Run it

```bash
npm run lesson 37_overloads_and_satisfies
```

## Try it yourself

- Uncomment the `annotated.green.toUpperCase()` line and compare with `palette`.
- Write overloads for `get(id: number): User` and `get(ids: number[]): User[]`.
