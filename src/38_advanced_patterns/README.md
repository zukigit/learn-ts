# 38 - Advanced Patterns

Putting the type system to work in real code.

## Key ideas

1. **Branded types** - `number & { __brand: "UserId" }`. A `UserId` and an
   `OrderId` can't be mixed up, even though both are numbers.
   Combine with a parse function: *parse, don't validate*.
2. **Type-safe event emitter** - an event map type connects event names
   to payload types. Wrong names or payloads are compile errors.
3. **Typed builder** - each step returns a new type, so `build()` is only
   callable when required fields are set (`this` parameter trick).
4. **`satisfies Record<Union, X>`** - an exhaustive lookup table; adding a
   union member forces you to update the table.
5. **Recursive template types** - generate every valid `"a.b.c"` path.
6. **`readonly` parameters** - promise callers you won't mutate their data.
7. **`using`** - automatic cleanup via `Symbol.dispose` (like Rust's `Drop`).

## Example

```ts
type UserId = number & { readonly __brand: "UserId" };
const id = 5 as UserId;
```

## Run it

```bash
npm run lesson 38_advanced_patterns
```

## Try it yourself

- Add a `once(event, fn)` method to `Emitter`.
- Add a required `.body()` step to the builder only for `POST`.
- Make `get` return the correct type for the path (hint: a `PathValue<T, P>` type).
