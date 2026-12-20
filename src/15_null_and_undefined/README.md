# 15 - null and undefined

Handling values that might be missing.

## Key ideas

- With `"strict": true` (see `tsconfig.json`), `string` does **not** include
  `null` or `undefined`. You must write `string | null` to allow it.
  This prevents the famous "cannot read property of undefined" crash.
- `a?.b` - **optional chaining**. If `a` is null/undefined, the result is `undefined`.
- `a ?? b` - **nullish coalescing**. Use `b` only if `a` is null/undefined.
- `||` is different: it also replaces `0`, `""`, and `false`. Prefer `??`.
- `x ??= value` - assign only if `x` is null/undefined.
- `fn?.()` - call only if the function exists.
- `value!` - **non-null assertion**: tells TS "this is not null". No runtime check!
  Use it only when you are really sure.

## Example

```ts
const city = user.address?.city ?? "unknown";
const volume = settings.volume ?? 50; // keeps 0
```

## Run it

```bash
npm run lesson 15_null_and_undefined
```

## Try it yourself

- Remove `?.` from `bob.address?.city`. Read the type error.
- Find a place where `||` would give a wrong default.
